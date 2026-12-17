"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { WobblyBadge } from "../ui/wobbly-badge";
import { PROFILE } from "@/data/resume";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl pt-28 sm:pt-32 pb-12 text-left scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Coluna da Esquerda (7 colunas): Apresentação Humana & Ações */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Badge em Pílula de Disponibilidade */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{PROFILE.shortRole}</span>
          </div>

          {/* Título Principal Editorial */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
            <span>Olá, eu sou</span>
            <span className="block mt-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent pb-1">
              {PROFILE.name}
            </span>
          </h1>

          {/* Parágrafo de Apoio Humano e Assertivo */}
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-xl font-normal">
            {PROFILE.heroSummary}
          </p>

          {/* Linha de Ações (CTAs) */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {/* Botão Primário: Pílula Escura com Micro-Compressão */}
            <motion.a
              href="#works"
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 dark:bg-white px-6 py-3 text-sm font-semibold text-white dark:text-zinc-900 shadow-md transition-all hover:bg-zinc-800 dark:hover:bg-zinc-100 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 cursor-pointer"
            >
              <span>Ver Projetos</span>
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            {/* Botão Secundário: Pílula Contornada com LinkedIn */}
            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/[0.15] bg-white dark:bg-zinc-900/60 px-6 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-200 shadow-xs transition-all hover:border-zinc-400 dark:hover:border-white/[0.25] hover:bg-zinc-50 dark:hover:bg-zinc-850 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/50 cursor-pointer"
            >
              <span>LinkedIn</span>
              <Linkedin className="h-4 w-4" />
            </motion.a>
          </div>

          {/* Barra de Redes Sociais Minimalista */}
          <div className="mt-8 flex items-center gap-4 text-zinc-500 dark:text-zinc-400">
            <span className="text-xs font-mono font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
              Conectar:
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-zinc-900/60 transition-all hover:border-zinc-400 dark:hover:border-white/[0.2] hover:text-zinc-900 dark:hover:text-white hover:scale-105"
                title="GitHub"
                aria-label="Perfil no GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-zinc-900/60 transition-all hover:border-zinc-400 dark:hover:border-white/[0.2] hover:text-zinc-900 dark:hover:text-white hover:scale-105"
                title="LinkedIn"
                aria-label="Perfil no LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-zinc-900/60 transition-all hover:border-zinc-400 dark:hover:border-white/[0.2] hover:text-zinc-900 dark:hover:text-white hover:scale-105"
                title="E-mail"
                aria-label="Enviar E-mail"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Coluna da Direita (5 colunas): Crachá Físico com Lanyard */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end pt-4 lg:pt-0">
          <WobblyBadge />
        </div>
      </div>
    </section>
  );
}
