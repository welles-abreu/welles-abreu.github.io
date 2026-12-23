#!/usr/bin/env python3
"""Atualização mensal automática da página profissional e do CV One Page de Welles Matias de Abreu.

- Executa apenas no último dia do mês em America/Sao_Paulo (a menos que --force seja passado).
- Consulta APIs públicas oficiais (ORCID, OpenAlex, GitHub) e checa disponibilidade do Lattes.
- Detecta possíveis novas publicações ou repositórios públicos ainda não listados em app.js.
- Atualiza as datas de última atualização em app.js, index.html e cv-one-page.html.
- Regenera assets/CV-One-Page-Welles-Matias-de-Abreu.pdf em modo headless e audita 1 página A4 exata.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import unicodedata
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

try:
    from zoneinfo import ZoneInfo

    SP_TZ = ZoneInfo("America/Sao_Paulo")
except Exception:
    SP_TZ = timezone(timedelta(hours=-3))

ORCID_ID = "0000-0001-9612-5905"
GITHUB_USER = "welles-abreu"
LATTES_URL = "https://busca-cv-lattes.cnpq.br/curriculo/4517474555485897"

MONTHS_PT = [
    "",
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
]

MONTHS_EN = [
    "",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
]

USER_AGENT = "welles-abreu-monthly-updater/1.0 (+https://welles-abreu.github.io/)"


def normalize_text(value: str) -> str:
    nfkd = unicodedata.normalize("NFKD", value or "")
    no_accents = "".join(ch for ch in nfkd if not unicodedata.combining(ch))
    return re.sub(r"[^a-z0-9]+", " ", no_accents.lower()).strip()


def normalize_doi(value: str) -> str:
    doi = (value or "").strip().lower()
    doi = re.sub(r"^https?://(dx\.)?doi\.org/", "", doi)
    doi = re.sub(r"^doi:\s*", "", doi)
    return doi.strip()


def http_get_json(url: str, headers: dict[str, str] | None = None, timeout: int = 25) -> object:
    req_headers = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read().decode("utf-8", errors="replace")
    return json.loads(raw)


def check_lattes_status(url: str, timeout: int = 20) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return f"HTTP {resp.status}"
    except urllib.error.HTTPError as exc:
        return f"HTTP {exc.code}"
    except Exception as exc:
        return f"Indisponível ({exc.__class__.__name__})"


def extract_existing_markers(app_js: str, index_html: str) -> tuple[set[str], set[str], set[str]]:
    combined = app_js + "\n" + index_html
    dois = {
        normalize_doi(m.group(0))
        for m in re.finditer(r"10\.\d{4,9}/[-._;()/:A-Za-z0-9]+", combined)
    }
    titles = {
        normalize_text(m.group(1))
        for m in re.finditer(r'title:\s*"([^"]+)"', app_js)
        if len(m.group(1).strip()) >= 12
    }
    repo_slugs = {
        m.group(1).lower()
        for m in re.finditer(r"github\.com/welles-abreu/([A-Za-z0-9._-]+)", combined)
    }
    return dois, titles, repo_slugs


def fetch_orcid_works() -> tuple[list[dict], str]:
    url = f"https://pub.orcid.org/v3.0/{ORCID_ID}/works"
    try:
        data = http_get_json(url, headers={"Accept": "application/json"})
    except Exception as exc:
        return [], f"Erro ao consultar ORCID ({exc})"

    works: list[dict] = []
    for group in data.get("group", []) if isinstance(data, dict) else []:
        summaries = group.get("work-summary", [])
        if not summaries:
            continue
        s = summaries[0]
        title = (
            ((s.get("title") or {}).get("title") or {}).get("value") or ""
        ).strip()
        year = ((s.get("publication-date") or {}).get("year") or {}).get("value") or ""
        doi = ""
        ext_ids = (s.get("external-ids") or {}).get("external-id") or []
        for eid in ext_ids:
            if (eid.get("external-id-type") or "").lower() == "doi":
                doi = normalize_doi(eid.get("external-id-value") or "")
                break
        if title:
            works.append({"source": "ORCID", "title": title, "year": str(year), "doi": doi})
    return works, f"OK ({len(works)} obra(s) retornada(s))"


def fetch_openalex_works() -> tuple[list[dict], str]:
    url = (
        f"https://api.openalex.org/works?filter=author.orcid:{ORCID_ID}"
        "&sort=publication_year:desc&per-page=50"
    )
    try:
        data = http_get_json(url)
    except Exception as exc:
        return [], f"Erro ao consultar OpenAlex ({exc})"

    works: list[dict] = []
    for item in data.get("results", []) if isinstance(data, dict) else []:
        title = (item.get("display_name") or item.get("title") or "").strip()
        year = str(item.get("publication_year") or "")
        doi = normalize_doi(item.get("doi") or "")
        if title:
            works.append({"source": "OpenAlex", "title": title, "year": year, "doi": doi})
    return works, f"OK ({len(works)} obra(s) retornada(s))"


def fetch_github_repos() -> tuple[list[dict], str]:
    url = f"https://api.github.com/users/{GITHUB_USER}/repos?type=public&sort=updated&per_page=100"
    headers = {"Accept": "application/vnd.github+json"}
    token = os.environ.get("GITHUB_TOKEN", "").strip()
    if token:
        headers["Authorization"] = f"Bearer {token}"
    try:
        data = http_get_json(url, headers=headers)
    except Exception as exc:
        return [], f"Erro ao consultar GitHub API ({exc})"

    repos: list[dict] = []
    for item in data if isinstance(data, list) else []:
        if item.get("fork"):
            continue
        name = (item.get("name") or "").strip()
        if not name or name.lower() == f"{GITHUB_USER}.github.io":
            continue
        repos.append(
            {
                "name": name,
                "url": item.get("html_url") or f"https://github.com/{GITHUB_USER}/{name}",
                "description": (item.get("description") or "").strip(),
                "pushed_at": (item.get("pushed_at") or "")[:10],
            }
        )
    return repos, f"OK ({len(repos)} repositório(s) público(s) não-fork)"


def update_dates(root: Path, today: datetime) -> list[str]:
    iso = today.strftime("%Y-%m-%d")
    pt = f"{today.day} de {MONTHS_PT[today.month]} de {today.year}"
    en = f"{MONTHS_EN[today.month]} {today.day}, {today.year}"
    br_short = today.strftime("%d/%m/%Y")

    updated_files: list[str] = []

    app_path = root / "app.js"
    app_text = app_path.read_text(encoding="utf-8")
    new_app, n_app = re.subn(
        r'const LAST_UPDATED = \{\s*iso:\s*"[^"]+",\s*pt:\s*"[^"]+",\s*en:\s*"[^"]+"\s*\};',
        f'const LAST_UPDATED = {{\n  iso: "{iso}",\n  pt: "{pt}",\n  en: "{en}"\n}};',
        app_text,
        count=1,
    )
    if n_app == 0:
        raise RuntimeError("Não foi possível localizar LAST_UPDATED em app.js")
    if new_app != app_text:
        app_path.write_text(new_app, encoding="utf-8")
        updated_files.append("app.js")

    index_path = root / "index.html"
    index_text = index_path.read_text(encoding="utf-8")
    new_index, n_idx = re.subn(
        r'<time id="lastUpdatedDate" datetime="[^"]+">[^<]+</time>',
        f'<time id="lastUpdatedDate" datetime="{iso}">{pt}</time>',
        index_text,
        count=1,
    )
    if n_idx == 0:
        raise RuntimeError("Não foi possível localizar <time id=\"lastUpdatedDate\"> em index.html")
    if new_index != index_text:
        index_path.write_text(new_index, encoding="utf-8")
        updated_files.append("index.html")

    cv_path = root / "cv-one-page.html"
    cv_text = cv_path.read_text(encoding="utf-8")
    new_cv, n_cv = re.subn(
        r'Atualizado em <time datetime="[^"]+">[^<]+</time>',
        f'Atualizado em <time datetime="{iso}">{br_short}</time>',
        cv_text,
        count=1,
    )
    if n_cv == 0:
        raise RuntimeError("Não foi possível localizar <time datetime=...> no rodapé de cv-one-page.html")
    if new_cv != cv_text:
        cv_path.write_text(new_cv, encoding="utf-8")
        updated_files.append("cv-one-page.html")

    return updated_files


def find_chrome() -> str | None:
    for candidate in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser"):
        found = shutil.which(candidate)
        if found:
            return found
    for win_path in (
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    ):
        if Path(win_path).exists():
            return win_path
    return None


def rebuild_cv_pdf(root: Path) -> tuple[int, float]:
    chrome = find_chrome()
    if not chrome:
        raise RuntimeError("Nenhum navegador Chromium/Chrome encontrado para gerar o PDF do CV.")

    cv_html = (root / "cv-one-page.html").resolve()
    pdf_path = (root / "assets" / "CV-One-Page-Welles-Matias-de-Abreu.pdf").resolve()
    pdf_path.parent.mkdir(parents=True, exist_ok=True)

    file_uri = cv_html.as_uri()
    cmd = [
        chrome,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        "--print-to-pdf-no-header",
        "--virtual-time-budget=6000",
        f"--print-to-pdf={pdf_path}",
        file_uri,
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    if res.returncode != 0 or not pdf_path.exists():
        raise RuntimeError(
            f"Falha ao gerar PDF (exit={res.returncode}): {res.stderr.strip()}"
        )

    pdf_bytes = pdf_path.read_bytes()
    pages = len(re.findall(rb"/Type\s*/Page(?!s)\b", pdf_bytes))
    size_kb = round(len(pdf_bytes) / 1024.0, 1)
    if pages != 1:
        raise RuntimeError(
            f"Auditoria falhou: CV One Page gerou {pages} página(s) (esperado: exatamente 1)."
        )
    return pages, size_kb


def write_step_summary(markdown: str) -> None:
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY", "").strip()
    if summary_path:
        with open(summary_path, "a", encoding="utf-8") as fh:
            fh.write(markdown + "\n")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Atualização mensal automática de welles-abreu.github.io"
    )
    parser.add_argument("--root", default=".", help="Diretório raiz do repositório")
    parser.add_argument(
        "--findings-out",
        default="",
        help="Arquivo Markdown opcional com novidades detectadas para abertura de Issue",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Executa mesmo fora do último dia do mês",
    )
    args = parser.parse_args()

    now_sp = datetime.now(SP_TZ)
    is_last_day = (now_sp + timedelta(days=1)).day == 1
    if not is_last_day and not args.force:
        msg = (
            f"Hoje ({now_sp.strftime('%d/%m/%Y')}, America/Sao_Paulo) não é o último dia do mês. "
            "Nenhuma alteração realizada."
        )
        print(msg)
        write_step_summary(f"### Atualização Mensal — Ignorada\n- {msg}\n")
        return 0

    root = Path(args.root).resolve()
    app_text = (root / "app.js").read_text(encoding="utf-8")
    index_text = (root / "index.html").read_text(encoding="utf-8")
    existing_dois, existing_titles, existing_repos = extract_existing_markers(
        app_text, index_text
    )

    orcid_works, orcid_status = fetch_orcid_works()
    openalex_works, openalex_status = fetch_openalex_works()
    gh_repos, gh_status = fetch_github_repos()
    lattes_status = check_lattes_status(LATTES_URL)

    # Deduplica publicações candidatas que ainda não constam em app.js / index.html
    seen_new_pubs: set[str] = set()
    new_pubs: list[dict] = []
    for work in orcid_works + openalex_works:
        doi = work["doi"]
        norm_title = normalize_text(work["title"])
        if not norm_title:
            continue
        if doi and doi in existing_dois:
            continue
        if norm_title in existing_titles:
            continue
        if any(
            norm_title == t or (len(norm_title) >= 24 and (norm_title in t or t in norm_title))
            for t in existing_titles
        ):
            continue
        dedupe_key = doi or norm_title
        if dedupe_key in seen_new_pubs:
            continue
        seen_new_pubs.add(dedupe_key)
        new_pubs.append(work)

    new_repos = [r for r in gh_repos if r["name"].lower() not in existing_repos]

    updated_files = update_dates(root, now_sp)
    pages, size_kb = rebuild_cv_pdf(root)

    summary_lines = [
        f"### Atualização Mensal — Página Profissional ({now_sp.strftime('%d/%m/%Y')})",
        "",
        f"- **ORCID (`{ORCID_ID}`):** {orcid_status}",
        f"- **OpenAlex:** {openalex_status}",
        f"- **GitHub (`{GITHUB_USER}`):** {gh_status}",
        f"- **Lattes (CNPq):** {lattes_status} *(apenas checagem de disponibilidade; sem contornar CAPTCHA)*",
        f"- **Datas atualizadas em:** `{', '.join(updated_files) if updated_files else 'já estavam atualizadas'}`",
        f"- **CV One Page PDF:** `{pages} página A4 exata` ({size_kb} KB)",
        f"- **Possíveis novas publicações detectadas:** **{len(new_pubs)}**",
        f"- **Possíveis novos repositórios públicos não listados:** **{len(new_repos)}**",
    ]
    print("\n".join(summary_lines))
    write_step_summary("\n".join(summary_lines) + "\n")

    if args.findings_out:
        out_path = Path(args.findings_out)
        if new_pubs or new_repos:
            parts = [
                f"Verificação mensal executada em **{now_sp.strftime('%d/%m/%Y')}** (America/Sao_Paulo).",
                "",
                "As datas do site (`index.html`, `app.js`, `cv-one-page.html`) e o PDF de 1 página A4 já foram atualizados automaticamente.",
                "",
                "Foram encontrados itens públicos que talvez ainda não estejam listados na página — revise e confirme antes de incorporar:",
                "",
            ]
            if new_pubs:
                parts.append(f"### Possíveis novas publicações ({len(new_pubs)})")
                for p in new_pubs[:25]:
                    doi_txt = f" — DOI: `https://doi.org/{p['doi']}`" if p["doi"] else ""
                    yr = f" ({p['year']})" if p["year"] else ""
                    parts.append(f"- **[{p['source']}]** {p['title']}{yr}{doi_txt}")
                parts.append("")
            if new_repos:
                parts.append(f"### Repositórios públicos não citados na página ({len(new_repos)})")
                for r in new_repos[:25]:
                    desc = f" — {r['description']}" if r["description"] else ""
                    parts.append(f"- [`{r['name']}`]({r['url']}) *(atualizado em {r['pushed_at']})*{desc}")
                parts.append("")
            parts.append(
                f"Fontes consultadas: ORCID (`{orcid_status}`), OpenAlex (`{openalex_status}`), GitHub (`{gh_status}`), Lattes (`{lattes_status}`)."
            )
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_text("\n".join(parts) + "\n", encoding="utf-8")
        elif out_path.exists():
            out_path.unlink()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
