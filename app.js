/* ==========================================================================
   Welles Matias de Abreu — Interatividade, Catálogo Lattes/ORCID e Idioma
   ========================================================================== */

const LAST_UPDATED = {
  iso: "2026-12-05",
  pt: "5 de dezembro de 2026",
  en: "December 5, 2026"
};

const PUBLICATIONS = [
  {
    id: "ebap-2026",
    category: "scientific",
    year: "2026",
    venue: "Encontro Brasileiro de Administração Pública (EBAP 2026)",
    title: "Análise entre a capacidade fiscal e o desenvolvimento local: assimetrias territoriais, cooperação federativa e rigidez orçamentária no Brasil",
    authors: "Welles Matias de Abreu, Constantino Cronemberger Mendes, Thiago Silva e Souza",
    summary: {
      pt: "Examina como a capacidade fiscal, as assimetrias regionais e a rigidez do orçamento condicionam o desenvolvimento local e a cooperação federativa nos municípios brasileiros.",
      en: "Examines how fiscal capacity, territorial asymmetries, and budget rigidity shape local development and intergovernmental cooperation across Brazil."
    },
    link: "https://scholar.google.com/scholar?q=%22An%C3%A1lise+entre+a+capacidade+fiscal+e+o+desenvolvimento+local%22+%22Welles%22",
    linkLabel: { pt: "Ver publicação", en: "View paper" }
  },
  {
    id: "rsp-2024",
    category: "scientific",
    year: "2024",
    venue: "Revista do Serviço Público (RSP / ENAP) · v. 75, p. 245–265",
    title: "Autonomia Fiscal dos Municípios: O que explica e o que importa?",
    authors: "Welles Matias de Abreu, Constantino Cronemberger Mendes, Thiago Silva e Souza",
    summary: {
      pt: "Investiga como governança, capacidade tecnológica e gestão tributária ampliam a autonomia financeira das prefeituras brasileiras, reduzindo a dependência de transferências.",
      en: "Investigates how governance, technological capacity, and tax administration strengthen the fiscal autonomy of Brazilian municipalities."
    },
    link: "https://doi.org/10.21874/rsp.v75i2.10423",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "mentoring-2023",
    category: "books",
    year: "2023",
    venue: "Livro · Editora Mente Aberta · 100 p. (ISBN 9786560230262)",
    title: "Mentoring na Prática: o programa de mentoria para prefeituras brasileiras e a experiência da RGB",
    authors: "Welles Matias de Abreu, Flávia Cristina Canêdo Ramos, Luana Lourenço",
    summary: {
      pt: "Relata a experiência prática de mentoria voluntária em governança pública junto a prefeituras brasileiras, oferecendo ferramentas aplicáveis para gestores locais.",
      en: "Documents practical governance mentoring with Brazilian municipalities through Rede Governança Brasil, providing actionable tools for local leaders."
    },
    link: "https://conhecimento.igcp.org.br/wp-content/uploads/2023/11/Mentoring-na-Pratica-O-programa-de-mentoria-para-prefeituras-brasileiras-e-a-experiencia-da-RGB.pdf",
    linkLabel: { pt: "Baixar PDF", en: "Download PDF" }
  },
  {
    id: "emerald-2023",
    category: "books",
    year: "2023",
    venue: "Capítulo · The Brazilian Way of Doing Public Administration (Emerald Publishing, pp. 23–34)",
    title: "O Orçamento Aberto e Suas Ações: O Caso Brasileiro",
    authors: "Welles Matias de Abreu, Maria Luíza A. Oliveira, Ricardo Corrêa Gomes",
    summary: {
      pt: "Capítulo publicado pela editora internacional Emerald que sintetiza a evolução, as práticas e os aprendizados do orçamento aberto na administração pública brasileira.",
      en: "International chapter published by Emerald synthesizing the evolution, practices, and lessons of open budgeting in Brazilian public administration."
    },
    link: "https://doi.org/10.1108/978-1-80262-655-120231003",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "regov-2022",
    category: "scientific",
    year: "2022",
    venue: "Revista Latino-Americana de Governança (ReGOV) · v. 3, e032",
    title: "Governança Pública Humanizada: oportunidades para elevar o bem-estar social e a prosperidade sustentável",
    authors: "Flávia Cristina Canêdo Ramos, Luana Lourenço, Welles Matias de Abreu",
    summary: {
      pt: "Articula os fundamentos conceituais e práticos de uma governança centrada no ser humano, voltada ao bem-estar social e à prosperidade sustentável.",
      en: "Develops conceptual and practical foundations for human-centered public governance oriented toward social well-being and sustainable prosperity."
    },
    link: "https://doi.org/10.37497/ReGOV.v3i1.32",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "pmr-2021",
    category: "scientific",
    year: "2021",
    venue: "Public Management Review · v. 24, n. 8, pp. 1182–1207",
    title: "Shackling the Leviathan: balancing state and society powers against corruption",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Estudo internacional (premiado no INAC) que demonstra como o equilíbrio entre a capacidade do Estado e a força da sociedade civil atua de forma decisiva no controle da corrupção.",
      en: "Award-winning international study examining how balancing state capacity and civil society power works as an institutional safeguard against corruption."
    },
    link: "https://doi.org/10.1080/14719037.2021.1893802",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "rco-2021",
    category: "scientific",
    year: "2021",
    venue: "Revista de Contabilidade e Organizações (RCO / FEA-USP) · v. 15",
    title: "Transparência fiscal explica a percepção da corrupção, mas Democracia importa!",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Vencedor do Prêmio Não Aceito Corrupção (Categoria Academia, 2022). Mostra, com dados internacionais, que a transparência fiscal só gera efeito pleno contra a corrupção em ambientes democráticos.",
      en: "Winner of the Não Aceito Corrupção Award (Academia, 2022). Uses cross-country panel data to show that fiscal transparency curbs corruption effectively when paired with democracy."
    },
    link: "https://doi.org/10.11606/issn.1982-6486.rco.2021.182094",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "codigo-gov-2021",
    category: "books",
    year: "2021",
    venue: "Livro · Editora Mente Aberta / RGB · 144 p. (ISBN 9786586483703)",
    title: "Código de Boas Práticas em Governança Pública",
    authors: "Flávia Cristina Canêdo Ramos, Luana B. S. Lourenço, Welles Matias de Abreu",
    summary: {
      pt: "Guia de referência da Rede Governança Brasil com diretrizes concretas de integridade, transparência, gestão de riscos e liderança para órgãos públicos.",
      en: "Reference handbook by Rede Governança Brasil outlining actionable guidelines for integrity, transparency, risk management, and public leadership."
    },
    link: "https://www.rgb.org.br/c%C3%B3pia-e-books",
    linkLabel: { pt: "Acessar e-book", en: "Open e-book" }
  },
  {
    id: "ipea-td-2021",
    category: "scientific",
    year: "2021",
    venue: "Texto para Discussão (IPEA) · TD 2674",
    title: "Teoria e Prática sobre Planejamento e Orçamento Plurianuais",
    authors: "Constantino Cronemberger Mendes, Welles Matias de Abreu, Thiago Silva e Souza",
    summary: {
      pt: "Avalia tecnicamente a arquitetura do planejamento de médio prazo no Brasil, examinando a relação entre o Plano Plurianual (PPA) e propostas de orçamento plurianual.",
      en: "Technical IPEA study evaluating Brazil's medium-term planning architecture and the interplay between the Multi-Year Plan (PPA) and multi-year budgeting."
    },
    link: "https://doi.org/10.38116/td2674",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "ipea-bapi-2021",
    category: "scientific",
    year: "2021",
    venue: "Boletim de Análise Político-Institucional (IPEA) · n. 28, pp. 11–17",
    title: "PPA 2016-2019: Realismo e Aderência",
    authors: "Constantino Cronemberger Mendes, Welles Matias de Abreu, Thiago Silva e Souza",
    summary: {
      pt: "Analisa o grau de realismo fiscal e de aderência operacional do Plano Plurianual federal, oferecendo subsídios para aprimorar a gestão estratégica governamental.",
      en: "Analyzes fiscal realism and operational adherence in Brazil's 2016–2019 federal Multi-Year Plan, offering recommendations for strategic planning."
    },
    link: "https://doi.org/10.38116/bapi28art1",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "ipea-brua-2020",
    category: "scientific",
    year: "2020",
    venue: "Boletim Regional, Urbano e Ambiental (IPEA) · n. 22, pp. 47–52",
    title: "Planejamento e Orçamento Plurianuais: Mecanismos Complementares ou Substitutos?",
    authors: "Welles Matias de Abreu, Thiago Silva e Souza, Constantino Cronemberger Mendes",
    summary: {
      pt: "Discute por que planejamento plurianual e orçamento plurianual desempenham papéis complementares — e os riscos de substituir um pelo outro.",
      en: "Discusses why multi-year planning and multi-year budgeting play complementary institutional roles — and the risks of treating them as substitutes."
    },
    link: "https://doi.org/10.38116/brua22art4",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "barnabe-2020",
    category: "books",
    year: "2020",
    venue: "Livro · Trilogia de Crônicas · Brasília (ISBN 9798657745559)",
    title: "Um olhar de Barnabé para com a Governança",
    authors: "Welles Matias de Abreu",
    summary: {
      pt: "Crônicas acessíveis e reflexivas sobre mais de duas décadas de transformações no serviço público brasileiro, aproximando estratégia, controle e liderança do cotidiano do cidadão.",
      en: "Accessible chronicles reflecting on over two decades of evolution in Brazilian public administration, translating governance into everyday civic value."
    },
    link: "https://scholar.google.com/scholar?q=%22Um+olhar+de+Barnab%C3%A9+para+com+a+Governan%C3%A7a%22",
    linkLabel: { pt: "Saiba mais", en: "Learn more" }
  },
  {
    id: "rsp-2019",
    category: "scientific",
    year: "2019",
    venue: "Revista do Serviço Público (RSP / ENAP) · v. 70, pp. 83–102",
    title: "Participação política e gestão fiscal explicam desenvolvimento social nos municípios brasileiros?",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes, D. C. Ribeiro, J. Matias-Pereira, F. J. B. Souza",
    summary: {
      pt: "Avalia empiricamente como o engajamento político da população e a qualidade da gestão fiscal municipal se associam a avanços no desenvolvimento social local.",
      en: "Empirically evaluates how citizen political participation and sound municipal fiscal management associate with local social development."
    },
    link: "https://doi.org/10.21874/rsp.v70i1.1429",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "rap-2018",
    category: "scientific",
    year: "2018",
    venue: "Revista de Administração Pública (RAP / FGV) · v. 52, pp. 593–609",
    title: "Measuring collaborative stakeholder influence and open budget actions",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Propõe indicadores empíricos para medir como o engajamento colaborativo de atores sociais e a abertura do orçamento se traduzem em melhores entregas públicas.",
      en: "Proposes empirical indicators measuring how collaborative stakeholder influence and open budget initiatives translate into social development."
    },
    link: "https://doi.org/10.1590/0034-7612173451",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "routledge-2018",
    category: "books",
    year: "2018",
    venue: "Capítulo · The Routledge Handbook of International Local Government (pp. 325–343)",
    title: "Improving social development in Brazil through an open budget perspective: Does collaborative stakeholder engagement matter?",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Capítulo internacional que analisa como a abertura orçamentária combinada ao diálogo com a sociedade civil favorece o desenvolvimento humano nos governos locais brasileiros.",
      en: "International handbook chapter analyzing how open budgeting combined with civic stakeholder engagement supports local human development in Brazil."
    },
    link: "https://scholar.google.com/scholar?q=%22Improving+social+development+in+Brazil+through+an+open+budget+perspective%22",
    linkLabel: { pt: "Referência", en: "Reference" }
  },
  {
    id: "tese-unb-2017",
    category: "scientific",
    year: "2017",
    venue: "Tese de Doutorado · Universidade de Brasília (UnB)",
    title: "Unlocking the Government Door to Society: How Does Open Budgeting Relate to Social Development?",
    authors: "Welles Matias de Abreu (Orientador: Ricardo Corrêa Gomes)",
    summary: {
      pt: "Pesquisa de doutorado que estabelece bases conceituais e empíricas sobre como a abertura do orçamento governamental se conecta ao progresso social.",
      en: "Doctoral dissertation establishing conceptual and empirical evidence on how opening government budgets to society relates to social development."
    },
    link: "https://scholar.google.com/scholar?q=%22Unlocking+the+Government+Door+to+Society%22+%22Welles%22",
    linkLabel: { pt: "Ver tese", en: "View thesis" }
  },
  {
    id: "cgg-2016",
    category: "scientific",
    year: "2016",
    venue: "Contabilidade, Gestão e Governança (UnB) · v. 19, n. 3, pp. 422–439",
    title: "Do open budget institutional changes improve social development?",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Investiga em perspectiva comparada se reformas institucionais em direção ao orçamento aberto resultam em melhorias mensuráveis no desenvolvimento social.",
      en: "Investigates in comparative perspective whether institutional reforms toward open budgeting yield measurable gains in social development."
    },
    link: "https://doi.org/10.21714/1984-3925_2016v19n3a5",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "scg-2015",
    category: "scientific",
    year: "2015",
    venue: "Sociedade, Contabilidade e Gestão (UFRJ) · v. 10, n. 2, pp. 54–69",
    title: "Transparência Fiscal Explica Desenvolvimento Social nos Estados Brasileiros?",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes, Solange Alfinito",
    summary: {
      pt: "Analisa a relação entre indicadores de transparência fiscal nos estados brasileiros e os avanços socioeconômicos registrados pela população.",
      en: "Analyzes the relationship between fiscal transparency indicators across Brazilian states and socioeconomic progress."
    },
    link: "https://doi.org/10.21446/scg_ufrj.v10i2.13350",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "rsp-2014-decisao",
    category: "scientific",
    year: "2014",
    venue: "Revista do Serviço Público (RSP / ENAP) · v. 63, n. 2, pp. 135–155",
    title: "Modelos de tomada de decisão no processo orçamentário brasileiro: uma agenda de pesquisas",
    authors: "Welles Matias de Abreu, Vinicius M. Neiva, N. Lima",
    summary: {
      pt: "Mapeia como decisões orçamentárias são formadas no Brasil e propõe uma agenda de investigação voltada à modernização do processo decisório estatal.",
      en: "Maps decision-making dynamics in Brazil's federal budget process and proposes a research agenda for institutional modernization."
    },
    link: "https://doi.org/10.21874/rsp.v63i2.92",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "rsp-2014-emancipatoria",
    category: "scientific",
    year: "2014",
    venue: "Revista do Serviço Público (RSP / ENAP) · v. 61, n. 3, pp. 269–286",
    title: "Orçamento público: análise da formulação de estratégias sob a perspectiva do planejamento emancipatório e desenvolvimentista",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Examina a formulação estratégica no orçamento federal à luz do planejamento emancipatório e das reformas gerenciais no setor público brasileiro.",
      en: "Examines strategic formulation in federal budgeting through emancipatory planning and Brazilian public management reforms."
    },
    link: "https://doi.org/10.21874/rsp.v61i3.50",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "enap-book-2014",
    category: "books",
    year: "2014",
    venue: "Material Didático · Escola Nacional de Administração Pública (ENAP)",
    title: "Gestão de Orçamento Público",
    authors: "Welles Matias de Abreu, Daniela Guimarães Rode",
    summary: {
      pt: "Obra didática amplamente utilizada na formação de servidores públicos, apresentando o funcionamento do orçamento brasileiro de maneira prática, estruturada e clara.",
      en: "Widely adopted instructional textbook for Brazilian civil servants, explaining public budgeting processes in a structured and practical manner."
    },
    link: "https://scholar.google.com/scholar?q=%22Gest%C3%A3o+do+or%C3%A7amento+p%C3%BAblico%22+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Consultar", en: "Consult" }
  },
  {
    id: "rap-2013",
    category: "scientific",
    year: "2013",
    venue: "Revista de Administração Pública (RAP / FGV) · v. 47, n. 2, pp. 515–540",
    title: "O orçamento público brasileiro e a perspectiva emancipatória: existem evidências empíricas que sustentam esta aproximação?",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Examina o processo orçamentário brasileiro sob a ótica do planejamento emancipatório e desenvolvimentista, discutindo limites e possibilidades para uma gestão orientada ao desenvolvimento.",
      en: "Analyzes Brazil's budgetary process through emancipatory planning and developmentalist lenses, examining empirical evidence and strategic potential."
    },
    link: "https://doi.org/10.1590/s0034-76122013000200011",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "veja-2026",
    category: "technical",
    year: "2026",
    venue: "Revista Veja (parceria INAC) · set. 2026",
    title: "Para além do foco no controle: a governança como chave para o progresso!",
    authors: "Welles Matias de Abreu",
    summary: {
      pt: "Defende uma visão contemporânea de governança que supera o controle meramente punitivo para atuar como motor de eficiência estatal e confiança pública.",
      en: "Argues for a modern view of governance that goes beyond punitive oversight to serve as a driver of public efficiency and societal progress."
    },
    link: "https://www.google.com/search?q=%22Para+al%C3%A9m+do+foco+no+controle%22+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Ler artigo", en: "Read article" }
  },
  {
    id: "jota-juros",
    category: "technical",
    year: "2026",
    venue: "Portal JOTA · Análise Econômica e Políticas Públicas (ago. 2026)",
    title: "Como o conflito entre orçamento e juros trava a prosperidade de um país?",
    authors: "Welles Matias de Abreu, Antônio José Chatack Carmelo",
    summary: {
      pt: "Explica em linguagem direta como o desalinhamento entre dívida pública, taxa de juros e orçamento comprime investimentos essenciais em saúde, educação e infraestrutura.",
      en: "Explains in accessible terms how misalignment between public debt, interest rates, and the budget squeezes vital investments in health, education, and infrastructure."
    },
    link: "https://www.google.com/search?q=%22conflito+entre+or%C3%A7amento+e+juros%22+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Ler análise", en: "Read analysis" }
  },
  {
    id: "estadao-triade-2025",
    category: "technical",
    year: "2025",
    venue: "O Estado de S. Paulo · Blog do Fausto Macedo (jun. 2025)",
    title: "O modelo Tríade da Integridade: uma abordagem sistêmica para o combate à corrupção no Brasil",
    authors: "Welles Matias de Abreu",
    summary: {
      pt: "Propõe uma visão integrada e sistêmica de integridade pública para superar ações fragmentadas de controle e fortalecer a confiança nas instituições.",
      en: "Proposes a systemic public integrity framework to move beyond fragmented oversight and strengthen institutional trust in Brazil."
    },
    link: "https://www.google.com/search?q=%22Tr%C3%ADade+da+Integridade%22+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Ler artigo", en: "Read article" }
  },
  {
    id: "inac-2025",
    category: "technical",
    year: "2025",
    venue: "Instituto Não Aceito Corrupção (INAC) · fev. 2025",
    title: "A transparência como pilar da democracia e instrumento de combate à corrupção",
    authors: "Welles Matias de Abreu",
    summary: {
      pt: "Reflexão institucional sobre como publicidade, clareza orçamentária e controle social fortalecem a democracia e protegem o interesse público.",
      en: "Institutional reflection on how openness, budget clarity, and civic oversight reinforce democracy and safeguard the public interest."
    },
    link: "https://www.google.com/search?q=%22transpar%C3%AAncia+como+pilar+da+democracia%22+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Ler texto", en: "Read piece" }
  },
  {
    id: "estadao-serie-2023",
    category: "technical",
    year: "2022–2023",
    venue: "O Estado de S. Paulo · Blog Gestão, Política e Sociedade (8 artigos)",
    title: "Série sobre Autonomia Fiscal, Regionalização do PPA, Proteção de Dados e Combate à Corrupção",
    authors: "Welles Matias de Abreu e coautores",
    summary: {
      pt: "Conjunto de oito artigos traduzindo para o público amplo temas como autonomia fiscal municipal, regionalização do PPA, estabilidade fiscal, proteção de dados e equilíbrio entre Estado e sociedade.",
      en: "Series of eight op-eds translating municipal fiscal autonomy, regionalized multi-year planning, data protection, and anti-corruption governance for general readers."
    },
    link: "https://www.google.com/search?q=site:estadao.com.br+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Ver colunas", en: "View columns" }
  },
  {
    id: "migalhas-gov",
    category: "technical",
    year: "2022",
    venue: "Portal Migalhas · Coluna Governança: uma boa prática",
    title: "Governança pública humanizada: oportunidades para elevar o bem-estar social e a prosperidade sustentável",
    authors: "Welles Matias de Abreu, Luana Lourenço, Flávia Cristina Canêdo Ramos",
    summary: {
      pt: "Apresenta caminhos práticos para incorporar empatia, transparência e foco no cidadão nas estruturas de governança do setor público.",
      en: "Presents practical pathways to embed empathy, transparency, and citizen-centered outcomes into public sector governance."
    },
    link: "https://www.google.com/search?q=%22Governan%C3%A7a+p%C3%BAblica+humanizada%22+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Ler artigo", en: "Read article" }
  },
  {
    id: "onu-gift-2012",
    category: "technical",
    year: "2012",
    venue: "Organização das Nações Unidas (ONU) · Resolução A/RES/67/218 (GIFT / Governo Brasileiro)",
    title: "Promoting transparency, participation and accountability in fiscal policies",
    authors: "Iniciativa do Governo Brasileiro na Global Initiative for Fiscal Transparency (GIFT)",
    summary: {
      pt: "Produção técnica internacional vinculada à atuação como representante do Governo Brasileiro na GIFT, consolidando princípios globais de transparência e participação fiscal.",
      en: "International policy contribution as Brazil's representative at GIFT, consolidating global principles for fiscal transparency, participation, and accountability."
    },
    link: "https://www.google.com/search?q=%22A/RES/67/218%22+%22Promoting+transparency%2C+participation+and+accountability+in+fiscal+policies%22",
    linkLabel: { pt: "Ver resolução", en: "View resolution" }
  }
];

