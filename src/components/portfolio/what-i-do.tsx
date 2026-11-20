"use client";

import React from "react";
import { Code2, ShieldCheck, BarChart3, Layers } from "lucide-react";
import { PROFILE } from "@/data/resume";

interface SpecialtyItem {
  icon: React.ElementType;
  title: string;
  description: string;
}

const SPECIALTIES: SpecialtyItem[] = [
  {
    icon: Layers,
    title: "Arquitetura & Pipelines ETL/ELT",
    description:
      "Desenvolvimento e orquestração de pipelines ponta a ponta entre MongoDB, PostgreSQL e SQL Server com Python, dbt Core, Apache Airflow, Airbyte e Docker.",
  },
  {
    icon: ShieldCheck,
    title: "Qualidade & Contratos de Dados",
    description:
      "Padronização analítica, aplicação de regras de negócio em dbt, cargas incrementais dinâmicas e validação automatizada de contratos de dados via Pandera.",
  },
  {
    icon: BarChart3,
    title: "Inteligência Financeira & BI",
    description:
      "Modelagem dimensional e estruturação de indicadores críticos em Power BI para monitoramento e projeção de PDD tarifária e líquida, apoiando decisões financeiras.",
  },
  {
    icon: Code2,
    title: "Automação & Produtos em Python",
    description:
      "Arquitetura de ferramentas internas multi-thread (PySide6, SQLAlchemy, PyODBC) para extração governada multi-banco e automação de carteiras e comissões.",
  },
];

export function WhatIDo() {
  return (
    <section id="what-i-do" className="relative mx-auto max-w-5xl py-16 scroll-mt-20">
      <span id="about" className="absolute -top-24" />
      {/* Cabeçalho Editorial */}
      <div className="text-center">
        <h2 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
          Especialidades
        </h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          {PROFILE.aboutSummary}
        </p>
      </div>

      {/* Grelha 2x2 com Efeito de Aura Luminosa */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {SPECIALTIES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-sm transition-all duration-300 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700"
            >
              <div className="relative z-10">
                {/* Contentor do Ícone no topo esquerdo com aura suave e alto contraste */}
                <div className="relative w-fit">
                  {/* Aura no hover com transição suave em ambos os temas */}
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 dark:from-blue-400/25 dark:to-cyan-400/25 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />

                  {/* Moldura física com alternância dinâmica entre Light e Dark mode */}
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-100/90 shadow-sm transition-all duration-300 dark:border-white/10 dark:bg-zinc-800/80 group-hover:scale-105">
                    <Icon className="h-6 w-6 stroke-[1.8] text-zinc-800 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  </div>
                </div>

                {/* Título & Descrição */}
                <h3 className="mt-6 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
