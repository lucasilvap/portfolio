"use client";

import { GraduationCap, BadgeCheck, Languages, Sparkles } from "lucide-react";
import { EDUCATION, CERTIFICATIONS, LANGUAGES, CORE_COMPETENCIES } from "@/data/resume";

export function EducationCredentials() {
  return (
    <section id="education" className="mx-auto max-w-6xl py-14 scroll-mt-20">
      <div className="border-b border-zinc-200 dark:border-white/[0.08] pb-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Formação Acadêmica &amp; Credenciais
        </h2>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          Base acadêmica em Big Data e Engenharia de Produção, certificações técnicas e idiomas.
        </p>
      </div>

      {/* Formação Acadêmica (Grid 2 colunas) */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {EDUCATION.map((edu) => (
          <div
            key={edu.institution}
            className="group rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-6 shadow-sm transition-all duration-200 hover:border-zinc-300 dark:hover:border-white/[0.16] hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-100/80 dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                {edu.period}
              </span>
            </div>

            <h3 className="mt-4 text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {edu.field}
            </h3>
            <p className="mt-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {edu.institution}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{edu.degree}</p>
          </div>
        ))}
      </div>

      {/* Bloco Inferior: Certificações (7 cols) + Idiomas & Competências (5 cols) */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Certificações */}
        <div className="md:col-span-7 rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-white/[0.06] pb-3">
            <BadgeCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Certificações &amp; Eventos
            </h3>
          </div>

          <ul className="mt-4 space-y-3">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
              >
                <BadgeCheck className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Idiomas & Principais Competências */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-6 shadow-sm">
            <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-white/[0.06] pb-3">
              <Languages className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                Idiomas
              </h3>
            </div>

            <div className="mt-4 space-y-2.5">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">{lang.name}</span>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-6 shadow-sm flex-1">
            <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-white/[0.06] pb-3">
              <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                Principais Competências
              </h3>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {CORE_COMPETENCIES.map((comp) => (
                <span
                  key={comp}
                  className="inline-flex items-center rounded-full border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-zinc-900/80 px-3 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                >
                  {comp}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
