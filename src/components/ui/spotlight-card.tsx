"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface SpotlightCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  enableTilt?: boolean;
  actionIcon?: boolean;
  onActionClick?: () => void;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(16, 185, 129, 0.08)",
  enableTilt = true,
  actionIcon = false,
  onActionClick,
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    divRef.current.style.setProperty("--mouse-x", `${x}px`);
    divRef.current.style.setProperty("--mouse-y", `${y}px`);

    if (enableTilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4.5; // Max 4.5deg subtle tilt
      const rotateY = ((x - centerX) / centerX) * 4.5;
      divRef.current.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      divRef.current.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
    }
  };

  const handleMouseLeave = () => {
    if (!divRef.current) return;
    divRef.current.style.setProperty("--tilt-x", "0deg");
    divRef.current.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <motion.div
      ref={divRef}
      initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReduced ? {} : { y: -2 }}
      className={`group relative rounded-xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-6 shadow-sm overflow-hidden transition-all duration-200 hover:border-zinc-300 dark:hover:border-white/[0.18] hover:shadow-md dark:hover:shadow-2xl [transform-style:preserve-3d] [perspective:1000px] ${className}`}
      style={{
        transform:
          enableTilt && !prefersReduced
            ? "perspective(1000px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))"
            : undefined,
      }}
      {...props}
    >
      {/* Botão de Ação Circular Translúcido no Canto Superior */}
      {actionIcon && (
        <button
          type="button"
          onClick={onActionClick}
          className="absolute top-4 right-4 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 dark:border-white/[0.1] bg-zinc-100/90 dark:bg-zinc-900/90 text-zinc-500 dark:text-zinc-400 backdrop-blur-sm transition-all duration-200 group-hover:border-emerald-500/50 group-hover:bg-emerald-500/10 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 cursor-pointer"
          aria-label="Abrir detalhes"
        >
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      )}

      {/* Luz radial de superfície calculada via CSS vars sem trigger de re-render */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${spotlightColor}, transparent 40%)`,
        }}
      />
      <div className="relative z-10 [transform:translateZ(10px)]">{children}</div>
    </motion.div>
  );
}