const TRANSLATIONS = {
  pt: {
    skip: "Pular para o conteúdo principal",
    "nav.about": "Sobre",
    "nav.work": "Atuação",
    "nav.research": "Pesquisa",
    "nav.publications": "Publicações",
    "nav.projects": "Projetos",
    "nav.contact": "Contato",
    "hero.eyebrow": "Administração Pública · Governança · Pesquisa",
    "hero.subtitle": "Analista de Planejamento e Orçamento (APO/SOF), pesquisador, professor e escritor dedicado a aproximar gestão pública, transparência e bem-estar social.",
    "hero.lead": "Há mais de 28 anos no serviço público federal, trabalho na ponte entre a prática da gestão orçamentária e a pesquisa acadêmica. Meu objetivo é simples: ajudar instituições públicas e privadas a planejar melhor, prestar contas com clareza e transformar recursos em entregas reais para a sociedade.",
    "hero.ctaPubs": "Explorar publicações",
    "hero.ctaContact": "Conversar e conectar",
    "hero.ctaPrint": "Salvar resumo (PDF)",
    "hero.scholar": "Google Acadêmico",
    "hero.badge": "Pós-Doutor (FGV) · Doutor (UnB)",
    "stats.career": "No serviço público federal (APO/SOF desde 1998), com lideranças em 8+ órgãos e ministérios",
    "stats.acadVal": "Pós-Doc & PhD",
    "stats.acad": "Pós-Doutorado na FGV EAESP, Doutorado e Mestrado na UnB, 22 orientações e 15 bancas",
    "stats.projects": "Supervisionados em cooperação internacional ambiental, além de atuação na GIFT/ONU",
    "stats.awardsVal": "8 prêmios",
    "stats.awards": "INAC, Melhor Artigo no EnANPAD e EBAP/SBAP, Egresso Destaque UnB, RGB e Prêmios SOF",
    "about.kicker": "Quem sou",
    "about.title": "Entre a prática do orçamento público, a ciência e o diálogo com a sociedade",
    "about.desc": "Uma trajetória construída com rigor técnico, escuta institucional e compromisso com políticas públicas que façam sentido na vida real das pessoas.",
    "about.p1": "Sou servidor público federal de carreira desde 1998, atuando como Analista de Planejamento e Orçamento (APO) vinculado à Secretaria de Orçamento Federal (SOF). Ao longo dessas décadas na Esplanada dos Ministérios, exerci funções de liderança em áreas como Orçamento Federal, Desenvolvimento Regional (MIDR), Meio Ambiente (MMA e IBAMA), Recursos Hídricos (ANA), Energia Elétrica (ANEEL), Trabalho e Previdência Social — além de representar o Governo Brasileiro na Global Initiative for Fiscal Transparency (GIFT).",
    "about.p2": "Minha formação combina duas raízes complementares — Administração (UDF) e Engenharia Agronômica (UnB) — que evoluíram para o Mestrado e o Doutorado em Administração pela Universidade de Brasília (UnB) e o Pós-Doutorado em Administração Pública e Governo pela Fundação Getulio Vargas (FGV EAESP), acompanhados de formação contínua em Inteligência Artificial, Ciência de Dados e Avaliação de Políticas Públicas.",
    "about.p3": "Acredito que orçamento público, contas fiscais e governança não precisam ficar restritos a especialistas. Além da pesquisa publicada em periódicos nacionais e internacionais e da atuação como revisor científico, dedico-me à docência em pós-graduação (IBMEC, FGV, ENAP, UnB/UAB e IGCP), a orientações acadêmicas, à autoria de livros e a artigos na imprensa — sempre buscando traduzir temas complexos em linguagem clara, educada e útil para gestores, pesquisadores e cidadãos.",
    "about.quote": "“Governança pública vai além do controle burocrático: trata-se de alinhar estratégia, liderança e responsabilidade para gerar bem-estar social e confiança nas instituições.”",
    "about.quoteSrc": "Síntese editorial inspirada na obra “Um olhar de Barnabé para com a Governança”",
    "edu.title": "Formação Acadêmica",
    "edu.postdoc": "Pós-Doutorado em Administração Pública e Governo",
    "edu.phd": "Doutorado em Administração",
    "edu.msc": "Mestrado em Administração",
    "edu.esp1": "Especialização em Gestão Pública",
    "edu.esp2": "Especialização em Planejamento, Orçamento e Gestão Pública",
    "edu.grad": "Engenharia Agronômica (UnB) & Administração (UDF)",
    "edu.gradInst": "Dupla graduação — Brasília, DF",
    "edu.continuing": "<strong>Formação contínua:</strong> Inteligência Artificial aplicada (ENAP, 2024), Ciência de Dados (R e Python), ISO 37000, Análise de Impacto Regulatório e Gestão Financeira (Banco Mundial).",
    "edu.languages": "<strong>Idiomas:</strong> Português (nativo) · Inglês (avançado) · Espanhol (intermediário).",
    "work.kicker": "Onde atuo e com o que trabalho",
    "work.title": "Atuação executiva, docência e articulação institucional",
    "work.desc": "Experiência sólida na alta administração federal combinada com ensino de pós-graduação, pesquisa aplicada e contribuição ativa ao debate público nacional.",
    "work.c1Title": "Carreira Pública e Liderança",
    "work.c1Desc": "Atuação estratégica no ciclo de planejamento e orçamento federal, governança institucional, auditoria baseada em riscos e gestão de recursos externos.",
    "work.c1L1": "Analista de Planejamento e Orçamento (APO) — SOF/MPO (desde 1998), incluindo Coordenador-Geral de Desenvolvimento Institucional e Secretário-Adjunto Substituto.",
    "work.c1L2": "Assessor na Diretoria de Orçamento e Finanças (CCE 1.13) — Ministério da Integração e do Desenvolvimento Regional (MIDR, 2023–Atual).",
    "work.c1L3": "Lideranças anteriores: Coordenador-Geral de Assuntos Estratégicos (IBAMA), Coordenador de Planejamento e Auditoria (ANA), Coordenador-Geral do PPA e Subsecretário Substituto (ME), Diretor de Recursos Externos (MMA — 90+ projetos) e chefias na ANEEL, Trabalho e Previdência.",
    "work.c1L4": "Representante do Governo Brasileiro na Global Initiative for Fiscal Transparency (GIFT, EUA, 2012–2014) e representante substituto da SOF na ENCCLA.",
    "work.c2Title": "Docência e Pesquisa Aplicada",
    "work.c2Desc": "Formação de lideranças públicas e executivos, unindo rigor metodológico à realidade cotidiana das organizações.",
    "work.c2L1": "Professor de Pós-Graduação no Grupo IBMEC (2021–Atual) e docente convidado no IGCP, ENAP, ESAF, UnB/UAB e Mestrado da FGV EAESP.",
    "work.c2L2": "22 orientações concluídas (especialização e graduação) e 15 participações em bancas de doutorado, mestrado e especialização (UnB, FGV, ENAP, UFV e UFRN).",
    "work.c2L3": "Revisor de periódicos internacionais e nacionais (Public Management Review, Financial Accountability & Management, RAP, RSP, RCO) e membro de corpo editorial (ReGOV e BASE).",
    "work.c2L4": "Estudos técnicos e científicos em parceria com pesquisadores do IPEA, UnB e FGV.",
    "work.c3Title": "Governança e Debate Público",
    "work.c3Desc": "Participação ativa em redes qualificadas de integridade, fóruns internacionais e divulgação de análises acessíveis nos principais veículos nacionais.",
    "work.c3L1": "Coordenador voluntário do Comitê de Governança na Prática na Rede Governança Brasil (RGB) e colaborador ativo do INAC.",
    "work.c3L2": "Autor/coautor de livros de referência: <em>Mentoring na Prática</em> (2023), <em>Código de Boas Práticas em Governança Pública</em> (2021) e <em>Um olhar de Barnabé para com a Governança</em> (2020).",
    "work.c3L3": "Articulista convidado em veículos de grande circulação: Veja, O Estado de S. Paulo (9+ colunas), JOTA e Migalhas.",
    "work.c3L4": "Apresentações internacionais na OGP (Londres), BID (EUA/México), IRSPM, ASPA, PMRC, GIGAPP e visita técnica ao Tesouro Britânico.",
    "exec.skillsTitle": "Áreas de Especialidade",
    "exec.skillsDesc": "Competências desenvolvidas em contextos de alta complexidade regulatória, fiscal e interinstitucional:",
    "tag.1": "Orçamento Público e Finanças",
    "tag.2": "Governança Pública e Corporativa",
    "tag.3": "Planejamento Estratégico Plurianual",
    "tag.4": "Transparência Fiscal e Accountability",
    "tag.5": "Gestão de Riscos e Auditoria",
    "tag.6": "Cooperação Internacional",
    "tag.7": "Federalismo Fiscal",
    "tag.8": "Engajamento de Stakeholders",
    "tag.9": "Desenvolvimento Institucional",
    "tag.10": "Integridade e Combate à Corrupção",
    "tag.11": "Avaliação de Políticas Públicas",
    "tag.12": "IA e Dados na Gestão Pública",
    "exec.collabTitle": "Como posso contribuir",
    "exec.collabDesc": "Aberto a conversas construtivas com instituições públicas, setor privado, organismos internacionais, universidades e imprensa:",
    "exec.c1": "<strong>Liderança executiva e conselhos:</strong> apoio estratégico em governança, orçamento, riscos e planejamento de longo prazo.",
    "exec.c2": "<strong>Consultoria técnica e estudos aplicados:</strong> diagnóstico fiscal, orçamento aberto e desenho de políticas públicas baseadas em evidências.",
    "exec.c3": "<strong>Docência executiva e palestras:</strong> cursos, workshops e conferências traduzindo finanças públicas e governança de forma clara.",
    "exec.c4": "<strong>Pesquisa e imprensa:</strong> parcerias acadêmicas internacionais, bancas avaliadoras e entrevistas sobre conjuntura fiscal.",
    "research.kicker": "O que pesquiso",
    "research.title": "Linhas de pesquisa explicadas de forma simples",
    "research.desc": "Minha produção científica busca responder perguntas práticas: como o dinheiro público pode ser gerido com mais clareza, participação e retorno concreto para a sociedade?",
    "research.plainLabel": "Na prática:",
    "research.r1Title": "Orçamento Aberto e Desenvolvimento Social",
    "research.r1Desc": "Investigo como práticas de orçamento aberto — que combinam transparência das contas, participação cidadã e prestação de contas — se relacionam com indicadores de desenvolvimento humano e redução de desigualdades.",
    "research.r1Plain": "Quando a sociedade entende e acompanha onde os recursos são aplicados, as decisões tendem a refletir melhor necessidades reais como saúde, educação e infraestrutura.",
    "research.r2Title": "Transparência Fiscal, Democracia e Integridade",
    "research.r2Desc": "Analiso dados comparados de diversos países para compreender como o equilíbrio entre a força do Estado e a participação organizada da sociedade contribui para conter a corrupção.",
    "research.r2Plain": "Publicar números na internet ajuda, mas não basta sozinho. A transparência só reduz a corrupção de fato quando existe democracia ativa e instituições que permitem cobrar resultados.",
    "research.r3Title": "Planejamento Plurianual e Autonomia Fiscal",
    "research.r3Desc": "Estudo a articulação entre o Plano Plurianual (PPA) e o orçamento público, além dos fatores de gestão, tecnologia e governança que ampliam a capacidade financeira de estados e municípios brasileiros.",
    "research.r3Plain": "Ajuda governos a planejar além do curto prazo e permite que prefeituras dependam menos de repasses emergenciais para oferecer serviços públicos de qualidade.",
    "research.r4Title": "Governança Pública Humanizada e Estratégia",
    "research.r4Desc": "Exploro modelos de tomada de decisão e governança centrados em três pilares — estratégia, controle e liderança — buscando superar a cultura meramente formalista no setor público.",
    "research.r4Plain": "Em vez de controles que apenas travam processos, defende-se uma gestão pública inteligente, ética e empática, com foco no cidadão como razão de existir do Estado.",
    "pubs.kicker": "Produção intelectual",
    "pubs.title": "Publicações científicas, livros e artigos técnicos",
    "pubs.desc": "Seleção verificada a partir do Currículo Lattes (CNPq) e ORCID, incluindo artigos em periódicos nacionais e internacionais, livros, capítulos, estudos técnicos (IPEA/ENAP/ONU) e artigos de opinião.",
    "awards.title": "Reconhecimentos e Prêmios Acadêmicos e Institucionais",
    "awards.a1": "<strong>Prêmio Não Aceito Corrupção (INAC, 2022 e 4ª ed.):</strong> Vencedor na categoria Academia (<em>Transparência Fiscal e Democracia</em>) e premiado na 4ª edição (<em>Algemando o Leviatã</em>).",
    "awards.a2": "<strong>Melhores Artigos Científicos (ANPAD e SBAP):</strong> Melhor Artigo em Administração Pública no <em>EnANPAD</em> (2017); Melhor Artigo sobre Transparência e Governo Aberto na <em>SBAP</em> (2021); e Melhor Artigo do GT 11 (Federalismo) no <em>IX EBAP / FGV</em> (2022).",
    "awards.a3": "<strong>Prêmios SOF de Monografias & Mérito Institucional:</strong> Menções honrosas no <em>XI Prêmio SOF</em> (ENAP, 2022) e no <em>IV Prêmio SOF</em> (ESAF, 2011); <em>Prêmio Egresso Destaque 2016–2020</em> (PPGA-UnB, 2021) e destaque pelo fomento à governança pela <em>Rede Governança Brasil (RGB, 2021)</em>.",
    "pubs.fAll": "Todas",
    "pubs.fSci": "Artigos Científicos",
    "pubs.fBooks": "Livros & Capítulos",
    "pubs.fTech": "Técnicas & Imprensa",
    "pubs.searchLabel": "Buscar publicações",
    "pubs.searchPlaceholder": "Filtrar por tema, revista ou ano...",
    "pubs.moreText": "Deseja consultar a produção bibliográfica completa (incluindo 23 trabalhos em anais, 18 apresentações, 22 orientações e 15 bancas)?",
    "pubs.scholarBtn": "Google Acadêmico ↗",
    "pubs.empty": "Nenhuma publicação encontrada para o filtro informado.",
    "proj.kicker": "Projetos e iniciativas",
    "proj.title": "Iniciativas de gestão, pesquisa e divulgação pública",
    "proj.desc": "Frentes de trabalho que ilustram como teoria, prática administrativa e comunicação clara se conectam ao longo da minha carreira.",
    "proj.p1Tag": "Livros, Mentoria & Cultura Pública",
    "proj.p1Title": "Governança na Prática: Livros, Mentoria a Prefeituras e Painel Interativo",
    "proj.p1Desc": "Frente editorial e voluntária voltada a aproximar a governança do cotidiano do servidor e do cidadão — reunindo a trilogia <em>Um olhar de Barnabé para com a Governança</em> (2020), o <em>Código de Boas Práticas em Governança Pública</em> (2021), o livro <em>Mentoring na Prática</em> (2023) e um painel interativo de boas práticas em Power BI junto à Rede Governança Brasil (RGB).",
    "proj.p1M1": "3 livros publicados (2020–2023)",
    "proj.p1M2": "Mentoria para prefeituras brasileiras",
    "proj.p1M3": "Comitê de Governança na Prática (RGB)",
    "proj.p6Tag": "Dados Abertos & Eficiência do Gasto",
    "proj.p6Title": "Operação Carro-Pipa: Diagnóstico Georreferenciado e Transição Hídrica",
    "proj.p6Desc": "Estudo técnico aberto com dados oficiais (2016–2026), painel interativo e proposta de transição hídrica estruturante voltada a ampliar a segurança hídrica e otimizar o uso de recursos públicos no Semiárido.",
    "proj.p6M1": "Dados oficiais 2016–2026",
    "proj.p6Live": "Abrir painel interativo ↗",
    "proj.p6Link": "Ver repositório público ↗",
    "proj.repoLink": "Repositório ↗",
    "proj.p7Tag": "Portal Temático & Curadoria",
    "proj.p7Title": "Portal de Governança Orçamentária",
    "proj.p7Desc": "Hub de referência sobre transparência fiscal, ciclo orçamentário brasileiro, indicadores de governança, curadoria diária automatizada, infográfico e tutorial em vídeo.",
    "proj.p7Link": "Acessar portal ↗",
    "proj.p8Tag": "Controle Social & Dados Abertos",
    "proj.p8Title": "Observatório do Orçamento Cidadão",
    "proj.p8Desc": "Monitoramento contínuo e visualização acessível de despesas públicas federais, emendas e transferências, aproximando dados orçamentários do controle social.",
    "proj.p8Link": "Acessar observatório ↗",
    "proj.p9Tag": "Educação Musical & Didática",
    "proj.p9Title": "Portal Bateria para Iniciantes",
    "proj.p9Desc": "Guia interativo gratuito com fundamentos de técnica, leitura rítmica, metrônomo e exercícios progressivos para quem está começando na bateria.",
    "proj.p9Link": "Acessar portal ↗",
    "proj.p10Tag": "Esporte & Regulamento Técnico",
    "proj.p10Title": "Pedana Brasil — Trap Americano",
    "proj.p10Desc": "Portal técnico e comunitário dedicado ao Trap Americano no Brasil, reunindo regras, cálculo de métricas, calendário e referências para praticantes.",
    "proj.p10Link": "Acessar portal ↗",
    "meta.title": "Welles Matias de Abreu — Governança Pública, Orçamento e Pesquisa",
    "meta.description": "Página profissional e acadêmica de Welles Matias de Abreu: Analista de Planejamento e Orçamento (APO/SOF), Pós-Doutor (FGV EAESP), Doutor (UnB), professor, pesquisador e escritor sobre governança pública, orçamento aberto e transparência fiscal.",
    "proj.p2Tag": "Gestão Internacional & Sustentabilidade",
    "proj.p2Title": "90+ Projetos de Cooperação Internacional e Sistema APREX (MMA)",
    "proj.p2Desc": "Como Diretor de Recursos Externos em Cooperações Internacionais na área ambiental, supervisionou mais de 90 projetos financiados por organismos internacionais, estruturando o processo de gestão, o <em>Manual Técnico de Projetos de Recursos Externos</em> (2017) e o módulo de software <em>APREX</em> (2018).",
    "proj.p2M1": "90+ projetos supervisionados",
    "proj.p2M2": "Manual técnico & sistema APREX",
    "proj.p3Tag": "Diplomacia Fiscal & Transparência Global",
    "proj.p3Title": "Representação do Brasil na GIFT e Resolução A/RES/67/218 da ONU",
    "proj.p3Desc": "Representante do Governo Brasileiro na <em>Global Initiative for Fiscal Transparency (GIFT)</em> entre 2012 e 2014, contribuindo para os Princípios de Alto Nível de Transparência Fiscal, a Resolução A/RES/67/218 da ONU e diálogos na OGP (Londres), BID e Tesouro Britânico.",
    "proj.p3M1": "GIFT · ONU · OGP · BID",
    "proj.p3M2": "Transparência fiscal internacional",
    "proj.p4Tag": "Planejamento, Auditoria & Federalismo",
    "proj.p4Title": "Planejamento Plurianual (PPA), Auditoria Hídrica e Manuais Federais",
    "proj.p4Desc": "Atuação direta no planejamento estratégico da SOF (2007–2015), nos Manuais Técnicos Orçamentários (MTO) e da Despesa Nacional (STN/SOF), na Coordenação-Geral do PPA, em auditorias estratégicas na ANA (CNARH e reservatórios) e em estudos sobre autonomia municipal com o IPEA.",
    "proj.p4M1": "SOF · ME · ANA · IPEA",
    "proj.p4M2": "PPA, MTO e auditoria baseada em riscos",
    "proj.p5Tag": "Educação Executiva & Debate Público",
    "proj.p5Title": "Formação de Gestores Públicos e Colunas na Imprensa Nacional",
    "proj.p5Desc": "Docência em pós-graduação e capacitação (IBMEC, FGV, ENAP, ESAF, UnB/UAB e IGCP), 22 orientações acadêmicas, 15 bancas, autoria do material <em>Gestão de Orçamento Público</em> (ENAP) e artigos recorrentes em <em>Veja</em>, <em>Estadão</em>, <em>JOTA</em> e <em>Migalhas</em>.",
    "proj.p5M1": "IBMEC · FGV · ENAP · UnB",
    "proj.p5M2": "Veja · Estadão · JOTA · Migalhas",
    "contact.kicker": "Contato e diálogo",
    "contact.title": "Será um prazer conversar",
    "contact.desc": "Estou sempre aberto ao diálogo sobre projetos de governança, oportunidades executivas ou de conselhos, convites para palestras e aulas, parcerias acadêmicas e entrevistas. Fique à vontade para entrar em contato pelo canal mais conveniente para você.",
    "contact.btnLinkedin": "Conectar no LinkedIn",
    "contact.btnCopy": "Copiar e-mail",
    "contact.emailLabel": "E-mail direto",
    "contact.copied": "E-mail copiado para a área de transferência.",
    "footer.rights": "Todos os direitos reservados.",
    "footer.note": "Brasília, Brasil · Página pública profissional e acadêmica",
    "footer.updatedLabel": "Última atualização:",
    "footer.aiNotice": "Dados públicos compilados e atualizados automaticamente por IA a partir do Currículo Lattes (CNPq), ORCID, Google Acadêmico, GitHub e imprensa.",
    "footer.lgpdNotice": "Aviso LGPD (Lei nº 13.709/2018): Este site não utiliza cookies, analytics ou armazenamento local; logs técnicos podem ser registrados pelo GitHub Pages e Google Fonts. Controlador e Canal do Titular (Art. 18): Welles Matias de Abreu (wellesmatias@gmail.com | linkedin.com/in/welles-abreu)."
  },
  en: {
    skip: "Skip to main content",
    "nav.about": "About",
    "nav.work": "Experience",
    "nav.research": "Research",
    "nav.publications": "Publications",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.eyebrow": "Public Administration · Governance · Research",
    "hero.subtitle": "Federal Planning & Budget Analyst (APO/SOF), researcher, graduate professor, and author bridging public management, fiscal transparency, and social well-being.",
    "hero.lead": "With over 28 years in Brazil's federal civil service, I work at the intersection of public budgeting practice and rigorous academic research. My goal is straightforward: helping public and private organizations plan better, account clearly, and turn resources into tangible value for society.",
    "hero.ctaPubs": "Explore publications",
    "hero.ctaContact": "Connect & talk",
    "hero.ctaPrint": "Save summary (PDF)",
    "hero.scholar": "Google Scholar",
    "hero.badge": "Postdoc (FGV) · PhD (UnB)",
    "stats.career": "In Brazil's federal civil service (APO/SOF since 1998), with leadership roles across 8+ ministries and agencies",
    "stats.acadVal": "Postdoc & PhD",
    "stats.acad": "Postdoc at FGV EAESP; PhD & MSc at UnB; 22 supervised theses/monographs & 15 academic committees",
    "stats.projects": "Supervised across international environmental cooperation, plus Brazilian representation at GIFT/UN",
    "stats.awardsVal": "8 awards",
    "stats.awards": "INAC, Best Paper at EnANPAD & EBAP/SBAP, UnB Distinguished Alumni, RGB & SOF Awards",
    "about.kicker": "Who I am",
    "about.title": "Bridging public budgeting practice, research evidence, and public dialogue",
    "about.desc": "A career built on technical rigor, institutional listening, and commitment to public policies that make a concrete difference in people's lives.",
    "about.p1": "I have served as a career federal Planning and Budget Analyst (APO) at Brazil's Federal Budget Secretariat (SOF) since 1998. Across nearly three decades in the federal government, I have held leadership roles spanning Federal Budgeting, Regional Development (MIDR), Environment (MMA and IBAMA), Water Resources (ANA), Electric Energy (ANEEL), Labor, and Social Security — and represented the Brazilian Government at the Global Initiative for Fiscal Transparency (GIFT).",
    "about.p2": "My academic background combines Business Administration (UDF) and Agricultural Engineering (UnB), progressing to a Master's and PhD in Administration at the University of Brasília (UnB) and a Postdoctoral Fellowship in Public Administration and Government at Fundação Getulio Vargas (FGV EAESP), complemented by continuous training in Artificial Intelligence, Data Science, and Policy Evaluation.",
    "about.p3": "I believe public budgets, fiscal sustainability, and governance should never remain locked inside specialist circles. Alongside peer-reviewed research and serving as a journal reviewer, I teach in graduate programs (IBMEC, FGV, ENAP, UnB/UAB, and IGCP), mentor students, write books, and contribute op-eds to leading national outlets — always translating complex issues into clear, respectful, and practical insights.",
    "about.quote": "“Public governance goes beyond bureaucratic control: it means aligning strategy, leadership, and accountability to deliver social well-being and institutional trust.”",
    "about.quoteSrc": "Editorial synthesis inspired by the book “Um olhar de Barnabé para com a Governança”",
    "edu.title": "Academic Background",
    "edu.postdoc": "Postdoctoral Fellowship in Public Administration & Government",
    "edu.phd": "PhD in Administration",
    "edu.msc": "Master's Degree in Administration",
    "edu.esp1": "Graduate Specialization in Public Management",
    "edu.esp2": "Graduate Specialization in Planning, Budgeting & Public Management",
    "edu.grad": "Agricultural Engineering (UnB) & Business Administration (UDF)",
    "edu.gradInst": "Dual Bachelor's Degrees — Brasília, Brazil",
    "edu.continuing": "<strong>Continuing education:</strong> Applied Artificial Intelligence (ENAP, 2024), Data Science (R & Python), ISO 37000, Regulatory Impact Analysis, and Financial Management (World Bank).",
    "edu.languages": "<strong>Languages:</strong> Portuguese (native) · English (proficient) · Spanish (intermediate).",
    "work.kicker": "Where I work & what I do",
    "work.title": "Executive leadership, teaching, and institutional dialogue",
    "work.desc": "Extensive federal executive experience combined with graduate teaching, applied policy research, and active participation in the national governance debate.",
    "work.c1Title": "Public Career & Leadership",
    "work.c1Desc": "Strategic experience across federal planning and budgeting, institutional governance, risk-based auditing, and externally funded portfolios.",
    "work.c1L1": "Planning & Budget Analyst (APO) — SOF/MPO (since 1998), including General Coordinator of Institutional Development and Acting Deputy Secretary for Corporate Management.",
    "work.c1L2": "Advisor at the Directorate of Budget & Finance (CCE 1.13) — Ministry of Integration and Regional Development (MIDR, 2023–Present).",
    "work.c1L3": "Previous leadership roles: General Coordinator of Strategic Affairs (IBAMA), Audit Planning Coordinator (ANA), General Coordinator of the Multi-Year Plan & Acting Deputy Secretary (ME), Director of External Resources (MMA — 90+ projects), plus leadership at ANEEL, Labor, and Social Security.",
    "work.c1L4": "Representative of the Brazilian Government at the Global Initiative for Fiscal Transparency (GIFT, USA, 2012–2014) and substitute representative of SOF at ENCCLA.",
    "work.c2Title": "Teaching & Applied Research",
    "work.c2Desc": "Developing public and corporate leaders by pairing methodological rigor with the daily realities of complex organizations.",
    "work.c2L1": "Graduate Professor at IBMEC (2021–Present) and instructor/lecturer at IGCP, ENAP, ESAF, UnB/UAB, and FGV EAESP's Master's program.",
    "work.c2L2": "22 supervised monographs and theses, plus 15 academic examination committees (PhD, MSc, and specialization at UnB, FGV, ENAP, UFV, and UFRN).",
    "work.c2L3": "Peer reviewer for top international and Brazilian journals (Public Management Review, Financial Accountability & Management, RAP, RSP, RCO) and editorial board member (ReGOV and BASE).",
    "work.c2L4": "Applied technical and scientific research in collaboration with scholars from IPEA, UnB, and FGV.",
    "work.c3Title": "Governance & Public Debate",
    "work.c3Desc": "Active engagement in integrity networks, international forums, and accessible commentary in leading Brazilian publications.",
    "work.c3L1": "Volunteer Coordinator of the Governance in Practice Committee at Rede Governança Brasil (RGB) and active contributor at INAC.",
    "work.c3L2": "Author/co-author of reference books: <em>Mentoring na Prática</em> (2023), <em>Código de Boas Práticas em Governança Pública</em> (2021), and <em>Um olhar de Barnabé para com a Governança</em> (2020).",
    "work.c3L3": "Guest columnist in leading national media: Veja, Estadão (9+ columns), JOTA, and Migalhas.",
    "work.c3L4": "International presentations at OGP (London), IDB (USA/Mexico), IRSPM, ASPA, PMRC, GIGAPP, and technical visit to HM Treasury (UK).",
    "exec.skillsTitle": "Core Areas of Expertise",
    "exec.skillsDesc": "Capabilities honed across complex fiscal, regulatory, and multi-stakeholder environments:",
    "tag.1": "Public Budgeting & Finance",
    "tag.2": "Public & Corporate Governance",
    "tag.3": "Multi-Year Strategic Planning",
    "tag.4": "Fiscal Transparency & Accountability",
    "tag.5": "Risk Management & Auditing",
    "tag.6": "International Cooperation",
    "tag.7": "Fiscal Federalism",
    "tag.8": "Stakeholder Engagement",
    "tag.9": "Institutional Development",
    "tag.10": "Integrity & Anti-Corruption",
    "tag.11": "Public Policy Evaluation",
    "tag.12": "AI & Data in Public Management",
    "exec.collabTitle": "How I can collaborate",
    "exec.collabDesc": "Open to constructive conversations with public agencies, private organizations, multilateral institutions, universities, and the press:",
    "exec.c1": "<strong>Executive roles & advisory boards:</strong> strategic support in governance, budgeting, risk oversight, and long-term planning.",
    "exec.c2": "<strong>Technical advisory & applied studies:</strong> fiscal diagnostics, open budgeting, and evidence-based policy design.",
    "exec.c3": "<strong>Executive education & speaking:</strong> courses, workshops, and talks translating public finance and governance clearly.",
    "exec.c4": "<strong>Research & media:</strong> international research collaborations, academic committees, and commentary on fiscal policy.",
    "research.kicker": "What I research",
    "research.title": "Research pillars in plain language",
    "research.desc": "My scholarly work addresses a practical question: how can public resources be managed with greater clarity, participation, and measurable return for society?",
    "research.plainLabel": "In plain terms:",
    "research.r1Title": "Open Budgeting & Social Development",
    "research.r1Desc": "I examine how open budget frameworks — combining fiscal transparency, civic participation, and accountability — connect to human development and reduced inequality.",
    "research.r1Plain": "When citizens can understand and follow where public money goes, decisions align more closely with real priorities such as healthcare, education, and infrastructure.",
    "research.r2Title": "Fiscal Transparency, Democracy & Integrity",
    "research.r2Desc": "I analyze cross-country empirical data to understand how the balance between state power and organized civil society helps curb corruption.",
    "research.r2Plain": "Publishing numbers online helps, but is not enough on its own. Transparency genuinely reduces corruption when paired with active democracy and accountable institutions.",
    "research.r3Title": "Multi-Year Planning & Fiscal Autonomy",
    "research.r3Desc": "I study how multi-year national plans (PPA) integrate with public budgets, as well as the governance and technology factors that strengthen municipal fiscal autonomy.",
    "research.r3Plain": "Helps governments look beyond short-term cycles and enables local governments to rely less on emergency transfers to deliver reliable public services.",
    "research.r4Title": "Human-Centered Public Governance",
    "research.r4Desc": "I explore decision-making and governance models built on three pillars — strategy, control, and leadership — moving beyond rigid formalistic bureaucracy.",
    "research.r4Plain": "Rather than oversight that merely stalls action, effective governance is smart, ethical, and empathetic — keeping citizens at the center of public purpose.",
    "pubs.kicker": "Intellectual output",
    "pubs.title": "Scientific articles, books, and technical publications",
    "pubs.desc": "Verified selection synced with Lattes CV (CNPq) and ORCID — including international and Brazilian peer-reviewed papers, books, chapters, policy papers (IPEA/ENAP/UN), and op-eds.",
    "awards.title": "Academic & Institutional Awards",
    "awards.a1": "<strong>Não Aceito Corrupção Award (INAC, 2022 & 4th ed.):</strong> Winner in the Academia category (<em>Fiscal Transparency & Democracy</em>) and 4th edition honoree (<em>Shackling the Leviathan</em>).",
    "awards.a2": "<strong>Best Scientific Papers (ANPAD & SBAP):</strong> Best Public Administration Paper at <em>EnANPAD</em> (2017); Best Paper on Transparency & Open Government at <em>SBAP</em> (2021); and Best Paper in GT 11 (Federalism) at <em>IX EBAP / FGV</em> (2022).",
    "awards.a3": "<strong>SOF Monograph Awards & Institutional Distinctions:</strong> Honorable mentions at the <em>XI SOF Award</em> (ENAP, 2022) and <em>IV SOF Award</em> (ESAF, 2011); <em>Distinguished Alumni 2016–2020</em> (PPGA-UnB, 2021); and Governance Merit recognition from <em>Rede Governança Brasil (RGB, 2021)</em>.",
    "pubs.fAll": "All",
    "pubs.fSci": "Peer-Reviewed Papers",
    "pubs.fBooks": "Books & Chapters",
    "pubs.fTech": "Policy & Press",
    "pubs.searchLabel": "Search publications",
    "pubs.searchPlaceholder": "Filter by topic, journal, or year...",
    "pubs.moreText": "Looking for the complete bibliography (including 23 conference papers, 18 presentations, 22 supervised works, and 15 examination committees)?",
    "pubs.scholarBtn": "Google Scholar ↗",
    "pubs.empty": "No publications match your current filter.",
    "proj.kicker": "Projects & initiatives",
    "proj.title": "Management, research, and public communication initiatives",
    "proj.desc": "Key workstreams illustrating how empirical research, executive administration, and accessible communication reinforce each other throughout my career.",
    "proj.p1Tag": "Books, Mentoring & Public Culture",
    "proj.p1Title": "Governance in Practice: Books, Municipal Mentoring & Interactive Dashboard",
    "proj.p1Desc": "Editorial and volunteer initiative bringing governance closer to civil servants and citizens — encompassing the trilogy <em>Um olhar de Barnabé para com a Governança</em> (2020), the <em>Code of Good Practices in Public Governance</em> (2021), <em>Mentoring na Prática</em> (2023), and an interactive Power BI good-practices dashboard with Rede Governança Brasil (RGB).",
    "proj.p1M1": "3 published books (2020–2023)",
    "proj.p1M2": "Mentoring for Brazilian municipalities",
    "proj.p1M3": "Governance in Practice Committee (RGB)",
    "proj.p6Tag": "Open Data & Spending Efficiency",
    "proj.p6Title": "Operação Carro-Pipa: Georeferenced Diagnostic & Water Transition Plan",
    "proj.p6Desc": "Open technical study using official data (2016–2026), interactive HTML dashboard, and a structural water transition plan designed to improve water security and optimize public spending in Brazil's Semi-Arid region.",
    "proj.p6M1": "Official data 2016–2026",
    "proj.p6Live": "Open interactive dashboard ↗",
    "proj.p6Link": "View public repository ↗",
    "proj.repoLink": "Repository ↗",
    "proj.p7Tag": "Thematic Hub & Curation",
    "proj.p7Title": "Budget Governance Portal",
    "proj.p7Desc": "Reference hub on fiscal transparency, Brazil's budget cycle, governance indicators, automated daily curation, infographic, and video tutorial.",
    "proj.p7Link": "Open portal ↗",
    "proj.p8Tag": "Social Accountability & Open Data",
    "proj.p8Title": "Citizen Budget Observatory",
    "proj.p8Desc": "Continuous monitoring and accessible visualization of federal public spending, parliamentary amendments, and transfers to support social accountability.",
    "proj.p8Link": "Open observatory ↗",
    "proj.p9Tag": "Music Education & Practice",
    "proj.p9Title": "Drums Portal for Beginners",
    "proj.p9Desc": "Free interactive guide covering drum technique fundamentals, rhythm reading, metronome tools, and progressive exercises for beginners.",
    "proj.p9Link": "Open portal ↗",
    "proj.p10Tag": "Sport & Technical Rules",
    "proj.p10Title": "Pedana Brasil — American Trap",
    "proj.p10Desc": "Technical and community portal dedicated to American Trap shooting in Brazil, featuring rules, score metrics, calendar, and references.",
    "proj.p10Link": "Open portal ↗",
    "meta.title": "Welles Matias de Abreu — Public Governance, Budgeting & Research",
    "meta.description": "Professional and academic profile of Welles Matias de Abreu: Federal Planning and Budget Analyst (APO/SOF), Postdoc (FGV EAESP), PhD (UnB), professor, researcher, and author on public governance, open budgeting, and fiscal transparency.",
    "proj.p2Tag": "International Cooperation & Sustainability",
    "proj.p2Title": "90+ International Cooperation Projects & APREX System (MMA)",
    "proj.p2Desc": "As Director of External Resources for International Environmental Cooperation, supervised over 90 internationally funded projects, structuring the management workflow, the <em>Technical Manual for External Resource Projects</em> (2017), and the <em>APREX</em> software module (2018).",
    "proj.p2M1": "90+ projects supervised",
    "proj.p2M2": "Technical manual & APREX system",
    "proj.p3Tag": "Fiscal Diplomacy & Global Transparency",
    "proj.p3Title": "Brazilian Representation at GIFT & UN Resolution A/RES/67/218",
    "proj.p3Desc": "Served as Representative of the Brazilian Government at the <em>Global Initiative for Fiscal Transparency (GIFT)</em> (2012–2014), contributing to High-Level Principles on Fiscal Transparency, UN Resolution A/RES/67/218, and dialogues at OGP (London), IDB, and HM Treasury.",
    "proj.p3M1": "GIFT · UN · OGP · IDB",
    "proj.p3M2": "International fiscal transparency",
    "proj.p4Tag": "Planning, Auditing & Federalism",
    "proj.p4Title": "Multi-Year Planning (PPA), Water Audits & Federal Manuals",
    "proj.p4Desc": "Direct contribution to SOF's strategic plans (2007–2015), Brazil's Federal Budget Technical Manuals (MTO) and National Expenditure Manual (STN/SOF), General Coordination of the PPA, strategic water-sector audits at ANA, and municipal fiscal autonomy research with IPEA.",
    "proj.p4M1": "SOF · ME · ANA · IPEA",
    "proj.p4M2": "PPA, MTO & risk-based auditing",
    "proj.p5Tag": "Executive Education & Public Debate",
    "proj.p5Title": "Training Public Leaders & National Press Columns",
    "proj.p5Desc": "Graduate teaching and executive training (IBMEC, FGV, ENAP, ESAF, UnB/UAB, and IGCP), 22 supervised academic works, 15 committees, authorship of ENAP's <em>Public Budget Management</em> manual, and regular columns in <em>Veja</em>, <em>Estadão</em>, <em>JOTA</em>, and <em>Migalhas</em>.",
    "proj.p5M1": "IBMEC · FGV · ENAP · UnB",
    "proj.p5M2": "Veja · Estadão · JOTA · Migalhas",
    "contact.kicker": "Contact & dialogue",
    "contact.title": "I would be glad to connect",
    "contact.desc": "I am always open to conversations regarding governance projects, executive or advisory board opportunities, speaking and teaching invitations, academic partnerships, and press inquiries. Feel free to reach out through whichever channel works best for you.",
    "contact.btnLinkedin": "Connect on LinkedIn",
    "contact.btnCopy": "Copy email",
    "contact.emailLabel": "Direct email",
    "contact.copied": "Email copied to clipboard.",
    "footer.rights": "All rights reserved.",
    "footer.note": "Brasília, Brazil · Public professional & academic profile",
    "footer.updatedLabel": "Last updated:",
    "footer.aiNotice": "Public data automatically compiled and updated by AI from Lattes CV (CNPq), ORCID, Google Scholar, GitHub, and press.",
    "footer.lgpdNotice": "LGPD Privacy Notice (Law 13.709/2018): This site uses no cookies, analytics, or local storage; technical access logs may be recorded by GitHub Pages and Google Fonts. Data Controller & Subject Channel (Art. 18): Welles Matias de Abreu (wellesmatias@gmail.com | linkedin.com/in/welles-abreu)."
  }
};

