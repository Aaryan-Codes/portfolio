"use client";

import { useEffect, useRef, useState } from "react";
import SkillsScene from "@/components/section/skills-scroll/skills-scene";
import { TechIcon } from "@/lib/tech-icons";
import { skillCards } from "@/data/skills";

const SkillsScrollSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isStageInView, setIsStageInView] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setPrefersReducedMotion(media.matches);
    handleChange();
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStageInView(entry.isIntersecting);
      },
      { rootMargin: "300px" }
    );

    observer.observe(stage);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;

    if (!section || !stage || !track) {
      return;
    }

    let cleanup: (() => void) | undefined;
    let resizeHandler: (() => void) | null = null;

    const init = async () => {
      const reduceMotion =
        prefersReducedMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        return;
      }

      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const getTravel = () => Math.max(track.scrollWidth - stage.clientWidth, 0);

        gsap.set(track, { x: 0, force3D: true });

        gsap.to(track, {
          x: () => -getTravel(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top+=110",
            end: () => `+=${getTravel() + 160}`,
            scrub: 0.9,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        resizeHandler = () => ScrollTrigger.refresh();
        window.addEventListener("resize", resizeHandler, { passive: true });
      }, section);

      ScrollTrigger.refresh();

      cleanup = () => {
        if (resizeHandler) {
          window.removeEventListener("resize", resizeHandler);
        }
        ctx.revert();
      };
    };

    void init();

    return () => {
      cleanup?.();
    };
  }, [prefersReducedMotion]);

  return (
    <section id="work" ref={sectionRef} className="relative overflow-hidden py-24 md:py-32">
      <div className="portfolio-shell theme-default">
        <div
          ref={stageRef}
          className={[
            "relative -mx-4 mt-10 min-h-[calc(100svh-7.5rem)] px-4 pb-4 md:mx-0 md:mt-0 md:px-0 md:pb-0",
            prefersReducedMotion
              ? "overflow-x-auto overflow-y-visible [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              : "overflow-hidden",
          ].join(" ")}
        >
          {isStageInView ? <SkillsScene /> : null}

          <div
            ref={trackRef}
            className="flex w-max snap-x snap-mandatory gap-4 transform-gpu will-change-transform md:items-stretch md:gap-6 md:pb-8"
          >
            {skillCards.map((skill, index) => {
              const lightCard = index % 3 === 1;

              return (
                <article
                  key={skill.title}
                  className={[
                    "min-h-60 w-[86vw] shrink-0 snap-center rounded-[2rem] p-7 md:min-h-105 md:w-124 md:p-9",
                    lightCard
                      ? "card-surface-light theme-inverse"
                      : "card-surface theme-default",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="section-title max-w-56 font-cabinet text-2xl md:text-3xl">
                      {skill.title}
                    </h3>
                    <div className="flex flex-wrap justify-end gap-2">
                      {skill.iconKeys.map((item) => (
                        <span
                          key={item}
                          className={[
                            "inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl",
                            lightCard
                              ? "border-black/10 bg-black/5 text-black/80"
                              : "border-white/10 bg-white/6 text-white/88",
                          ].join(" ")}
                        >
                          <TechIcon label={item} className="h-4 w-4" />
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="section-copy mt-5 max-w-md text-sm leading-7 md:text-base">
                    {skill.description}
                  </p>

                  <ul className="mt-8 flex flex-wrap gap-2">
                    {skill.tools.map((tool) => (
                      <li
                        key={tool}
                        className="skill-chip inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs uppercase tracking-[0.14em]"
                      >
                        <TechIcon label={tool} className="h-3.5 w-3.5" />
                        {tool}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsScrollSection;
