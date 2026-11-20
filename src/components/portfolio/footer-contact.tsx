"use client";

import React from "react";
import { BlurFlipWords } from "../ui/blur-flip-words";
import { CopyButton } from "../ui/copy-button";
import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/resume";

export function FooterContact() {
  return (
    <footer id="contact" className="mx-auto max-w-5xl py-20 scroll-mt-20">
      {/* A. Grande Cartão Hero do Rodapé */}
      <div className="w-full rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/50 dark:bg-zinc-900/40 p-12 md:p-16 text-center flex flex-col items-center justify-center relative overflow-hidden backdrop-blur-sm shadow-sm">
        {/* Crachá no Topo */}
        <div className="font-mono text-xs font-semibold tracking-wider text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-800/80 px-4 py-1.5 rounded-full mb-6 uppercase">
          DATA &amp; ANALYTICS
        </div>

        {/* Título Gigante com BlurFlipWords */}
        <h3 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
          <BlurFlipWords />
        </h3>

        <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Engenharia de dados, pipelines ETL/ELT, automação em Python e inteligência financeira com
          foco em eficiência operacional e qualidade da informação.
        </p>

        {/* Botão de Cópia Tátil Central */}
        <div className="mt-8 flex items-center justify-center">
          <CopyButton textToCopy={PROFILE.email} label="Copiar E-mail" />
        </div>
      </div>

      {/* Barra de Copyright & Redes Sociais */}
      <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-8 sm:flex-row">
        {/* Lado Esquerdo: Botões Circulares para Redes Sociais */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-zinc-200 dark:border-zinc-800 p-2.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200 hover:scale-105"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-zinc-200 dark:border-zinc-800 p-2.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200 hover:scale-105"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="rounded-full border border-zinc-200 dark:border-zinc-800 p-2.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200 hover:scale-105"
            aria-label="E-mail"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        {/* Lado Direito: Direitos Autorais */}
        <div className="text-xs text-zinc-500 dark:text-zinc-400">
          © 2026 {PROFILE.name}. {PROFILE.fullLocation}
        </div>
      </div>
    </footer>
  );
}