const CATEGORY_LABELS = {
  pt: { scientific: "Artigo Científico", books: "Livro / Capítulo", technical: "Técnico / Imprensa" },
  en: { scientific: "Peer-Reviewed", books: "Book / Chapter", technical: "Policy / Press" }
};

let currentLang = "pt";
let currentFilter = "all";
let currentSearch = "";

function badgeClass(category) {
  if (category === "books") return "pub-badge book";
  if (category === "technical") return "pub-badge press";
  return "pub-badge";
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderPublications() {
  const grid = document.getElementById("pubGrid");
  if (!grid) return;

  const query = currentSearch.trim().toLowerCase();
  const items = PUBLICATIONS.filter((pub) => {
    const matchCat = currentFilter === "all" || pub.category === currentFilter;
    if (!matchCat) return false;
    if (!query) return true;
    const haystack = [
      pub.title,
      pub.venue,
      pub.authors,
      pub.year,
      pub.summary.pt,
      pub.summary.en
    ].join(" ").toLowerCase();
    return haystack.includes(query);
  });

  if (items.length === 0) {
    grid.innerHTML = `<div class="pub-empty">${esc(TRANSLATIONS[currentLang]["pubs.empty"])}</div>`;
    return;
  }

  grid.innerHTML = items.map((pub) => `
    <article class="pub-card">
      <div>
        <div class="pub-meta">
          <span class="${esc(badgeClass(pub.category))}">${esc(CATEGORY_LABELS[currentLang][pub.category])}</span>
          <span class="pub-venue">${esc(pub.venue)} · ${esc(pub.year)}</span>
        </div>
        <h3 class="pub-title">${esc(pub.title)}</h3>
        <p class="pub-authors">${esc(pub.authors)}</p>
        <p class="pub-summary">${esc(pub.summary[currentLang])}</p>
      </div>
      <div class="pub-action">
        <a class="pub-link" href="${esc(pub.link)}" target="_blank" rel="noopener noreferrer">
          <span>${esc(pub.linkLabel[currentLang])}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `).join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

  const metaTitle = TRANSLATIONS[lang]["meta.title"];
  const metaDesc = TRANSLATIONS[lang]["meta.description"];
  if (metaTitle) {
    document.title = metaTitle;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", metaTitle);
  }
  if (metaDesc) {
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", metaDesc);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", metaDesc);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = TRANSLATIONS[lang][key];
    if (!val) return;
    if (el.id === "printCvBtn") {
      const span = el.querySelector("span");
      if (span) span.textContent = val;
      return;
    }
    if (val.includes("<strong>") || val.includes("<em>")) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (TRANSLATIONS[lang][key]) {
      el.setAttribute("placeholder", TRANSLATIONS[lang][key]);
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const updatedEl = document.getElementById("lastUpdatedDate");
  if (updatedEl) {
    updatedEl.setAttribute("datetime", LAST_UPDATED.iso);
    updatedEl.textContent = LAST_UPDATED[lang] || LAST_UPDATED.pt;
  }

  renderPublications();
}

document.addEventListener("DOMContentLoaded", () => {
  // Ano dinâmico e data de atualização
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  const updatedEl = document.getElementById("lastUpdatedDate");
  if (updatedEl) {
    updatedEl.setAttribute("datetime", LAST_UPDATED.iso);
    updatedEl.textContent = LAST_UPDATED[currentLang] || LAST_UPDATED.pt;
  }

  // Render inicial das publicações
  renderPublications();

  // Alternância de idioma
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang && lang !== currentLang) {
        applyLanguage(lang);
      }
    });
  });

  // Filtros de publicações
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter") || "all";
      document.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderPublications();
    });
  });

  // Busca em publicações
  const searchInput = document.getElementById("pubSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value || "";
      renderPublications();
    });
  }

  // Menu mobile
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copiar e-mail
  const copyBtn = document.getElementById("copyEmailBtn");
  const feedback = document.getElementById("copyFeedback");
  if (copyBtn && feedback) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "";
      try {
        await navigator.clipboard.writeText(email);
        feedback.textContent = TRANSLATIONS[currentLang]["contact.copied"];
        setTimeout(() => { feedback.textContent = ""; }, 3500);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Imprimir / Salvar resumo PDF
  const printBtn = document.getElementById("printCvBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // Scroll reveal suave
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Destaque do link ativo na navegação
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((sec) => navObserver.observe(sec));
  }
});
