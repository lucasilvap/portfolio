"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/resume";

interface BlurFlipWordsProps {
  words?: string[];
  duration?: number;
  className?: string;
}

const DEFAULT_WORDS = PROFILE.rotatingTitles;

export function BlurFlipWords({
  words = DEFAULT_WORDS,
  duration = 2800,
  className = "",
}: BlurFlipWordsProps) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (words.length <= 1) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);

    return () => clearInterval(interval);
  }, [words, duration]);

  if (prefersReduced) {
    return <span className={`inline-block whitespace-nowrap ${className}`}>{words[index]}</span>;
  }

  return (
    <span className="relative inline-flex items-center justify-center min-w-[280px] sm:min-w-[420px] md:min-w-[560px] text-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(10px)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-block ${className}`}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
