"use client";

import React from "react";
import { TechIcon, TechName } from "./tech-icon";

interface MarqueeNode {
  name: string;
  iconName: TechName;
}

const MARQUEE_TECHS: MarqueeNode[] = [
  { name: "Python", iconName: "python" },
  { name: "SQL", iconName: "sql" },
  { name: "dbt Core", iconName: "dbt" },
  { name: "Apache Airflow", iconName: "airflow" },
  { name: "Airbyte", iconName: "airbyte" },
  { name: "PostgreSQL", iconName: "postgres" },
  { name: "SQL Server", iconName: "sqlserver" },
  { name: "MongoDB", iconName: "mongodb" },
  { name: "Docker", iconName: "docker" },
  { name: "Power BI", iconName: "powerbi" },
  { name: "Pandera", iconName: "pandera" },
  { name: "SQLAlchemy", iconName: "sqlalchemy" },
];

export function InfiniteMarquee() {
  // Duplicação para loop contínuo sem cortes
  const duplicatedTechs = [...MARQUEE_TECHS, ...MARQUEE_TECHS];

  return (
    <section className="relative mx-auto max-w-6xl py-6 overflow-hidden select-none bg-transparent">
      {/* Máscara de gradiente lateral para fade suave sobre o dot grid */}
      <div
        className="w-full overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="animate-marquee py-3 flex items-center gap-3.5">
          {duplicatedTechs.map((tech, idx) => {
            return (
              <div
                key={`${tech.name}-${idx}`}
                className="group/item inline-flex items-center gap-2.5 rounded-full px-4 py-2 border text-sm font-medium transition-all duration-200 cursor-default shrink-0 bg-white text-zinc-800 border-zinc-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-zinc-300 dark:bg-zinc-900/90 dark:text-zinc-200 dark:border-zinc-800 dark:shadow-[0_2px_8px_rgba(0,0,0,0.3)] dark:hover:border-zinc-700"
              >
                <div className="flex items-center justify-center transition-transform duration-200 group-hover/item:scale-110">
                  <TechIcon name={tech.iconName} size={18} />
                </div>
                <span className="font-medium text-xs tracking-tight">{tech.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
