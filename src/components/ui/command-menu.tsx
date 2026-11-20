"use client";

import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import {
  Search,
  Layers,
  Cpu,
  History,
  GraduationCap,
  Copy,
  Github,
  Linkedin,
  X,
  CornerDownLeft,
  Sun,
  Moon,
} from "lucide-react";
import { PROFILE } from "@/data/resume";

interface ActionItem {
  id: string;
  category: "Navegação" | "Ações Rápidas" | "Perfil";
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  perform: () => void;
}

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandMenu({ isOpen, onClose }: CommandMenuProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { resolvedTheme, setTheme } = useTheme();

  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  // Store previously focused element before opening to restore on close
  useEffect(() => {
    if (!isOpen) return;

    triggerElementRef.current = document.activeElement as HTMLElement | null;
    const timer = setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 50);

    return () => {
      clearTimeout(timer);
      if (
        triggerElementRef.current &&
        typeof triggerElementRef.current.focus === "function" &&
        document.contains(triggerElementRef.current)
      ) {
        triggerElementRef.current.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  const actions: ActionItem[] = useMemo(
    () => [
      {
        id: "nav-what-i-do",
        category: "Navegação",
        title: "Ir para Especialidades",
        subtitle: "Pipelines ETL/ELT, qualidade de dados, Power BI e Python",
        icon: Cpu,
        perform: () => {
          document.getElementById("what-i-do")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-projects",
        category: "Navegação",
        title: "Ir para Projetos em Destaque",
        subtitle: "Pipelines multi-banco, dashboard de PDD e automações Python",
        icon: Layers,
        perform: () => {
          document.getElementById("works")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-exp",
        category: "Navegação",
        title: "Ver Trajetória Profissional",
        subtitle: "Kev Seguros, keV System Technology e histórico completo",
        icon: History,
        perform: () => {
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-edu",
        category: "Navegação",
        title: "Ver Formação & Certificações",
        subtitle: "Fatec Ipiranga, Engenharia de Produção, certificações e idiomas",
        icon: GraduationCap,
        perform: () => {
          document.getElementById("education")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "act-toggle-theme",
        category: "Ações Rápidas",
        title: "Alternar Tema (Claro / Escuro)",
        subtitle: `Atualmente em modo ${resolvedTheme === "dark" ? "escuro" : "claro"}`,
        icon: resolvedTheme === "dark" ? Sun : Moon,
        perform: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          onClose();
        },
      },
      {
        id: "act-copy-email",
        category: "Ações Rápidas",
        title: "Copiar E-mail de Contato",
        subtitle: PROFILE.email,
        icon: Copy,
        perform: async () => {
          await navigator.clipboard.writeText(PROFILE.email);
          onClose();
        },
      },
      {
        id: "act-open-linkedin",
        category: "Perfil",
        title: "Abrir Perfil no LinkedIn",
        subtitle: "linkedin.com/in/lucasilvap",
        icon: Linkedin,
        perform: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-open-github",
        category: "Perfil",
        title: "Abrir Repositório GitHub",
        subtitle: "github.com/lucasilvap",
        icon: Github,
        perform: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [onClose, resolvedTheme, setTheme]
  );

  const filteredActions = useMemo(() => {
    if (!query.trim()) return actions;
    const lower = query.toLowerCase();
    return actions.filter(
      (action) =>
        action.title.toLowerCase().includes(lower) ||
        (action.subtitle && action.subtitle.toLowerCase().includes(lower)) ||
        action.category.toLowerCase().includes(lower)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredActions]);

  // Focus trap + Keyboard Navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < filteredActions.length - 1 ? prev + 1 : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredActions.length - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const action = filteredActions[selectedIndex];
        if (action) {
          action.perform();
        }
      } else if (e.key === "Tab") {
        // Focus trap
        if (!modalRef.current) return;
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus({ preventScroll: true });
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus({ preventScroll: true });
          }
        }
      }
    },
    [isOpen, onClose, filteredActions, selectedIndex]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-hidden={!isOpen}
          aria-label="Menu de Comandos (⌘K)"
          className={`fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:pt-28 ${
            isOpen ? "pointer-events-auto" : "pointer-events-none hidden"
          }`}
        >
          {/* Backdrop com desfoque e escurecimento */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 dark:bg-black/75 backdrop-blur-sm"
          />

          {/* Gaveta Central com Focus Trap e Spring Motion */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="relative w-full max-w-xl overflow-hidden rounded-xl border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-[#111114] shadow-2xl z-10"
          >
            {/* Search Input com Foco Inicial */}
            <div className="flex items-center border-b border-zinc-200 dark:border-white/[0.08] px-4 py-3">
              <Search className="h-4 w-4 text-zinc-400 mr-3 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Digite um comando ou busque uma seção..."
                className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none font-mono"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-600 dark:hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 cursor-pointer"
                aria-label="Fechar menu de comandos"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Lista de Ações */}
            <div className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Ações rápidas">
              {filteredActions.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-400 dark:text-zinc-500 font-mono">
                  Nenhum comando encontrado para &quot;{query}&quot;.
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredActions.map((action, index) => {
                    const isSelected = index === selectedIndex;
                    const Icon = action.icon;

                    return (
                      <div
                        key={action.id}
                        role="option"
                        aria-selected={isSelected}
                        tabIndex={0}
                        onMouseEnter={() => setSelectedIndex(index)}
                        onClick={action.perform}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            action.perform();
                          }
                        }}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 ${
                          isSelected
                            ? "bg-zinc-100 dark:bg-zinc-800/90 text-zinc-900 dark:text-zinc-100"
                            : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`rounded-md p-1.5 ${
                              isSelected
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="truncate">
                            <p className="text-xs font-medium text-zinc-900 dark:text-zinc-200">
                              {action.title}
                            </p>
                            {action.subtitle && (
                              <p className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
                                {action.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {isSelected && (
                          <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                            <span>Executar</span>
                            <CornerDownLeft className="h-3 w-3" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Rodapé com dicas de acessibilidade de teclado */}
            <div className="flex items-center justify-between border-t border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-zinc-950/60 px-4 py-2 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-zinc-900 px-1 py-0.5">
                    ↑
                  </kbd>
                  <kbd className="rounded border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-zinc-900 px-1 py-0.5">
                    ↓
                  </kbd>{" "}
                  Navegar
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-zinc-900 px-1 py-0.5">
                    ↵
                  </kbd>{" "}
                  Selecionar
                </span>
              </div>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-zinc-900 px-1 py-0.5">
                  esc
                </kbd>{" "}
                Fechar
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
