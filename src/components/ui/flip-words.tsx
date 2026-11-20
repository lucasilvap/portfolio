"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface FlipWordsProps {
  words: string[];
  duration?: number;
  className?: string;
}

export function FlipWords({ words, duration = 2500, className = "" }: FlipWordsProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const startAnimation = useCallback(() => {
    setCurrentWordIndex((prev) => (prev + 1) % words.length);
  }, [words.length]);

  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(startAnimation, duration);
    return () => clearInterval(interval);
  }, [startAnimation, duration, prefersReduced]);

  const currentWord = words[currentWordIndex] || words[0];

  return (
    <span className="inline-block relative overflow-hidden align-baseline">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentWord}
          initial={
            prefersReduced
              ? undefined
              : {
                  opacity: 0,
                  y: 10,
                  filter: "blur(4px)",
                }
          }
          animate={
            prefersReduced
              ? undefined
              : {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }
          }
          exit={
            prefersReduced
              ? undefined
              : {
                  opacity: 0,
                  y: -10,
                  filter: "blur(4px)",
                }
          }
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 25,
          }}
          className={`inline-block font-semibold text-emerald-600 dark:text-emerald-400 ${className}`}
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
