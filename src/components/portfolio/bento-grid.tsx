"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TechIcon, TechName } from "../ui/tech-icon";

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  techs: { name: string; icon: TechName }[];
  link: string;
}

const FEATURED_PROJECTS: ProjectItem[] = [
  {
    title: "Pipelines de Dados Multi-Banco (ETL/ELT)",
    category: "ENGENHARIA DE DADOS & CONTRATOS",
    description:
      "Pipelines ponta a ponta conectando MongoDB, PostgreSQL e SQL Server com Python, dbt Core, Apache Airflow, Airbyte e Docker, utilizando Pandera para contratos de dados e cargas incrementais dinâmicas.",
    techs: [
      { name: "Python", icon: "python" },
      { name: "dbt Core", icon: "dbt" },
      { name: "Apache Airflow", icon: "airflow" },
      { name: "Docker", icon: "docker" },
    ],
    link: "#experience",
  },
  {
    title: "Produtos Internos & Inteligência de PDD",
    category: "PYTHON & BUSINESS INTELLIGENCE",
    description:
      "Ferramentas internas multi-thread em Python (PySide6, SQLAlchemy, PyODBC) para extração autônoma multi-banco, automação de carteiras e comissões e dashboards financeiros de PDD tarifária e líquida em Power BI.",
    techs: [
      { name: "Power BI", icon: "powerbi" },
      { name: "SQL Server", icon: "sqlserver" },
      { name: "PostgreSQL", icon: "postgres" },
      { name: "MongoDB", icon: "mongodb" },
    ],
    link: "#experience",
  },
];

export function BentoGrid() {
  return (
    <section id="projects" className="relative mx-auto max-w-5xl py-16 scroll-mt-20">
      <span id="featured" className="absolute -top-24" />
      {/* Cabeçalho da Seção */}
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          Projetos em Destaque
        </h2>
        <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Arquiteturas ETL/ELT, automações em Python e inteligência financeira em produção.
        </p>
      </div>

      {/* Grid de Projetos Principais (2 Cartões Lado a Lado) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {FEATURED_PROJECTS.map((project, idx) => (
          <div
            key={idx}
            className="group relative flex flex-col justify-between rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-sm transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md"
          >
            <div>
              {/* Categoria & Botão Circular no Canto Superior Direito */}
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {project.category}
                </span>

                <a
                  href={project.link}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/90 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-all duration-200 group-hover:border-indigo-500/50 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/40 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:scale-105"
                  aria-label={`Ver projeto ${project.title}`}
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Título & Descrição Objetiva */}
              <h3 className="mt-4 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                {project.title}
              </h3>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Pílulas de Tecnologias Oficiais */}
            <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap gap-2">
              {project.techs.map((tech) => (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-850/80 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  <TechIcon name={tech.icon} size={14} />
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Pilares de Engenharia */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
        <div className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
          <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            Integração Multi-Banco
          </span>
          <div className="mt-3 text-zinc-900 dark:text-zinc-100 text-2xl font-extrabold tracking-tight">
            MongoDB → PostgreSQL &amp; SQL Server
          </div>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Extração não relacional, regras de negócio em dbt Core e carga padronizada com suporte a
            cargas incrementais e dinâmicas.
          </p>
        </div>

        <div className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
          <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            Governança &amp; Automação
          </span>
          <div className="mt-3 text-zinc-900 dark:text-zinc-100 text-2xl font-extrabold tracking-tight">
            Pandera &amp; Produtos Python
          </div>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Validação automatizada de contratos de dados, ferramentas internas multi-thread e
            rotinas autônomas para áreas operacionais e financeiras.
          </p>
        </div>
      </div>
    </section>
  );
}
