export const GITHUB_USER = "lguimorais";

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/luis-guilherme-m/", icon: "fab fa-linkedin", hover: "hover:text-[#0a8fd8]" },
  { label: "GitHub", href: "https://github.com/lguimorais", icon: "fab fa-github", hover: "hover:text-portal" },
  { label: "Instagram", href: "https://www.instagram.com/l.guih__/", icon: "fab fa-instagram", hover: "hover:text-[#e1306c]" },
];

// trabalho atual primeiro
export const experience = [
  {
    role: "Estagiário de Desenvolvimento",
    org: "Medsafe Brasil",
    period: "jul. 2026 — hoje",
    current: true,
    points: [
      "Desenvolvo e mantenho aplicações e APIs back-end em Java, corrigindo bugs e implementando melhorias.",
      "Uso Docker nos ambientes de desenvolvimento e Git no versionamento das entregas do time.",
      "Participo da manutenção evolutiva dos sistemas internos, da análise do problema à correção.",
    ],
  },
  {
    role: "Ligante",
    org: "LAESA — Liga Acadêmica de Eng. de Software Aplicada (iCEV)",
    period: "out. 2024 — hoje",
    points: ["Soluções back-end para as atividades da liga, projetos acadêmicos e troca de conhecimento."],
  },
  {
    role: "Estagiário de TI",
    org: "Centro de Ensino Grau Técnico",
    period: "mai. 2025 — mar. 2026",
    points: [
      "Automações em JavaScript (Google Apps Script) para rotinas internas da equipe.",
      "Liderei a equipe de TI do Feirão de Empregabilidade: formulário integrado a planilha e página de links do evento.",
      "Suporte e manutenção de computadores de alunos e colaboradores.",
    ],
  },
  {
    role: "Manutenção de Computadores",
    org: "Autônomo",
    period: "jan. 2022 — dez. 2023",
    points: ["Montagem, diagnóstico e reparo de hardware, instalação de sistemas, redes e suporte técnico."],
  },
];

export const techGroups = [
  {
    title: "Back-end",
    items: [
      ["Java", "devicon-java-plain colored"],
      ["Spring Boot", "devicon-spring-original colored"],
      ["Spring Security", "devicon-spring-original colored"],
      ["Node.js", "devicon-nodejs-plain colored"],
      ["Python", "devicon-python-plain colored"],
      ["C", "devicon-c-plain colored"],
    ],
  },
  {
    title: "Bancos de dados",
    items: [
      ["PostgreSQL", "devicon-postgresql-plain colored"],
      ["MySQL", "devicon-mysql-original colored"],
      ["MongoDB", "devicon-mongodb-plain colored"],
      ["Flyway", "devicon-flyway-plain colored"],
    ],
  },
  {
    title: "DevOps & Testes",
    items: [
      ["Docker", "devicon-docker-plain colored"],
      ["GitHub Actions", "devicon-githubactions-plain colored"],
      ["Postman / Newman", "devicon-postman-plain colored"],
      ["Swagger", "devicon-swagger-plain colored"],
      ["Git", "devicon-git-plain colored"],
      ["Linux", "devicon-linux-plain"],
      ["Arch Linux", "devicon-archlinux-plain colored"],
    ],
  },
  {
    title: "Front-end & Mobile",
    items: [
      ["Angular", "devicon-angular-plain colored"],
      ["TypeScript", "devicon-typescript-plain colored"],
      ["JavaScript", "devicon-javascript-plain colored"],
      ["React", "devicon-react-original colored"],
      ["Tailwind", "devicon-tailwindcss-original colored"],
      ["Flutter / Dart", "devicon-flutter-plain colored"],
      ["HTML & CSS", "devicon-html5-plain colored"],
    ],
  },
];

// descrição, stack e categoria escritas à mão (a API do GitHub não tem isso); featured aparece primeiro
export const projectInfo = {
  TeamFlow: { title: "TeamFlow (em desenvolvimento)", category: "Full-stack", stack: ["Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Angular"], desc: "Gerenciador de tarefas para equipes em construção: base do back-end em Spring Boot com PostgreSQL e Flyway, e front-end em Angular." },
  sound_search: { title: "SoundSearch", category: "Mobile", featured: true, stack: ["Flutter", "Dart"], desc: "App de descoberta musical para a rádio universitária do iCEV: busca músicas, toca prévias de 30s e salva uma playlist de sugestões." },
  "petstore-automation": { title: "Petstore API Automation", category: "Dados & Testes", featured: true, stack: ["Postman", "Newman", "GitHub Actions"], desc: "Testes automatizados de todos os endpoints da Swagger Petstore (Pet, Store, User) rodando em pipeline de CI." },
  "Case-Secretaria-de-Inteligencia-Artificial": { title: "Monitor de Notícias de IA no Piauí", category: "Dados & Testes", featured: true, stack: ["Python", "RSS", "Gráficos"], desc: "Coleta notícias sobre IA no Piauí pelo Google Notícias, classifica o sentimento e mostra os resultados em tabela e gráfico." },
  "APP-DE-LOGIN": { title: "App de Login", category: "Front-end", stack: ["Angular", "TypeScript", "SCSS"], desc: "Tela de login em Angular com formulários reativos e validação, serviço HTTP que guarda o token na sessão e notificações (ngx-toastr)." },
  "Cronograma-Evento-Grau": { title: "Cronograma de Eventos", category: "Dados & Testes", stack: ["Python", "Streamlit", "Pandas"], desc: "Painel em Streamlit que monta o cronograma de palestras, workshops e ações sociais a partir de planilhas." },
  SimuladorDeLixo: { title: "Simulador de Coleta de Lixo", category: "Back-end", featured: true, stack: ["Java", "Estruturas de Dados", "POO"], desc: "Simula a coleta de lixo das zonas de Teresina com caminhões pequenos e grandes, estações de transferência e relatório final, usando lista e fila implementadas do zero." },
  TrabalhoHotel: { title: "Sistema de Hotel", category: "Back-end", stack: ["Java", "POO"], desc: "Gestão de hotel: reservas, upgrades VIP, programa de fidelidade e pagamentos via PIX ou cartão." },
  "PROJETO-FACUL": { title: "Gestão Acadêmica em C", category: "Back-end", stack: ["C"], desc: "Sistema de terminal com cadastro de alunos, professores e disciplinas, notas e emissão de boletim." },
  "Controle-de-Fluxo-Desafio": { title: "Desafio Controle de Fluxo", category: "Back-end", stack: ["Java"], desc: "Desafio da DIO praticando laços, validações e exceções personalizadas." },
  projeto_dio: { title: "Minijogo no Terminal", category: "Back-end", stack: ["Node.js"], desc: "Jogo de terminal feito em JavaScript com Node.js (desafio DIO)." },
};

// categoria de cada repo pela linguagem principal do GitHub
export const categoryByLanguage = {
  Java: "Back-end", Python: "Dados & Testes", C: "Back-end", JavaScript: "Back-end",
  HTML: "Front-end", CSS: "Front-end", TypeScript: "Front-end",
  Dart: "Mobile",
};
export const categories = ["Todos", "Full-stack", "Back-end", "Front-end", "Mobile", "Dados & Testes"];

export const languageColor = {
  Java: "#b07219", Python: "#3572A5", C: "#555555", JavaScript: "#f1e05a",
  HTML: "#e34c26", CSS: "#663399", TypeScript: "#3178c6", Dart: "#00B4AB",
};

// repos que não são projetos (perfil, este site)
export const hiddenRepos = ["lguimorais", "portifolio"];
