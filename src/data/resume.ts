export interface ExperienceRole {
  period: string;
  duration?: string;
  role: string;
  company: string;
  location: string;
  impact: string;
  details: string[];
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const PROFILE = {
  name: "Lucas Silva",
  initials: "LS",
  role: "Data Engineer & Analytics Engineer",
  shortRole: "Data & Analytics Engineer",
  currentPosition: "Desenvolvedor Pleno",
  currentCompany: "Kev Seguros",
  location: "Diadema, SP • Brasil",
  shortLocation: "Diadema, SP",
  fullLocation: "Diadema, São Paulo, Brasil",
  email: "silva.pereira.92@gmail.com",
  linkedin: "https://www.linkedin.com/in/lucasilvap",
  github: "https://github.com/lucasilvap",
  headline:
    "Data Engineer & Analytics Engineer | Python • SQL • dbt Core • Apache Airflow • PostgreSQL • SQL Server • MongoDB • Docker • Power BI | ETL/ELT & Arquitetura de Dados",
  heroSummary:
    "Profissional de Dados com atuação em todo o ciclo da informação: desenvolvimento e automações em Python, pipelines ETL/ELT com dbt Core, Apache Airflow, Airbyte e Docker, integração entre MongoDB, PostgreSQL e SQL Server e dashboards estratégicos em Power BI.",
  aboutSummary:
    "Atuo em Desenvolvimento Python, Data Analytics e Engenharia de Dados desenvolvendo soluções que automatizam processos, estruturam informações e apoiam decisões de negócio para áreas comerciais, operacionais e financeiras — com foco em eficiência operacional e qualidade da informação.",
  rotatingTitles: [
    "Data Engineer",
    "Analytics Engineer",
    "Python Developer",
    "Arquitetura de Dados",
  ],
};

export const CORE_COMPETENCIES: string[] = ["Apache Airflow", "Engenharia de Dados", "Docker"];

export const EXPERIENCES: ExperienceRole[] = [
  {
    period: "Nov 2026 — Presente",
    role: "Desenvolvedor Pleno",
    company: "Kev Seguros",
    location: "São Paulo, SP",
    impact:
      "Continuidade das operações de engenharia de dados após reestruturação societária da keV System Technology para Kev Seguros, assumindo escopo técnico em nível pleno.",
    details: [
      "Arquitetura & Orquestração de Pipelines (ETL/ELT): Liderança técnica no desenvolvimento e evolução de pipelines de dados ponta a ponta (MongoDB, PostgreSQL e SQL Server) utilizando Python, dbt Core, Apache Airflow, Airbyte e Docker, com validação automatizada de contratos de dados via Pandera e suporte a cargas incrementais e dinâmicas.",
      "Engenharia de Produtos Internos: Arquitetura e manutenção de ferramentas internas multi-thread em Python (PySide6, SQLAlchemy, PyODBC) para extração autônoma e governada de relatórios financeiros e operacionais multi-banco, reduzindo gargalos de demandas ad-hoc.",
      "Inteligência Financeira & Estratégica: Modelagem dimensional e estruturação de indicadores críticos em Power BI (monitoramento e projeção de PDD tarifária e líquida) e automação de rotinas financeiras de comissões e carteiras ativas.",
    ],
    stack: [
      "Python",
      "dbt Core",
      "Apache Airflow",
      "Airbyte",
      "Pandera",
      "Docker",
      "PostgreSQL",
      "SQL Server",
      "MongoDB",
      "Power BI",
      "PySide6",
      "SQLAlchemy",
    ],
  },
  {
    period: "Ago 2024 — Nov 2026",
    duration: "2 anos 4 meses",
    role: "Desenvolvedor Python Jr II",
    company: "keV System Technology",
    location: "São Paulo, SP",
    impact:
      "Desenvolvimento em Python, construção de pipelines ETL entre bancos não relacionais e relacionais, automações financeiras/operacionais e dashboards de PDD.",
    details: [
      "Desenvolvimento de pipelines de dados: Extração do MongoDB, transformações com regras de negócio em dbt e carga em PostgreSQL e SQL Server para disponibilização às aplicações e áreas de negócio, contribuindo para padronização e qualidade dos dados.",
      "Dashboard financeiro para análise de PDD: Acompanhamento da Provisão para Devedores Duvidosos (início do mês, data atual e projeção de fechamento) com indicadores de PDD tarifária e PDD líquida em Power BI.",
      "Automação da carteira de clientes: Solução em Python para consolidação de valores adimplentes e inadimplentes e envio semanal personalizado por e-mail a corretores e gestores.",
      "Automação das comissões das assessorias: Rotina mensal em Python para consolidação conforme regras de negócio e envio automatizado de demonstrativos às assessorias das seguradoras.",
    ],
    stack: ["Python", "SQL", "dbt Core", "MongoDB", "PostgreSQL", "SQL Server", "Power BI"],
  },
  {
    period: "Jul 2018 — Mai 2019",
    duration: "11 meses",
    role: "Operador de Cobrança I",
    company: "Atento",
    location: "São Bernardo do Campo, SP",
    impact:
      "Atuação em negociação financeira com clientes inadimplentes, processos de cobrança e atualização cadastral.",
    details: [
      "Realizar negociações com clientes inadimplentes.",
      "Atualização cadastral de clientes e registros operacionais.",
      "Execução de rotinas de cobrança e acompanhamento de acordos.",
    ],
    stack: ["Negociação", "Cobrança", "Gestão Cadastral"],
  },
  {
    period: "Mar 2013 — Set 2013",
    duration: "7 meses",
    role: "Estagiário de Projetos",
    company: "Hidracomp Componentes Hidráulicos Ltda.",
    location: "São Paulo, SP",
    impact:
      "Apoio na elaboração e implantação de projetos industriais, indicadores de produção, controle de qualidade e desenvolvimento 2D/3D de unidades hidráulicas.",
    details: [
      "Auxílio na elaboração e implantação de projetos industriais, fiscalizando prazos e elaborando relatórios e indicadores para planejamento de metas de produção.",
      "Monitoramento de disponibilidade, confiabilidade e eficiência de máquinas e controle de perdas de processos.",
      "Controle de qualidade, documentação técnica e avaliação de melhorias nos processos de manutenção e produção.",
      "Conferência de medidas e peças de novos projetos e criação de unidades hidráulicas (desenho 2D/3D, diagrama hidráulico, dimensionamento e Data Book).",
    ],
    stack: [
      "Projetos Industriais",
      "Indicadores de Produção",
      "CAD 2D/3D",
      "Controle de Qualidade",
      "Data Book",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Fatec Ipiranga Pastor Eneas Tognini",
    degree: "Curso Superior de Tecnologia (CST)",
    field: "Big Data para Negócios",
    period: "Ago 2022 — Jul 2025",
  },
  {
    institution: "Anhanguera Educacional",
    degree: "Bacharelado",
    field: "Engenharia de Produção",
    period: "2011 — 2016",
  },
];

export const CERTIFICATIONS: string[] = [
  "Generative AI Explorer",
  "Preparing for Your Professional Data Engineer",
  "ML API Skills",
  "Global AI Bootcamp 2024 - Brazil - Sao Paulo - Attendee",
];

export const LANGUAGES: LanguageItem[] = [
  { name: "Português", level: "Nativo ou Bilíngue" },
  { name: "Inglês", level: "Básico (Elementary)" },
];
