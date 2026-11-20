"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { Terminal } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { PROFILE } from "@/data/resume";

interface CommandNavProps {
  onOpenCommandMenu: () => void;
}

export function CommandNav({ onOpenCommandMenu }: CommandNavProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const diff = latest - previous;

    setIsScrolled(latest > 20);

    // Mantenha sempre visível enquanto latest < 80px
    if (latest < 80) {
      setHidden(false);
      return;
    }

    // Ao rolar para baixo (diff > 25), oculte o cabeçalho
    if (diff > 25) {
      setHidden(true);
    }
    // Ao rolar para cima (diff < -20), revele o cabeçalho imediatamente
    else if (diff < -20) {
      setHidden(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: {
          y: 0,
          transition: { type: "spring", stiffness: 400, damping: 32 },
        },
        hidden: {
          y: -100,
          transition: { type: "tween", duration: 0.2, ease: "easeIn" },
        },
      }}
      initial="visible"
      animate={hidden && !prefersReduced ? "hidden" : "visible"}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pointer-events-none will-change-transform"
    >
      <nav
        className={`pointer-events-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 sm:px-6 backdrop-blur-md transition-all duration-300 ${
          isScrolled
            ? "border border-zinc-300/80 dark:border-white/[0.14] bg-white/90 dark:bg-zinc-950/90 shadow-lg dark:shadow-2xl shadow-zinc-200/50 dark:shadow-black/60"
            : "border border-zinc-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-zinc-950/70 shadow-sm"
        }`}
      >
        {/* Lado Esquerdo: Identidade do Autor */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 font-mono text-xs font-bold shadow-xs transition-transform duration-200 group-hover:scale-105">
            {PROFILE.initials}
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs sm:text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[9px] font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">
              DATA ENGINEER
            </span>
          </div>
        </a>

        {/* Centro: Links de Navegação Suaves */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <a
            href="#hero"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 focus-visible:outline-none focus-visible:text-indigo-500"
          >
            Início
          </a>
          <a
            href="#what-i-do"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 focus-visible:outline-none focus-visible:text-indigo-500"
          >
            Especialidades
          </a>
          <a
            href="#works"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 focus-visible:outline-none focus-visible:text-indigo-500"
          >
            Projetos
          </a>
          <a
            href="#experience"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 focus-visible:outline-none focus-visible:text-indigo-500"
          >
            Carreira
          </a>
          <a
            href="#education"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 focus-visible:outline-none focus-visible:text-indigo-500"
          >
            Formação
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 focus-visible:outline-none focus-visible:text-indigo-500"
          >
            Contato
          </a>
        </div>

        {/* Lado Direito: Theme Toggle + ⌘K */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandMenu}
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-zinc-900/80 px-2.5 py-1.5 font-mono text-[10px] text-zinc-600 dark:text-zinc-400 transition-colors hover:border-emerald-500/40 hover:text-zinc-900 dark:hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500/60 cursor-pointer"
            title="Command Menu (⌘K / Ctrl+K)"
            aria-label="Abrir menu de comandos"
          >
            <Terminal className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
            <span>⌘K</span>
          </button>

          <ThemeToggle className="rounded-full h-8 w-8" />
        </div>
      </nav>
    </motion.header>
  );
}
