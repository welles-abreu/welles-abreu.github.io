/* ==========================================================================
   Welles Matias de Abreu — Interatividade, Filtros de Publicações e Idioma
   ========================================================================== */

const LAST_UPDATED = {
  iso: "2026-11-30",
  pt: "30 de novembro de 2026",
  en: "November 30, 2026"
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
    venue: "Revista do Serviço Público (RSP / ENAP) · v. 75, n. 2",
    title: "Autonomia fiscal dos municípios: o que explica e o que importa?",
    authors: "Welles Matias de Abreu, Constantino Cronemberger Mendes, Thiago Silva e Souza",
    summary: {
      pt: "Investiga como governança, capacidade tecnológica e gestão tributária ampliam a autonomia financeira das prefeituras brasileiras, reduzindo a dependência de transferências.",
      en: "Investigates how governance, technological capacity, and tax administration strengthen the fiscal autonomy of Brazilian municipalities."
    },
    link: "https://scholar.google.com/scholar?q=%22Autonomia+fiscal+dos+munic%C3%ADpios%22+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Ver publicação", en: "View paper" }
  },
  {
    id: "pmr-2022",
    category: "scientific",
    year: "2022",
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
    venue: "Revista de Contabilidade e Organizações (RCO / FEA-USP)",
    title: "Transparência fiscal explica a percepção da corrupção, mas Democracia importa!",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Vencedor do 3º Prêmio Não Aceito Corrupção (Categoria Academia). Mostra, com dados internacionais, que a transparência fiscal só gera efeito pleno contra a corrupção em ambientes democráticos.",
      en: "Winner of the 3rd Não Aceito Corrupção Award (Academia). Uses cross-country panel data to show that fiscal transparency curbs corruption effectively when paired with democracy."
    },
    link: "https://doi.org/10.11606/issn.1982-6486.rco.2021.182094",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "rap-2018",
    category: "scientific",
    year: "2018",
    venue: "Revista de Administração Pública (RAP / FGV) · v. 52, n. 4",
    title: "Medindo o nível da influência colaborativa dos stakeholders e das ações de orçamento aberto",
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
    venue: "The Routledge Handbook of International Local Government · pp. 325–343",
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
    id: "barnabé-2020",
    category: "books",
    year: "2020",
    venue: "Livro · Trilogia de Crônicas",
    title: "Um olhar de barnabé para com a Governança",
    authors: "Welles Matias de Abreu",
    summary: {
      pt: "Crônicas acessíveis e reflexivas sobre mais de duas décadas de transformações no serviço público brasileiro, aproximando estratégia, controle e liderança do cotidiano do cidadão.",
      en: "Accessible trilogy of chronicles reflecting on over two decades of evolution in Brazilian public administration, translating governance into everyday civic value."
    },
    link: "https://scholar.google.com/scholar?q=%22Um+olhar+de+barnab%C3%A9+para+com+a+Governan%C3%A7a%22",
    linkLabel: { pt: "Saiba mais", en: "Learn more" }
  },
  {
    id: "enap-book-2014",
    category: "books",
    year: "2014",
    venue: "Escola Nacional de Administração Pública (ENAP)",
    title: "Gestão do orçamento público",
    authors: "Welles Matias de Abreu, Daniela Rode Guimarães",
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
    venue: "Revista de Administração Pública (RAP / FGV) · v. 47, n. 2",
    title: "O orçamento público brasileiro e a perspectiva emancipatória: existem evidências empíricas que sustentam esta aproximação?",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Examina o processo orçamentário brasileiro sob a ótica do planejamento emancipatório e desenvolvimentista, discutindo limites e possibilidades para uma gestão orientada ao desenvolvimento.",
      en: "Analyzes Brazil's budgetary process through emancipatory planning and developmentalist lenses, examining empirical evidence and strategic potential."
    },
    link: "https://doi.org/10.1590/S0034-76122013000200011",
    linkLabel: { pt: "Acessar DOI", en: "Open DOI" }
  },
  {
    id: "tese-unb-2017",
    category: "scientific",
    year: "2017",
    venue: "Tese de Doutorado · Universidade de Brasília (UnB)",
    title: "Unlocking the government door to society: how does open budgeting relate to social development?",
    authors: "Welles Matias de Abreu",
    summary: {
      pt: "Pesquisa de doutorado que estabelece bases conceituais e empíricas sobre como a abertura do orçamento governamental se conecta ao progresso social.",
      en: "Doctoral dissertation establishing conceptual and empirical evidence on how opening government budgets to society relates to social development."
    },
    link: "https://scholar.google.com/scholar?q=%22Unlocking+the+government+door+to+society%22+%22Welles%22",
    linkLabel: { pt: "Ver tese", en: "View thesis" }
  },
  {
    id: "veja-2026",
    category: "technical",
    year: "2026",
    venue: "Revista Veja (parceria INAC) · Artigo de Opinião",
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
    id: "ipea-ppa",
    category: "technical",
    year: "Estudo IPEA",
    venue: "Texto para Discussão · IPEA",
    title: "Teoria e prática sobre planejamento e orçamento plurianuais: mecanismos complementares ou substitutos?",
    authors: "Welles Matias de Abreu, Constantino Cronemberger Mendes, Thiago Silva e Souza",
    summary: {
      pt: "Avalia tecnicamente a relação entre o Plano Plurianual (PPA) e propostas de orçamento plurianual, detalhando riscos institucionais e caminhos de integração.",
      en: "Technical IPEA discussion paper assessing the relationship between Brazil's Multi-Year Plan (PPA) and multi-year budgeting proposals."
    },
    link: "https://scholar.google.com/scholar?q=%22planejamento+e+or%C3%A7amento+plurianuais%22+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Ver estudo", en: "View study" }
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
    id: "migalhas-gov",
    category: "technical",
    year: "Migalhas",
    venue: "Portal Migalhas · Governança",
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
    id: "estadao-2022",
    category: "technical",
    year: "2022",
    venue: "O Estado de S. Paulo (Estadão) · Opinião",
    title: "Na busca pelo equilíbrio entre os Poderes do Estado e da sociedade para o combate à corrupção!",
    authors: "Welles Matias de Abreu, Ricardo Corrêa Gomes",
    summary: {
      pt: "Traduz para o grande público os achados da pesquisa premiada pelo INAC sobre como fortalecer instituições e participação cidadã para conter práticas patrimonialistas.",
      en: "Translates findings from the INAC award-winning research for general readers on strengthening institutions and civic balance against corruption."
    },
    link: "https://www.google.com/search?q=%22equil%C3%ADbrio+entre+os+Poderes+do+Estado+e+da+sociedade%22+%22Welles+Matias+de+Abreu%22",
    linkLabel: { pt: "Ler artigo", en: "Read article" }
  },
  {
    id: "enap-2012",
    category: "technical",
    year: "2012",
    venue: "ENAP · Pesquisa em Gestão Pública",
    title: "Modelos de tomada de decisão no processo orçamentário brasileiro: uma agenda de pesquisas",
    authors: "Welles Matias de Abreu, Vinicius M. Neiva, N. Lima",
    summary: {
      pt: "Mapeia como decisões orçamentárias são formadas no Brasil e propõe uma agenda de investigação voltada à modernização do processo decisório estatal.",
      en: "Maps decision-making dynamics in Brazil's federal budget process and proposes a research agenda for institutional modernization."
    },
    link: "https://scholar.google.com/scholar?q=%22Modelos+de+tomada+de+decis%C3%A3o+no+processo+or%C3%A7ament%C3%A1rio%22+%22Welles%22",
    linkLabel: { pt: "Consultar", en: "Consult" }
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
    "stats.career": "No serviço público federal como Analista de Planejamento e Orçamento (desde 1998)",
    "stats.acadVal": "Pós-Doc & PhD",
    "stats.acad": "Pós-Doutorado na FGV EAESP e Doutorado e Mestrado em Administração pela UnB",
    "stats.projects": "Supervisionados em cooperação internacional, recursos externos e modernização institucional",
    "stats.awardsVal": "Premiado",
    "stats.awards": "Prêmio Não Aceito Corrupção (INAC, 3ª e 4ª ed.) e reconhecimentos SOF/ENAP",
    "about.kicker": "Quem sou",
    "about.title": "Entre a prática do orçamento público, a ciência e o diálogo com a sociedade",
    "about.desc": "Uma trajetória construída com rigor técnico, escuta institucional e compromisso com políticas públicas que façam sentido na vida real das pessoas.",
    "about.p1": "Sou servidor público federal de carreira desde 1998, atuando como Analista de Planejamento e Orçamento (APO) vinculado à Secretaria de Orçamento Federal (SOF), no Ministério do Planejamento e Orçamento. Ao longo dessas décadas na Esplanada dos Ministérios, vivenciei de perto os desafios concretos de planejar, alocar recursos, gerir riscos e construir pontes entre diferentes áreas do Estado.",
    "about.p2": "Minha formação combina duas raízes complementares — Administração e Engenharia Agronômica — que evoluíram para o Mestrado e o Doutorado em Administração pela Universidade de Brasília (UnB) e o Pós-Doutorado em Administração Pública e Governo pela Fundação Getulio Vargas (FGV EAESP). Essa jornada me permitiu unir experiência executiva a evidências científicas rigorosas.",
    "about.p3": "Acredito que temas como orçamento público, contas fiscais e governança não precisam ficar restritos a especialistas. Por isso, além da atuação técnica e da pesquisa em periódicos nacionais e internacionais, dedico-me à docência em pós-graduação (IBMEC e ENAP), à autoria de livros e a artigos na imprensa especializada — sempre buscando traduzir assuntos complexos em linguagem clara, respeitosa e útil para gestores, pesquisadores e cidadãos.",
    "about.quote": "“Governança pública vai além do controle burocrático: trata-se de alinhar estratégia, liderança e responsabilidade para gerar bem-estar social e confiança nas instituições.”",
    "about.quoteSrc": "Síntese editorial inspirada na obra “Um olhar de barnabé para com a Governança”",
    "edu.title": "Formação Acadêmica",
    "edu.postdoc": "Pós-Doutorado em Administração Pública e Governo",
    "edu.phd": "Doutorado em Administração",
    "edu.msc": "Mestrado em Administração",
    "edu.esp1": "Especialização em Gestão Pública",
    "edu.esp2": "Especialização em Planejamento, Orçamento e Gestão Pública",
    "edu.grad": "Engenharia Agronômica (UnB) & Administração (UDF)",
    "edu.gradInst": "Dupla graduação — Brasília, DF",
    "work.kicker": "Onde atuo e com o que trabalho",
    "work.title": "Atuação executiva, docência e articulação institucional",
    "work.desc": "Experiência sólida na alta administração federal combinada com ensino de pós-graduação, pesquisa aplicada e contribuição ativa ao debate público nacional.",
    "work.c1Title": "Carreira Pública e Liderança",
    "work.c1Desc": "Atuação estratégica no ciclo de planejamento e orçamento federal, governança institucional, auditoria baseada em riscos e gestão de recursos externos.",
    "work.c1L1": "Analista de Planejamento e Orçamento (APO) — Secretaria de Orçamento Federal (SOF/MPO), desde 1998.",
    "work.c1L2": "Subsecretário de Planejamento Governamental (Substituto) — Ministério da Economia.",
    "work.c1L3": "Assessor na Diretoria de Orçamento e Finanças (Secretaria-Executiva) — Ministério da Integração e do Desenvolvimento Regional (MIDR).",
    "work.c1L4": "Gestão e supervisão de mais de 80 projetos de cooperação internacional na área ambiental.",
    "work.c2Title": "Docência e Pesquisa Aplicada",
    "work.c2Desc": "Formação de lideranças públicas e executivos, unindo rigor metodológico à realidade cotidiana das organizações.",
    "work.c2L1": "Professor de Pós-Graduação no IBMEC (Orçamento, Governança e Gestão Pública).",
    "work.c2L2": "Professor e autor de material didático na Escola Nacional de Administração Pública (ENAP).",
    "work.c2L3": "Atuação como professor auxiliar e pesquisador vinculado à FGV EAESP.",
    "work.c2L4": "Estudos técnicos e científicos em parceria com pesquisadores do IPEA e da UnB.",
    "work.c3Title": "Governança e Debate Público",
    "work.c3Desc": "Participação ativa em redes qualificadas de integridade e divulgação de análises acessíveis nos principais veículos nacionais.",
    "work.c3L1": "Diálogo institucional com a Rede Governança Brasil (RGB) e o Instituto Não Aceito Corrupção (INAC).",
    "work.c3L2": "Articulista convidado em veículos de referência: Veja, O Estado de S. Paulo, JOTA e Migalhas.",
    "work.c3L3": "Autor da trilogia “Um olhar de barnabé para com a Governança” (2020).",
    "work.c3L4": "Palestras e seminários sobre modernização estatal, finanças públicas e integridade.",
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
    "pubs.desc": "Seleção de artigos publicados em periódicos científicos nacionais e internacionais, livros, estudos técnicos (IPEA/ENAP) e artigos de opinião. Cada trabalho traz um resumo direto do seu achado principal.",
    "awards.title": "Reconhecimentos e Prêmios Acadêmicos",
    "awards.a1": "<strong>Prêmio Não Aceito Corrupção (INAC — 3ª edição, 2022):</strong> Vencedor na categoria Academia com o estudo <em>“Transparência Fiscal Explica a Percepção da Corrupção, mas Democracia Importa!”</em> (FGV EAESP).",
    "awards.a2": "<strong>Prêmio Não Aceito Corrupção (INAC — 4ª edição):</strong> Premiado (Categoria Prata) com o trabalho <em>“Algemando o Leviatã: O equilíbrio entre os poderes do Estado e da sociedade contra a corrupção”</em>.",
    "awards.a3": "<strong>Prêmio SOF de Monografias / ENAP:</strong> Menções honrosas e estudos de referência sobre orçamento público e planejamento governamental.",
    "pubs.fAll": "Todas",
    "pubs.fSci": "Artigos Científicos",
    "pubs.fBooks": "Livros & Capítulos",
    "pubs.fTech": "Técnicas & Imprensa",
    "pubs.searchLabel": "Buscar publicações",
    "pubs.searchPlaceholder": "Filtrar por tema, revista ou ano...",
    "pubs.moreText": "Deseja consultar a produção bibliográfica completa, orientações, bancas e palestras?",
    "pubs.scholarBtn": "Google Acadêmico ↗",
    "pubs.empty": "Nenhuma publicação encontrada para o filtro informado.",
    "proj.kicker": "Projetos e iniciativas",
    "proj.title": "Iniciativas de gestão, pesquisa e divulgação pública",
    "proj.desc": "Frentes de trabalho que ilustram como teoria, prática administrativa e comunicação clara se conectam ao longo da minha carreira.",
    "proj.p1Tag": "Livro & Divulgação Cultural",
    "proj.p1Title": "Trilogia “Um olhar de barnabé para com a Governança”",
    "proj.p1Desc": "Obra em formato de crônicas que revisita, com leveza, senso crítico e orgulho pelo serviço público, a evolução da administração e da governança no Brasil desde 1998. O projeto nasceu para tirar a governança do jargão distante e mostrar, sob a ótica de quem vive o cotidiano da máquina pública, como estratégia, controle e liderança podem servir melhor ao cidadão.",
    "proj.p1M1": "Publicado em 2020",
    "proj.p1M2": "Linguagem acessível para servidores e sociedade",
    "proj.p1M3": "Destaque em entrevistas na Rede Governança Brasil (RGB)",
    "proj.p6Tag": "Dados Abertos & Eficiência do Gasto",
    "proj.p6Title": "Operação Carro-Pipa: Diagnóstico Georreferenciado e Transição Hídrica",
    "proj.p6Desc": "Estudo técnico aberto com dados oficiais (2016–2026), painel interativo e proposta de transição hídrica estruturante voltada a ampliar a segurança hídrica e otimizar o uso de recursos públicos no Semiárido.",
    "proj.p6M1": "Dados oficiais 2016–2026",
    "proj.p6Link": "Ver repositório público ↗",
    "proj.p2Tag": "Gestão Internacional & Sustentabilidade",
    "proj.p2Title": "Portfólio de Cooperação Internacional e Recursos Externos",
    "proj.p2Desc": "Experiência na gestão e supervisão de mais de 80 projetos na área ambiental financiados por cooperação internacional, integrando governança de recursos externos, prestação de contas, auditoria baseada em riscos e entregas institucionais.",
    "proj.p2M1": "80+ projetos supervisionados",
    "proj.p2M2": "Governança e gestão de riscos",
    "proj.p3Tag": "Pesquisa Aplicada & Políticas Públicas",
    "proj.p3Title": "Planejamento Plurianual e Autonomia Fiscal Subnacional",
    "proj.p3Desc": "Agenda de estudos em colaboração com pesquisadores do IPEA e da ENAP avaliando a integração entre o Plano Plurianual (PPA) e o orçamento plurianual, bem como os determinantes da autonomia arrecadatória e da gestão tecnológica nos municípios brasileiros.",
    "proj.p3M1": "Parceria IPEA / ENAP",
    "proj.p3M2": "Federalismo fiscal e PPA",
    "proj.p4Tag": "Educação Executiva",
    "proj.p4Title": "Formação de Gestores Públicos em Orçamento e Governança",
    "proj.p4Desc": "Desenvolvimento de cursos de pós-graduação e obras didáticas — como o livro-referência <em>Gestão do Orçamento Público</em> (ENAP) — utilizados na capacitação contínua de servidores e lideranças públicas em instituições como IBMEC, ENAP e FGV.",
    "proj.p4M1": "IBMEC · ENAP · FGV",
    "proj.p4M2": "Capacitação de lideranças",
    "proj.p5Tag": "Comunicação & Cidadania",
    "proj.p5Title": "Debate Público sobre Governança, Juros e Integridade",
    "proj.p5Desc": "Série contínua de ensaios e colunas publicados em veículos nacionais de grande circulação (Veja, Estadão, JOTA e Migalhas) e em parceria com o INAC, traduzindo debates fiscais e institucionais para o público amplo com equilíbrio e base empírica.",
    "proj.p5M1": "Veja · Estadão · JOTA · Migalhas",
    "proj.p5M2": "Divulgação científica",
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
    "footer.aiNotice": "Dados públicos compilados e atualizados automaticamente por IA a partir de fontes abertas (Lattes, ORCID, Google Acadêmico, GitHub e imprensa)."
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
    "stats.career": "In Brazil's federal civil service as Planning & Budget Analyst (since 1998)",
    "stats.acadVal": "Postdoc & PhD",
    "stats.acad": "Postdoctoral fellowship at FGV EAESP; PhD & MSc in Administration at UnB",
    "stats.projects": "Supervised across international cooperation, external funding, and institutional modernization",
    "stats.awardsVal": "Awarded",
    "stats.awards": "INAC Anti-Corruption Award (3rd & 4th ed.) and SOF/ENAP recognitions",
    "about.kicker": "Who I am",
    "about.title": "Bridging public budgeting practice, research evidence, and public dialogue",
    "about.desc": "A career built on technical rigor, institutional listening, and commitment to public policies that make a concrete difference in people's lives.",
    "about.p1": "I have served as a career federal Planning and Budget Analyst (APO) at Brazil's Federal Budget Secretariat (SOF), Ministry of Planning and Budget, since 1998. Across nearly three decades in the federal government, I have worked hands-on with strategic planning, resource allocation, risk governance, and cross-ministerial coordination.",
    "about.p2": "My academic background brings together Administration and Agricultural Engineering, progressing to a Master's and PhD in Administration at the University of Brasília (UnB) and a Postdoctoral Fellowship in Public Administration and Government at Fundação Getulio Vargas (FGV EAESP). This journey enables me to connect executive practice with peer-reviewed empirical evidence.",
    "about.p3": "I believe topics like public budgets, fiscal sustainability, and governance should never remain locked inside specialist circles. Alongside my executive and scholarly work, I teach in graduate programs (IBMEC and ENAP), write books, and contribute op-eds to major Brazilian outlets — always translating complex issues into clear, respectful, and useful insights for leaders, scholars, and citizens.",
    "about.quote": "“Public governance goes beyond bureaucratic control: it means aligning strategy, leadership, and accountability to deliver social well-being and institutional trust.”",
    "about.quoteSrc": "Editorial synthesis inspired by the book “Um olhar de barnabé para com a Governança”",
    "edu.title": "Academic Background",
    "edu.postdoc": "Postdoctoral Fellowship in Public Administration & Government",
    "edu.phd": "PhD in Administration",
    "edu.msc": "Master's Degree in Administration",
    "edu.esp1": "Graduate Specialization in Public Management",
    "edu.esp2": "Graduate Specialization in Planning, Budgeting & Public Management",
    "edu.grad": "Agricultural Engineering (UnB) & Business Administration (UDF)",
    "edu.gradInst": "Dual Bachelor's Degrees — Brasília, Brazil",
    "work.kicker": "Where I work & what I do",
    "work.title": "Executive leadership, teaching, and institutional dialogue",
    "work.desc": "Extensive federal executive experience combined with graduate teaching, applied policy research, and active participation in the national governance debate.",
    "work.c1Title": "Public Career & Leadership",
    "work.c1Desc": "Strategic experience across federal planning and budgeting, institutional governance, risk-based auditing, and externally funded portfolios.",
    "work.c1L1": "Planning & Budget Analyst (APO) — Federal Budget Secretariat (SOF/MPO), since 1998.",
    "work.c1L2": "Acting Deputy Secretary for Government Planning — Ministry of Economy.",
    "work.c1L3": "Advisor at the Directorate of Budget & Finance (Executive Secretariat) — Ministry of Integration and Regional Development (MIDR).",
    "work.c1L4": "Management and supervision of over 80 international cooperation projects in the environmental field.",
    "work.c2Title": "Teaching & Applied Research",
    "work.c2Desc": "Developing public and corporate leaders by pairing methodological rigor with the daily realities of complex organizations.",
    "work.c2L1": "Graduate Professor at IBMEC (Public Budgeting, Governance, and Public Management).",
    "work.c2L2": "Instructor and textbook author at the National School of Public Administration (ENAP).",
    "work.c2L3": "Assistant professor and research collaborator affiliated with FGV EAESP.",
    "work.c2L4": "Applied fiscal and planning studies co-authored with researchers from IPEA and UnB.",
    "work.c3Title": "Governance & Public Debate",
    "work.c3Desc": "Active engagement in integrity networks and accessible commentary in leading Brazilian publications.",
    "work.c3L1": "Institutional dialogue with Rede Governança Brasil (RGB) and Instituto Não Aceito Corrupção (INAC).",
    "work.c3L2": "Guest columnist in leading national media: Veja, Estadão, JOTA, and Migalhas.",
    "work.c3L3": "Author of the trilogy “Um olhar de barnabé para com a Governança” (2020).",
    "work.c3L4": "Keynote speaker on state modernization, fiscal governance, and integrity.",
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
    "pubs.desc": "Selected peer-reviewed articles in international and Brazilian journals, books, policy papers (IPEA/ENAP), and op-eds — each with a concise takeaway.",
    "awards.title": "Academic Awards & Recognition",
    "awards.a1": "<strong>Não Aceito Corrupção Award (INAC — 3rd ed., 2022):</strong> Winner in the Academia category for <em>“Fiscal transparency explains the perception of corruption, but Democracy matters!”</em> (FGV EAESP).",
    "awards.a2": "<strong>Não Aceito Corrupção Award (INAC — 4th ed.):</strong> Silver recipient for <em>“Shackling the Leviathan: balancing state and society powers against corruption”</em>.",
    "awards.a3": "<strong>SOF Monograph Award / ENAP:</strong> Honorable mentions and reference studies on public budgeting and government planning.",
    "pubs.fAll": "All",
    "pubs.fSci": "Peer-Reviewed Papers",
    "pubs.fBooks": "Books & Chapters",
    "pubs.fTech": "Policy & Press",
    "pubs.searchLabel": "Search publications",
    "pubs.searchPlaceholder": "Filter by topic, journal, or year...",
    "pubs.moreText": "Looking for the full bibliography, academic committees, and speaking history?",
    "pubs.scholarBtn": "Google Scholar ↗",
    "pubs.empty": "No publications match your current filter.",
    "proj.kicker": "Projects & initiatives",
    "proj.title": "Management, research, and public communication initiatives",
    "proj.desc": "Key workstreams illustrating how empirical research, executive administration, and accessible communication reinforce each other throughout my career.",
    "proj.p1Tag": "Book & Public Culture",
    "proj.p1Title": "Trilogy “Um olhar de barnabé para com a Governança”",
    "proj.p1Desc": "A trilogy of chronicles revisiting the evolution of Brazilian public administration and governance since 1998 with clarity, critical reflection, and pride in public service. Written to bring governance out of distant jargon and show how strategy, control, and leadership serve citizens.",
    "proj.p1M1": "Published in 2020",
    "proj.p1M2": "Accessible reading for civil servants and citizens",
    "proj.p1M3": "Featured in interviews with Rede Governança Brasil (RGB)",
    "proj.p6Tag": "Open Data & Spending Efficiency",
    "proj.p6Title": "Operação Carro-Pipa: Georeferenced Diagnostic & Water Transition Plan",
    "proj.p6Desc": "Open technical study using official data (2016–2026), interactive HTML dashboard, and a structural water transition plan designed to improve water security and optimize public spending in Brazil's Semi-Arid region.",
    "proj.p6M1": "Official data 2016–2026",
    "proj.p6Link": "View public repository ↗",
    "proj.p2Tag": "International Cooperation & Sustainability",
    "proj.p2Title": "International Cooperation & External Funding Portfolio",
    "proj.p2Desc": "Management and supervision of over 80 environmental projects funded through international cooperation, integrating external resource governance, accountability, risk-based auditing, and institutional delivery.",
    "proj.p2M1": "80+ projects supervised",
    "proj.p2M2": "Governance & risk oversight",
    "proj.p3Tag": "Applied Research & Public Policy",
    "proj.p3Title": "Multi-Year Planning & Subnational Fiscal Autonomy",
    "proj.p3Desc": "Collaborative research agenda with IPEA and ENAP examining the interplay between Brazil's Multi-Year Plan (PPA) and multi-year budgeting, alongside the drivers of municipal revenue autonomy and digital capacity.",
    "proj.p3M1": "IPEA / ENAP collaboration",
    "proj.p3M2": "Fiscal federalism & PPA",
    "proj.p4Tag": "Executive Education",
    "proj.p4Title": "Training Public Leaders in Budgeting & Governance",
    "proj.p4Desc": "Design of graduate courses and instructional textbooks — including the reference manual <em>Gestão do Orçamento Público</em> (ENAP) — supporting continuous executive development across IBMEC, ENAP, and FGV.",
    "proj.p4M1": "IBMEC · ENAP · FGV",
    "proj.p4M2": "Leadership capacity building",
    "proj.p5Tag": "Public Communication",
    "proj.p5Title": "Public Debate on Governance, Fiscal Policy & Integrity",
    "proj.p5Desc": "Ongoing series of essays and columns in major Brazilian outlets (Veja, Estadão, JOTA, and Migalhas) and in partnership with INAC, translating fiscal and institutional debates for wider audiences with empirical balance.",
    "proj.p5M1": "Veja · Estadão · JOTA · Migalhas",
    "proj.p5M2": "Public scholarship",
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
    "footer.aiNotice": "Public data automatically compiled and updated by AI from open sources (Lattes, ORCID, Google Scholar, GitHub, and press)."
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
    grid.innerHTML = `<div class="pub-empty">${TRANSLATIONS[currentLang]["pubs.empty"]}</div>`;
    return;
  }

  grid.innerHTML = items.map((pub) => `
    <article class="pub-card">
      <div>
        <div class="pub-meta">
          <span class="${badgeClass(pub.category)}">${CATEGORY_LABELS[currentLang][pub.category]}</span>
          <span class="pub-venue">${pub.venue} · ${pub.year}</span>
        </div>
        <h3 class="pub-title">${pub.title}</h3>
        <p class="pub-authors">${pub.authors}</p>
        <p class="pub-summary">${pub.summary[currentLang]}</p>
      </div>
      <div class="pub-action">
        <a class="pub-link" href="${pub.link}" target="_blank" rel="noopener noreferrer">
          <span>${pub.linkLabel[currentLang]}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `).join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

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
