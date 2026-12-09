# Welles Matias de Abreu — Página Profissional e Acadêmica

Site institucional pessoal dedicado a apresentar a trajetória profissional, formação acadêmica, linhas de pesquisa, publicações científicas e técnicas, projetos abertos e canais de contato de **Welles Matias de Abreu**.

- **URL ao vivo:** https://welles-abreu.github.io/
- **Repositório:** https://github.com/welles-abreu/welles-abreu.github.io

## Recursos da página

- **Bilíngue (Português / Inglês):** alternância instantânea no cabeçalho com atualização dinâmica de metadados (`<title>`, `<meta name="description">`, Open Graph).
- **Linguagem clara e acessível:** cada linha de pesquisa e publicação inclui síntese objetiva de fácil compreensão para leigos e especialistas.
- **Busca e filtros de publicações:** separação por Artigos Científicos, Livros & Capítulos e Textos Técnicos & Imprensa.
- **Portais e projetos integrados:** links diretos para o Portal de Governança Orçamentária, Observatório do Orçamento Cidadão, Operação Carro-Pipa e iniciativas culturais/educacionais.
- **Pronta para redes sociais e SEO:** cartão Open Graph (`assets/og-card.jpg`), Schema.org (`Person`), `robots.txt` e `sitemap.xml`.
- **Exportação rápida em PDF:** botão *Salvar resumo (PDF)* com folha de estilo dedicada para impressão.

## Stack

- HTML5 semântico e acessível (WCAG AA)
- CSS3 com variáveis customizadas e layout responsivo (`styles.css`)
- JavaScript Vanilla ES6+ (`app.js`) sem dependências externas de runtime
- Hospedagem estática via GitHub Pages (`.nojekyll`)

## Estrutura do projeto

```text
.
├── assets/          # Ícone SVG (favicon.svg) e cartão Open Graph (og-card.jpg)
├── index.html       # Estrutura principal bilíngue e dados Schema.org
├── styles.css       # Design system, tipografia, responsividade e impressão PDF
├── app.js           # Catálogo PUBLICATIONS, dicionário TRANSLATIONS e interatividade
├── robots.txt       # Diretivas de indexação para mecanismos de busca
├── sitemap.xml      # Mapa do site e portais conectados
├── .nojekyll        # Publicação direta no GitHub Pages
├── .gitignore       # Exclusões locais
├── LICENSE          # Licença MIT (2026 Welles Matias de Abreu)
└── README.md        # Documentação do repositório
```

## Como atualizar conteúdos

- **Textos e seções:** edite `index.html` e o objeto `TRANSLATIONS` em `app.js`.
- **Novas publicações:** adicione um novo item no array `PUBLICATIONS` em `app.js`.
- **Aparência e paleta de cores:** ajuste as variáveis CSS em `:root` no arquivo `styles.css`.

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
