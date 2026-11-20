"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Sparkles, MapPin, Briefcase } from "lucide-react";
import { PROFILE } from "@/data/resume";

export function WobblyBadge() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReduced = useReducedMotion();

  // Coordenadas normalizadas (-0.5 a 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Física de mola orgânica calibrada
  const springConfig = { stiffness: 300, damping: 20, mass: 0.6 };

  const rawRotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rawRotateY = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);
  const rawRotateZ = useTransform(mouseX, [-0.5, 0.5], [-3, 3]);

  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const rotateZ = useSpring(rawRotateZ, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseEnter = () => {
    if (prefersReduced) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (prefersReduced) return;
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative flex flex-col items-center [perspective:1200px]">
      {/* Conector fixo da fita preta que ancora no topo da área */}
      <div className="z-10 h-6 w-8 rounded-t-sm bg-zinc-900 dark:bg-zinc-800 border-x border-zinc-700 shadow-inner" />

      {/* MOTION WRAPPER UNIFICADO: A presilha, o furo e o cartão balançam juntos como um único corpo suspenso */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transformOrigin: "top center",
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          rotateZ: prefersReduced ? 0 : rotateZ,
          transformStyle: "preserve-3d",
        }}
        animate={
          !isHovered && !prefersReduced
            ? {
                rotateZ: [-2, 2, -2],
                x: [-1.2, 1.2, -1.2],
              }
            : undefined
        }
        transition={
          !isHovered && !prefersReduced
            ? {
                repeat: Infinity,
                duration: 5.5,
                ease: "easeInOut",
              }
            : undefined
        }
        className="relative flex flex-col items-center cursor-grab active:cursor-grabbing select-none -mt-0.5"
      >
        {/* Grampo Metálico com montagem física frontal/traseira */}
        <div className="relative z-30 flex flex-col items-center -mb-5 pointer-events-none">
          {/* Fivela / Conector metálico superior */}
          <div className="h-3.5 w-12 rounded-sm border border-zinc-400 dark:border-zinc-600 bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-400 dark:from-zinc-700 dark:via-zinc-600 dark:to-zinc-800 shadow-md flex items-center justify-center">
            <div className="h-1 w-6 rounded-full bg-zinc-500/40" />
          </div>

          {/* Lingueta translúcida/metálica frontal que desce e atravessa visualmente o furo */}
          <div className="relative h-6 w-4.5 rounded-b-sm border-x border-b border-zinc-400 dark:border-zinc-500 bg-gradient-to-b from-zinc-200/95 via-zinc-300/90 to-zinc-400/95 dark:from-zinc-700 dark:via-zinc-600 dark:to-zinc-800 shadow-sm flex items-center justify-center">
            {/* Rebite metálico de travamento do grampo */}
            <div className="h-1.5 w-1.5 rounded-full border border-zinc-400 dark:border-zinc-500 bg-zinc-300 dark:bg-zinc-600 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]" />
          </div>
        </div>

        {/* Cartão Físico com cantos rounded-3xl e sombra multicamada suave */}
        <div className="group relative w-80 rounded-3xl border border-zinc-200/90 dark:border-white/[0.12] bg-white dark:bg-[#121216] shadow-2xl overflow-hidden transition-colors duration-200">
          {/* Furo Físico Oblongo de Encaixe do Grampo (Slot Punch Hole) */}
          <div
            aria-hidden="true"
            className="absolute top-3.5 left-1/2 -translate-x-1/2 z-20 h-2.5 w-11 rounded-full border border-white/20 bg-black/60 shadow-[inset_0_1px_3px_rgba(0,0,0,0.85)] backdrop-blur-xs dark:bg-black/90"
          />

          {/* Topo do Cartão com Gradiente Aurora Vibrante */}
          <div className="relative h-28 w-full bg-gradient-to-tr from-purple-700 via-indigo-600 to-blue-500 overflow-hidden flex items-start justify-between p-4 pt-6">
            {/* Textura geométrica suave no gradiente */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-black" />

            {/* Badge superior do evento/passe */}
            <span className="relative z-10 flex items-center gap-1 rounded-full bg-black/30 backdrop-blur-md px-2.5 py-0.5 text-[9px] font-mono font-medium tracking-wide text-white/90 border border-white/20">
              <Sparkles className="h-2.5 w-2.5 text-yellow-300" />
              <span>DATA // 2026</span>
            </span>

            <span className="relative z-10 font-mono text-[10px] font-bold text-white/80 tracking-widest uppercase">
              PASS
            </span>
          </div>

          {/* Foto Centralizada com Anel de Destaque */}
          <div className="relative -mt-12 flex justify-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-white dark:border-[#121216] bg-gradient-to-b from-zinc-800 to-zinc-950 text-white font-mono text-2xl font-bold shadow-xl ring-2 ring-indigo-500/30">
              <span>{PROFILE.initials}</span>
              {/* Indicador de status verde no avatar */}
              <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white dark:bg-[#121216] border border-emerald-500/50">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </span>
            </div>
          </div>

          {/* Tipografia Central: Nome & Cargo */}
          <div className="px-6 pt-3 pb-2 text-center">
            <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              {PROFILE.name}
            </h3>
            <div className="mt-1.5 flex justify-center">
              <span className="inline-flex items-center rounded-full border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-zinc-800/80 px-3 py-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 shadow-xs">
                {PROFILE.shortRole}
              </span>
            </div>
          </div>

          {/* Linha Divisória Sutil */}
          <div className="mx-6 my-3 border-t border-zinc-100 dark:border-white/[0.06]" />

          {/* Grade de Dados 2x2 Realista e Elegante */}
          <div className="grid grid-cols-2 gap-3 px-6 pb-4 font-sans text-left">
            <div className="space-y-0.5">
              <span className="block font-mono text-[9px] font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">
                ESPECIALIDADE
              </span>
              <span className="block text-[11px] font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                ETL/ELT, dbt &amp; Airflow
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="block font-mono text-[9px] font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">
                LOCALIZAÇÃO
              </span>
              <span className="block text-[11px] font-medium text-zinc-800 dark:text-zinc-200 leading-snug flex items-center gap-1">
                <MapPin className="h-2.5 w-2.5 text-emerald-500 shrink-0" />
                {PROFILE.shortLocation}
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="block font-mono text-[9px] font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">
                ATUAÇÃO
              </span>
              <span className="block text-[11px] font-medium text-zinc-800 dark:text-zinc-200 leading-snug flex items-center gap-1">
                <Briefcase className="h-2.5 w-2.5 text-indigo-500 shrink-0" />
                {PROFILE.currentCompany} (Pleno)
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="block font-mono text-[9px] font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">
                STATUS
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Ativo
              </span>
            </div>
          </div>

          {/* Base do Cartão: Equalizador Gráfico & Código */}
          <div className="flex items-center justify-between border-t border-zinc-100 dark:border-white/[0.06] bg-zinc-50 dark:bg-zinc-900/60 px-6 py-3 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
            {/* Equalizador gráfico de barras verticais */}
            <div className="flex items-end gap-[3px] h-3.5">
              <div className="w-[2px] h-2 bg-indigo-500/70 rounded-full" />
              <div className="w-[2px] h-3.5 bg-indigo-500 rounded-full" />
              <div className="w-[2px] h-1.5 bg-indigo-500/50 rounded-full" />
              <div className="w-[2px] h-3 bg-indigo-500/80 rounded-full" />
              <div className="w-[2px] h-2.5 bg-indigo-500 rounded-full" />
              <div className="w-[2px] h-1 bg-indigo-500/40 rounded-full" />
              <div className="w-[2px] h-3 bg-indigo-500/90 rounded-full" />
            </div>

            <span className="tracking-wider font-semibold text-zinc-700 dark:text-zinc-300">
              LS-2026-DE
            </span>

            <span className="text-[9px] text-zinc-400 dark:text-zinc-500 uppercase">
              DATA ENGINEERING
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
