"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Home, Cpu, Briefcase, Folder, GraduationCap, MessageSquare, Send } from "lucide-react";
import { PROFILE } from "@/data/resume";

interface DockItem {
  title: string;
  icon: React.ElementType;
  href: string;
}

const DOCK_ITEMS: DockItem[] = [
  { title: "Início", icon: Home, href: "#hero" },
  { title: "Especialidades", icon: Cpu, href: "#what-i-do" },
  { title: "Projetos", icon: Folder, href: "#works" },
  { title: "Carreira", icon: Briefcase, href: "#experience" },
  { title: "Formação", icon: GraduationCap, href: "#education" },
  { title: "Contato", icon: MessageSquare, href: "#contact" },
  { title: "Enviar E-mail", icon: Send, href: `mailto:${PROFILE.email}` },
];

function DockButton({ item }: { item: DockItem }) {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReduced = useReducedMotion();
  const Icon = item.icon;

  return (
    <div
      className="relative flex items-center justify-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      {/* Tooltip Dinâmico com Física de Escala e Deslocamento */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute -top-9 left-1/2 -translate-x-1/2 rounded-md bg-zinc-950 px-2.5 py-0.5 font-sans text-[11px] font-medium text-white shadow-md whitespace-nowrap pointer-events-none dark:bg-zinc-100 dark:text-zinc-950 z-50"
          >
            {item.title}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botão Circular Tátil */}
      <motion.a
        href={item.href}
        aria-label={item.title}
        whileHover={prefersReduced ? {} : { y: -6, scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-zinc-200/60 dark:border-white/[0.08] bg-white/90 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-300 shadow-sm transition-colors hover:border-zinc-400 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <Icon className="h-4 w-4 sm:h-5 sm:w-5 stroke-[1.8]" />
      </motion.a>
    </div>
  );
}

export function FloatingDock() {
  return (
    <nav
      aria-label="Menu Flutuante Rápido"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2.5 rounded-full border border-zinc-200/80 dark:border-white/[0.1] bg-white/70 dark:bg-zinc-950/70 p-1.5 sm:px-3 sm:py-2 backdrop-blur-xl shadow-2xl shadow-zinc-300/40 dark:shadow-black/70">
        {DOCK_ITEMS.map((item) => (
          <DockButton key={item.title} item={item} />
        ))}
      </div>
    </nav>
  );
}
