"use client";

import { TechIcon, TechName } from "../ui/tech-icon";

interface TechItem {
  name: string;
  context: string;
  iconName: TechName;
  badge?: string;
}

interface TechLayer {
  layer: string;
  description: string;
  technologies: TechItem[];
}

const ARSENAL_DATA: TechLayer[] = [
  {
    layer: "01. Engenharia de Dados & Transformação",
    description: "Pipelines ETL/ELT, modelagem dimensional e contratos de dados",
    technologies: [
      {
        name: "dbt Core",
        context: "Transformações SQL e cargas incrementais",
        iconName: "dbt",
        badge: "Core",
      },
      {
        name: "Apache Airflow",
        context: "Orquestração e agendamento de pipelines",
        iconName: "airflow",
        badge: "Core",
      },
      {
        name: "Airbyte",
        context: "Ingestão e sincronização de fontes",
        iconName: "airbyte",
      },
      {
        name: "Pandera",
        context: "Validação automatizada de contratos de dados",
        iconName: "pandera",
      },
      {
        name: "Docker",
        context: "Contêineres e ambientes reproduzíveis",
        iconName: "docker",
      },
    ],
  },
  {
    layer: "02. Bancos de Dados & BI",
    description: "Integração entre bancos relacionais, NoSQL e indicadores",
    technologies: [
      {
        name: "PostgreSQL",
        context: "Modelagem relacional e workloads analíticos",
        iconName: "postgres",
      },
      {
        name: "SQL Server",
        context: "Bases corporativas e relatórios financeiros",
        iconName: "sqlserver",
      },
      {
        name: "MongoDB",
        context: "Extração de dados não relacionais",
        iconName: "mongodb",
      },
      {
        name: "Power BI",
        context: "Dashboards executivos e análise de PDD",
        iconName: "powerbi",
      },
    ],
  },
  {
    layer: "03. Desenvolvimento Python & Automação",
    description: "Produtos internos multi-thread e automação de rotinas",
    technologies: [
      {
        name: "Python",
        context: "Automações, pipelines e integrações",
        iconName: "python",
        badge: "Principal",
      },
      {
        name: "SQL",
        context: "Consultas analíticas e regras de negócio",
        iconName: "sql",
      },
      {
        name: "SQLAlchemy & PyODBC",
        context: "Conectividade multi-banco governada",
        iconName: "sqlalchemy",
      },
    ],
  },
];

export function TechArsenal() {
  return (
    <section id="arsenal" className="mx-auto max-w-6xl py-12 scroll-mt-20">
      <div className="border-b border-zinc-200 dark:border-white/[0.08] pb-4 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Arsenal Tecnológico
        </h2>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          Ferramentas oficiais e linguagens organizadas por camada de responsabilidade arquitetural.
        </p>
      </div>

      <div className="space-y-6">
        {ARSENAL_DATA.map((layer, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-6 shadow-sm"
          >
            <div className="flex flex-col justify-between sm:flex-row sm:items-center border-b border-zinc-100 dark:border-white/[0.06] pb-3 mb-4">
              <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                {layer.layer}
              </span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {layer.description}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {layer.technologies.map((tech, techIdx) => (
                <div
                  key={techIdx}
                  className="group relative flex items-center gap-3 rounded-xl border border-zinc-200/60 dark:border-white/[0.04] bg-zinc-50/70 dark:bg-zinc-900/50 p-3 transition-all duration-200 hover:border-zinc-300 dark:hover:border-white/[0.12] hover:bg-white dark:hover:bg-zinc-900 hover:shadow-xs"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 transition-all group-hover:scale-105 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 shadow-xs">
                    <TechIcon name={tech.iconName} size={18} />
                  </div>

                  <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-xs text-zinc-900 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                        {tech.name}
                      </span>
                      {tech.badge && (
                        <span className="font-mono text-[9px] text-zinc-500 dark:text-zinc-400 bg-zinc-200/70 dark:bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-200 dark:border-transparent shrink-0">
                          {tech.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {tech.context}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
