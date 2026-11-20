"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ChevronDown, Calendar, Building2, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/resume";

export function ExperienceTimeline() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Scroll beam & tracer bead physics
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const beamHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const beadTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Ativa automaticamente o cartão mais próximo conforme a esfera desliza
  useEffect(() => {
    return scrollYProgress.on("change", (progress) => {
      const nextIndex = Math.min(
        EXPERIENCES.length - 1,
        Math.max(0, Math.floor(progress * EXPERIENCES.length))
      );
      setExpandedIndex(nextIndex);
    });
  }, [scrollYProgress]);

  const toggle = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section id="experience" className="mx-auto max-w-6xl py-12 scroll-mt-20">
      <div className="border-b border-zinc-200 dark:border-white/[0.08] pb-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Trajetória Profissional
        </h2>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          Experiência em engenharia de dados, desenvolvimento Python, automações financeiras e base
          industrial.
        </p>
      </div>

      <div ref={containerRef} className="relative mt-12 pb-6">
        {/* Linha Vertical Central (Desktop) / Linha Lateral (Mobile) */}
        <div className="absolute top-2 bottom-4 left-4 md:left-1/2 w-0.5 -translate-x-1/2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
          {/* Feixe luminoso de deslocamento contínuo */}
          {!prefersReduced && (
            <motion.div
              style={{ height: beamHeight }}
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-emerald-500 via-teal-400 to-amber-500/90 shadow-[0_0_12px_rgba(16,185,129,0.7)]"
            />
          )}
        </div>

        {/* Esfera Rastreadora Luminosa Vinculada ao Scroll (Tracer Bead) */}
        {!prefersReduced && (
          <motion.div
            style={{ top: beadTop }}
            className="absolute left-4 md:left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center pointer-events-none"
          >
            <div className="relative flex items-center justify-center">
              <span className="absolute h-6 w-6 rounded-full bg-emerald-400/30 animate-ping opacity-75" />
              <span className="h-4 w-4 rounded-full bg-emerald-400 border-2 border-white dark:border-zinc-900 shadow-[0_0_25px_rgba(16,185,129,0.85)]" />
            </div>
          </motion.div>
        )}

        <div className="space-y-10">
          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = expandedIndex === idx;
            const isEven = idx % 2 === 0;
            const headerId = `exp-header-${idx}`;
            const contentId = `exp-content-${idx}`;

            return (
              <div
                key={idx}
                className="relative flex flex-col md:flex-row items-center justify-between"
              >
                {/* Nó de ancoragem concêntrico sobre a linha */}
                <div
                  className={`absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-20 flex h-6 w-6 items-center justify-center rounded-full border bg-white dark:bg-zinc-950 transition-all duration-300 ${
                    isExpanded
                      ? "border-emerald-500 dark:border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.55)] scale-110"
                      : "border-zinc-300 dark:border-white/[0.15] hover:border-zinc-400"
                  }`}
                >
                  <div
                    className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                      isExpanded
                        ? "bg-emerald-500 dark:bg-emerald-400"
                        : "bg-zinc-400 dark:bg-zinc-600"
                    }`}
                  />
                </div>

                {/* Cartão Alternado com Revelação Física (Esquerda para Pares, Direita para Ímpares no Desktop) */}
                <motion.div
                  initial={
                    prefersReduced
                      ? undefined
                      : {
                          opacity: 0,
                          x: isEven ? -24 : 24,
                        }
                  }
                  whileInView={
                    prefersReduced
                      ? undefined
                      : {
                          opacity: 1,
                          x: 0,
                        }
                  }
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  className={`w-full pl-10 md:pl-0 ${
                    isEven
                      ? "md:w-[calc(50%-2.5rem)] md:mr-auto"
                      : "md:w-[calc(50%-2.5rem)] md:ml-auto"
                  }`}
                >
                  <div
                    className={`rounded-xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-5 shadow-sm transition-all duration-200 hover:border-zinc-300 dark:hover:border-white/[0.18] ${
                      isExpanded ? "ring-1 ring-emerald-500/40 shadow-md shadow-emerald-500/5" : ""
                    }`}
                  >
                    {/* Botão de Controle Acessível para Leitores de Tela */}
                    <button
                      id={headerId}
                      type="button"
                      onClick={() => toggle(idx)}
                      aria-expanded={isExpanded}
                      aria-controls={contentId}
                      className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 rounded-lg cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                            <Calendar className="h-3 w-3 shrink-0" />
                            <span>{exp.period}</span>
                            {exp.duration && (
                              <span className="text-zinc-400 dark:text-zinc-500">
                                ({exp.duration})
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                            {exp.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                            <span className="inline-flex items-center gap-1">
                              <Building2 className="h-3 w-3 text-zinc-400 dark:text-zinc-500 shrink-0" />
                              <span>{exp.company}</span>
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400 dark:text-zinc-500">
                              <MapPin className="h-3 w-3 shrink-0" />
                              <span>{exp.location}</span>
                            </span>
                          </div>
                        </div>

                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          className="p-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400 shrink-0"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </motion.div>
                      </div>

                      <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {exp.impact}
                      </p>
                    </button>

                    {/* Expansão com Animação Física de Altura e Região Semântica ARIA */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={contentId}
                          role="region"
                          aria-labelledby={headerId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ type: "spring", stiffness: 350, damping: 28 }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 space-y-1.5 border-t border-zinc-100 dark:border-white/[0.06] pt-3 text-xs text-zinc-600 dark:text-zinc-400">
                            {exp.details.map((detail, dIdx) => (
                              <li key={dIdx} className="flex items-start gap-2">
                                <span className="text-emerald-500 font-bold">›</span>
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {exp.stack.map((item, sIdx) => (
                              <span
                                key={sIdx}
                                className="rounded border border-zinc-200 dark:border-white/[0.06] bg-zinc-100 dark:bg-zinc-900/90 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:text-zinc-400"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
