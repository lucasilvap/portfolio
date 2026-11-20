"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { TechIcon, TechName } from "../ui/tech-icon";

type ProjectVisual = "pipeline" | "pdd" | "desktop" | "automation";

interface ProjectCard {
  title: string;
  category: string;
  description: string;
  visual: ProjectVisual;
  techs: { name: string; icon: TechName }[];
  link: string;
}

const SELECTED_PROJECTS: ProjectCard[] = [
  {
    title: "Pipelines de Dados Multi-Banco (ETL/ELT)",
    category: "ETL/ELT & DATA CONTRACTS",
    description:
      "Integração ponta a ponta entre MongoDB, PostgreSQL e SQL Server com Python, dbt Core, Apache Airflow, Airbyte e Docker, com contratos de dados via Pandera e cargas incrementais dinâmicas.",
    visual: "pipeline",
    techs: [
      { name: "Python", icon: "python" },
      { name: "dbt Core", icon: "dbt" },
      { name: "Airflow", icon: "airflow" },
      { name: "Docker", icon: "docker" },
    ],
    link: "#experience",
  },
  {
    title: "Dashboard Financeiro & Projeção de PDD",
    category: "BI & INTELIGÊNCIA FINANCEIRA",
    description:
      "Modelagem dimensional e estruturação de indicadores críticos em Power BI para acompanhamento da Provisão para Devedores Duvidosos (PDD tarifária e líquida) no início, posição atual e fechamento mensal.",
    visual: "pdd",
    techs: [
      { name: "Power BI", icon: "powerbi" },
      { name: "SQL Server", icon: "sqlserver" },
      { name: "PostgreSQL", icon: "postgres" },
    ],
    link: "#experience",
  },
  {
    title: "Ferramentas Internas Multi-Banco",
    category: "ENGENHARIA DE PRODUTOS INTERNOS",
    description:
      "Aplicações desktop multi-thread em Python (PySide6, SQLAlchemy e PyODBC) para extração autônoma e governada de relatórios financeiros e operacionais, reduzindo gargalos de demandas ad-hoc.",
    visual: "desktop",
    techs: [
      { name: "Python", icon: "python" },
      { name: "SQLAlchemy", icon: "sqlalchemy" },
      { name: "SQL Server", icon: "sqlserver" },
    ],
    link: "#experience",
  },
  {
    title: "Automação de Carteiras & Comissões",
    category: "AUTOMAÇÃO OPERACIONAL & FINANCEIRA",
    description:
      "Rotinas em Python para consolidação de valores adimplentes/inadimplentes e cálculo de comissões segundo regras de negócio, com disparo automatizado de demonstrativos a corretores, assessorias e gestores.",
    visual: "automation",
    techs: [
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "sql" },
      { name: "MongoDB", icon: "mongodb" },
    ],
    link: "#experience",
  },
];

