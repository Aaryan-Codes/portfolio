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
      className="portfolio-shell theme-default relative flex min-h-screen items-center py-28 md:py-32"
    >
      <div className="max-w-5xl">
        <h1 className="section-title max-w-4xl font-cabinet text-[clamp(2.4rem,7.2vw,6.2rem)] font-semibold leading-[0.98] tracking-tight">
          Crafting fast systems and beautiful digital experiences.
        </h1>

        <p className="section-copy mt-6 max-w-2xl text-[clamp(1rem,2.1vw,1.25rem)] leading-relaxed">
          Building performant products, immersive interfaces, and scalable systems across
          aerospace analytics, AI workflows, and design-driven web experiences.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="#skills" variant="primary" onClick={go("skills")}>
            View Work
          </ButtonLink>
          <ButtonLink href="#resume" variant="secondary" onClick={go("resume")}>
            Resume
          </ButtonLink>
          <ButtonLink href="#contact" variant="ghost" onClick={go("contact")}>
            Contact
          </ButtonLink>
        </div>

        <p className="section-subtle mt-16 inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em]">
          <span className="block h-px w-12 bg-white/20" />
          Scroll to explore
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
