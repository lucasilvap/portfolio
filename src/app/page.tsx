"use client";

import { useState, useEffect, useCallback } from "react";
import { CommandNav } from "@/components/portfolio/command-nav";
import { HeroSection } from "@/components/portfolio/hero-section";
import { InfiniteMarquee } from "@/components/ui/infinite-marquee";
import { WhatIDo } from "@/components/portfolio/what-i-do";
import { SelectedWorks } from "@/components/portfolio/selected-works";
import { ExperienceTimeline } from "@/components/portfolio/experience-timeline";
import { EducationCredentials } from "@/components/portfolio/education-credentials";
import { FooterContact } from "@/components/portfolio/footer-contact";
import { CommandMenu } from "@/components/ui/command-menu";
import { FloatingDock } from "@/components/ui/floating-dock";

export default function PortfolioPage() {
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);

  // Global keyboard listener for Meta+K or Ctrl+K
  const handleGlobalKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      setIsCommandMenuOpen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [handleGlobalKeyDown]);

  // Prevenção de restauração de rolagem automática pelo navegador ao recarregar a página
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 selection:bg-indigo-500/20 selection:text-indigo-700 dark:selection:text-indigo-300 transition-colors duration-200">
      {/* Top Floating Command Dock */}
      <CommandNav onOpenCommandMenu={() => setIsCommandMenuOpen(true)} />

      {/* Main Structural View na Sequência Editorial do Lightswind */}
      <main className="px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <InfiniteMarquee />
        <WhatIDo />
        <SelectedWorks />
        <ExperienceTimeline />
        <EducationCredentials />
        <FooterContact />
      </main>

      {/* Floating Bottom Dock com Ícones Circulares & Tooltips */}
      <FloatingDock />

      {/* Modal Interativo de Comando ⌘K */}
      <CommandMenu isOpen={isCommandMenuOpen} onClose={() => setIsCommandMenuOpen(false)} />
    </div>
  );
}