function ProjectVisualCanvas({ visual }: { visual: ProjectVisual }) {
  switch (visual) {
    case "pipeline":
      return (
        <div className="relative z-10 flex w-full max-w-[360px] flex-col items-center gap-3">
          <div className="flex w-full items-center justify-between gap-1.5 sm:gap-2">
            <div className="flex items-center gap-1.5 rounded-xl border border-zinc-200/90 dark:border-white/[0.1] bg-white dark:bg-zinc-900 px-2.5 py-2 shadow-xs">
              <TechIcon name="mongodb" size={14} />
              <span className="font-mono text-[10px] font-medium text-zinc-700 dark:text-zinc-200">
                MongoDB
              </span>
            </div>

            <div className="h-px flex-1 bg-gradient-to-r from-zinc-300 via-emerald-400/70 to-indigo-400/70 dark:from-zinc-700 dark:via-emerald-500/60 dark:to-indigo-500/60" />

            <div className="flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 dark:bg-emerald-500/[0.12] px-2.5 py-2 shadow-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
                dbt + Pandera
              </span>
            </div>

            <div className="h-px flex-1 bg-gradient-to-r from-indigo-400/70 to-zinc-300 dark:from-indigo-500/60 dark:to-zinc-700" />

            <div className="flex items-center gap-1.5 rounded-xl border border-zinc-200/90 dark:border-white/[0.1] bg-white dark:bg-zinc-900 px-2.5 py-2 shadow-xs">
              <TechIcon name="postgres" size={14} />
              <span className="font-mono text-[10px] font-medium text-zinc-700 dark:text-zinc-200 whitespace-nowrap">
                PG / SQL
              </span>
            </div>
          </div>

          <span className="rounded-full border border-zinc-200/80 dark:border-white/[0.08] bg-white/90 dark:bg-zinc-900/80 px-3 py-0.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
            ETL/ELT • Cargas Incrementais
          </span>
        </div>
      );

    case "pdd":
      return (
        <div className="relative z-10 w-full max-w-[340px] rounded-2xl border border-zinc-200/90 dark:border-white/[0.09] bg-white/95 dark:bg-zinc-900/90 px-4 py-3 shadow-xs">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-zinc-100 dark:border-white/[0.06]">
            <div className="flex items-center gap-1.5">
              <TechIcon name="powerbi" size={13} />
              <span className="font-mono text-[10px] font-medium text-zinc-700 dark:text-zinc-200">
                PDD Tarifária &amp; Líquida
              </span>
            </div>
            <span className="font-mono text-[9px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
              Projeção Mensal
            </span>
          </div>

          <svg
            viewBox="0 0 280 74"
            className="mt-2 h-[74px] w-full overflow-visible"
            aria-hidden="true"
          >
            {/* Linhas de grade horizontais sutis */}
            <line
              x1="12"
              y1="14"
              x2="268"
              y2="14"
              stroke="currentColor"
              className="text-zinc-200 dark:text-zinc-800"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <line
              x1="12"
              y1="36"
              x2="268"
              y2="36"
              stroke="currentColor"
              className="text-zinc-200 dark:text-zinc-800"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <line
              x1="12"
              y1="56"
              x2="268"
              y2="56"
              stroke="currentColor"
              className="text-zinc-200 dark:text-zinc-800"
              strokeWidth="1"
            />

            {/* Barras das 3 etapas */}
            <rect x="34" y="34" width="28" height="22" rx="4" fill="#6366f1" fillOpacity="0.24" />
            <rect x="126" y="24" width="28" height="32" rx="4" fill="#6366f1" fillOpacity="0.45" />
            <rect
              x="218"
              y="14"
              width="28"
              height="42"
              rx="4"
              fill="#10b981"
              fillOpacity="0.30"
              stroke="#10b981"
              strokeOpacity="0.65"
              strokeDasharray="3 2"
              strokeWidth="1.2"
            />

            {/* Curva suave de tendência / projeção */}
            <path
              d="M 48 32 C 88 29, 108 24, 140 22 C 175 19, 200 16, 232 13"
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="48" cy="32" r="3" fill="#6366f1" />
            <circle cx="140" cy="22" r="3" fill="#6366f1" />
            <circle cx="232" cy="13" r="3.5" fill="#10b981" />

            {/* Rótulos das etapas */}
            <text
              x="48"
              y="69"
              textAnchor="middle"
              className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[9px]"
            >
              Início
            </text>
            <text
              x="140"
              y="69"
              textAnchor="middle"
              className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[9px]"
            >
              Atual
            </text>
            <text
              x="232"
              y="69"
              textAnchor="middle"
              className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[9px] font-semibold"
            >
              Projeção
            </text>
          </svg>
        </div>
      );

    case "desktop":
      return (
        <div className="relative z-10 w-full max-w-[330px] overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/[0.09] bg-white/95 dark:bg-zinc-900/90 shadow-xs">
          {/* Barra superior de janela desktop */}
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] bg-zinc-50/90 dark:bg-zinc-950/60 px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
            <span className="font-mono text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
              PySide6 • Multi-Thread
            </span>
          </div>

          {/* Linhas de workers paralelos */}
          <div className="space-y-1.5 p-3 font-mono text-[10px]">
            {[
              { label: "SQL Server", detail: "worker-01" },
              { label: "PostgreSQL", detail: "worker-02" },
              { label: "Relatório", detail: "export" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg border border-zinc-100 dark:border-white/[0.05] bg-zinc-50/70 dark:bg-zinc-950/40 px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                  <span className="font-medium text-zinc-700 dark:text-zinc-200">{row.label}</span>
                  <span className="text-zinc-400 dark:text-zinc-500">{row.detail}</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-2.5 w-2.5" />
                  OK
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "automation":
      return (
        <div className="relative z-10 flex w-full max-w-[350px] flex-col items-center gap-3">
          {/* Fluxo principal */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-xl border border-zinc-200/90 dark:border-white/[0.1] bg-white dark:bg-zinc-900 px-3 py-2 shadow-xs">
              <TechIcon name="python" size={14} />
              <span className="font-mono text-[10px] font-medium text-zinc-700 dark:text-zinc-200 whitespace-nowrap">
                Consolidação Python
              </span>
            </div>

            <ArrowRight className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />

            <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 shadow-xs">
              <span className="font-mono text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
                Regras de Negócio
              </span>
            </div>
          </div>

          {/* Destinos automatizados */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-white/95 dark:bg-zinc-900 px-3 py-1 font-mono text-[10px] font-medium text-zinc-700 dark:text-zinc-300 shadow-xs">
              <Mail className="h-3 w-3 text-emerald-500 shrink-0" />
              Corretores (Semanal)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-white/95 dark:bg-zinc-900 px-3 py-1 font-mono text-[10px] font-medium text-zinc-700 dark:text-zinc-300 shadow-xs">
              <Mail className="h-3 w-3 text-indigo-500 shrink-0" />
              Assessorias (Mensal)
            </span>
          </div>
        </div>
      );
  }
}

export function SelectedWorks() {
  return (
    <section id="works" className="relative mx-auto max-w-5xl py-20 scroll-mt-20">
      {/* Âncora para #projects */}
      <span id="projects" className="absolute -top-24" />
      <span id="featured" className="absolute -top-24" />

      {/* Cabeçalho da Seção */}
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          Projetos em{" "}
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-500 bg-clip-text text-transparent">
            Destaque
          </span>
        </h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Entregas em produção combinando pipelines de dados, automação em Python, modelagem
          dimensional e inteligência financeira.
        </p>
      </div>

      {/* Grid de Cartões Limpos (2 Colunas) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {SELECTED_PROJECTS.map((project) => (
          <a
            key={project.title}
            href={project.link}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111114] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:border-zinc-300 dark:hover:border-white/[0.16] cursor-pointer"
          >
            {/* Topo: Canvas visual minimalista */}
            <div className="relative h-44 w-full overflow-hidden border-b border-zinc-100 dark:border-white/[0.06] bg-zinc-50/80 dark:bg-zinc-950/60 px-5 py-4 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] opacity-60"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.06] via-transparent to-emerald-500/[0.05] dark:from-indigo-500/[0.10] dark:to-emerald-500/[0.07]"
              />
              <ProjectVisualCanvas visual={project.visual} />
            </div>

            {/* Base: Conteúdo editorial de alto contraste */}
            <div className="p-6 sm:p-7 flex flex-1 flex-col justify-between">
              <div>
                {/* Categoria Superior */}
                <span className="font-mono text-[11px] font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
                  {project.category}
                </span>

                {/* Título & Descrição */}
                <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-snug">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Linha Inferior: Pílulas de Tecnologias & Botão Circular */}
              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/[0.06] flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {project.techs.map((tech) => (
                    <div
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 dark:bg-zinc-900/80 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      <TechIcon name={tech.icon} size={13} />
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>

                {/* Botão Circular com Seta Diagonal */}
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 dark:border-white/[0.1] bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 transition-all duration-300 group-hover:border-indigo-500/40 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/15 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
