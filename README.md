# Welles Matias de Abreu — Página Profissional e Acadêmica

Site institucional pessoal dedicado a apresentar a trajetória profissional, formação acadêmica, linhas de pesquisa, publicações científicas e técnicas, projetos e canais de contato de **Welles Matias de Abreu**.

## Recursos da página

- **Bilíngue (Português / Inglês):** alternância instantânea no cabeçalho para ampliar o alcance junto a headhunters, conselhos e pesquisadores internacionais.
- **Linguagem clara e acessível:** cada linha de pesquisa e publicação inclui síntese objetiva de fácil compreensão para leigos e especialistas.
- **Busca e filtros de publicações:** separação por Artigos Científicos, Livros & Capítulos e Textos Técnicos & Imprensa.
- **Pronta para redes sociais:** cartão visual Open Graph (`assets/og-card.jpg`) e metadados otimizados para LinkedIn, WhatsApp e X.
- **Exportação rápida em PDF:** botão *Salvar resumo (PDF)* com folha de estilo de impressão limpa e link direto para o **CV One Page em PDF** (`assets/CV-One-Page-Welles-Matias-de-Abreu.pdf`), gerado a partir da matriz atualizável `cv-one-page.html`.

## Como atualizar conteúdos

- **Textos e seções:** edite `index.html` e o objeto `TRANSLATIONS` em `app.js`.
- **Novas publicações:** adicione um novo item no array `PUBLICATIONS` em `app.js`.
- **CV One Page (PDF):** edite `cv-one-page.html` e execute `welles-abreu-build-cv.ps1` para regenerar `assets/CV-One-Page-Welles-Matias-de-Abreu.pdf` em 1 página A4 exata.
- **Aparência e paleta de cores:** ajuste as variáveis CSS em `:root` no arquivo `styles.css`.
