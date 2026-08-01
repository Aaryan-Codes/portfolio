"use client";

import type { MouseEvent } from "react";
import { usePortfolioScroll } from "@/components/chapters/scroll-context";
import ButtonLink from "@/components/ui/button-link";
import type { ChapterId } from "@/lib/chapters";

const HeroSection = () => {
  const { scrollToSection } = usePortfolioScroll();

  const go = (id: ChapterId) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSection(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <section
      id="hero"
      className="portfolio-shell theme-default relative flex min-h-[100svh] items-center py-[max(7.5rem,calc(env(safe-area-inset-top)+6rem))] pb-[max(4rem,calc(env(safe-area-inset-bottom)+3rem))] md:py-32"
    >
      <div className="flex w-full max-w-5xl flex-col">
        <h1 className="section-title max-w-4xl font-cabinet text-[clamp(2rem,8.5vw,6.2rem)] font-semibold leading-[1.02] tracking-tight">
          Crafting fast systems and beautiful digital experiences.
        </h1>

        <p className="section-copy mt-5 max-w-2xl text-[clamp(0.95rem,3.6vw,1.25rem)] leading-relaxed md:mt-6">
          Building performant products, immersive interfaces, and scalable systems across
          aerospace analytics, AI workflows, and design-driven web experiences.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap">
          <ButtonLink
            href="#skills"
            variant="primary"
            className="w-full justify-center sm:w-auto"
            onClick={go("skills")}
          >
            View Work
          </ButtonLink>
          <ButtonLink
            href="#resume"
            variant="secondary"
            className="w-full justify-center sm:w-auto"
            onClick={go("resume")}
          >
            Resume
          </ButtonLink>
          <ButtonLink
            href="#contact"
            variant="ghost"
            className="w-full justify-center sm:w-auto"
            onClick={go("contact")}
          >
            Contact
          </ButtonLink>
        </div>

        <p className="section-subtle mt-10 inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.18em] sm:mt-16 sm:text-xs">
          <span className="block h-px w-10 bg-white/20 sm:w-12" />
          Scroll to explore
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
