"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { IconCloud } from "@/components/ui/icon-cloud";
import { TechIcon } from "@/lib/tech-icons";
import { skillCards } from "@/data/skills";

const SkillsScrollSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const sphereRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isStageInView, setIsStageInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const staggered = useRef(false);

  const iconCloudLabels = useMemo(
    () => Array.from(new Set(skillCards.flatMap((skill) => skill.iconKeys))),
    [],
  );

  const iconCloudNodes = useMemo(
    () =>
      iconCloudLabels.map((label) => (
        <TechIcon key={label} label={label} className="h-9 w-9 text-white" />
      )),
    [iconCloudLabels],
  );

  const activeSkill = skillCards[activeIndex] ?? skillCards[0];
  const highlightedLabels = useMemo(
    () => Array.from(new Set([...activeSkill.iconKeys, ...activeSkill.tools])),
    [activeSkill],
  );

  const titleRef = useRef<HTMLParagraphElement | null>(null);
  const ringOuterRef = useRef<SVGGElement | null>(null);
  const ringMidRef = useRef<SVGGElement | null>(null);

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
      ([entry]) => setIsStageInView(entry.isIntersecting),
      { rootMargin: "240px" },
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const rail = railRef.current;
    const track = trackRef.current;
    const progressEl = progressRef.current;

    if (!section || !stage || !rail || !track) return;

    let cleanup: (() => void) | undefined;
    let resizeHandler: (() => void) | null = null;

    const init = async () => {
      const reduceMotion =
        prefersReducedMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) return;

      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const getTravel = () => Math.max(track.scrollWidth - rail.clientWidth, 0);

        gsap.set(track, { x: 0, force3D: true });

        gsap.to(track, {
          x: () => -getTravel(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${Math.max(getTravel(), rail.clientWidth) + window.innerHeight * 0.25}`,
            scrub: 0.75,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const count = skillCards.length;
              const next = Math.min(
                count - 1,
                Math.max(0, Math.round(self.progress * (count - 1))),
              );
              setActiveIndex(next);

              if (progressEl) {
                gsap.set(progressEl, { scaleX: self.progress });
              }
            },
          },
        });

        resizeHandler = () => ScrollTrigger.refresh();
        window.addEventListener("resize", resizeHandler, { passive: true });
      }, section);

      // Wait a frame so layout (including end spacer) is measured correctly
      requestAnimationFrame(() => ScrollTrigger.refresh());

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

  useEffect(() => {
    const track = trackRef.current;
    if (!track || staggered.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || staggered.current) return;
        staggered.current = true;

        const cards = track.querySelectorAll<HTMLElement>("[data-skill-card]");
        if (!cards.length) return;

        if (prefersReducedMotion) {
          cards.forEach((card) => {
            card.style.opacity = "1";
            card.style.transform = "none";
          });
          return;
        }

        animate(cards, {
          opacity: [0, 1],
          translateY: [28, 0],
          delay: stagger(90),
          duration: 700,
          ease: "out(3)",
        });
      },
      { threshold: 0.12 },
    );

    observer.observe(track);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const outer = ringOuterRef.current;
    const mid = ringMidRef.current;
    if (!outer || !mid) return;

    const spinOuter = animate(outer, {
      rotate: "360deg",
      duration: 18000,
      ease: "linear",
      loop: true,
    });

    const spinMid = animate(mid, {
      rotate: "-360deg",
      duration: 12000,
      ease: "linear",
      loop: true,
    });

    return () => {
      spinOuter.revert();
      spinMid.revert();
    };
  }, [prefersReducedMotion, isStageInView]);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    if (prefersReducedMotion) {
      title.style.opacity = "1";
      return;
    }

    animate(title, {
      opacity: [0, 1],
      translateY: [8, 0],
      duration: 420,
      ease: "out(3)",
    });
  }, [activeIndex, prefersReducedMotion]);

  return (
    <section id="skills" ref={sectionRef} className="relative overflow-hidden">
      <div
        ref={stageRef}
        className={[
          "relative flex min-h-svh flex-col justify-center",
          prefersReducedMotion ? "" : "overflow-hidden",
        ].join(" ")}
      >
        <div className="portfolio-shell theme-default relative z-10 flex w-full flex-col gap-6 py-20 md:gap-8 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-label">Systems-first toolkit</p>
              <h2 className="section-title mt-3 font-cabinet text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold tracking-tight">
                Tools I build with
              </h2>
            </div>
            <p className="section-subtle max-w-xs text-right text-xs uppercase tracking-[0.18em]">
              Scroll to orbit the stack
              <span className="mt-2 block tabular-nums text-zinc-400">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(skillCards.length).padStart(2, "0")}
              </span>
            </p>
          </div>

          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,22rem)] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(19rem,24rem)]">
            <div
              ref={railRef}
              className={[
                "relative min-h-[min(52svh,28rem)] w-full md:min-h-[min(56svh,32rem)]",
                prefersReducedMotion
                  ? "overflow-x-auto overflow-y-visible [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                  : "overflow-hidden",
              ].join(" ")}
            >
              <div
                ref={trackRef}
                className="flex h-full w-max snap-x snap-mandatory items-center gap-4 transform-gpu will-change-transform md:gap-5"
              >
                {skillCards.map((skill, index) => {
                  const lightCard = index % 3 === 1;
                  const isActive = activeIndex === index;

                  return (
                    <article
                      key={skill.title}
                      data-skill-card
                      className={[
                        "flex h-[min(48svh,26rem)] w-[min(82vw,21rem)] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] p-6 opacity-0 transition-[transform,box-shadow] duration-300 sm:w-[22rem] md:h-[28rem] md:w-[24rem] md:p-8",
                        lightCard
                          ? "card-surface-light theme-inverse"
                          : "card-surface theme-default",
                        isActive
                          ? "scale-[1.015] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.55)]"
                          : "scale-100 opacity-95",
                      ].join(" ")}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="section-title max-w-52 font-cabinet text-2xl md:text-3xl">
                            {skill.title}
                          </h3>
                          <div className="flex flex-wrap justify-end gap-2">
                            {skill.iconKeys.slice(0, 4).map((item) => (
                              <span
                                key={item}
                                className={[
                                  "inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-xl md:h-10 md:w-10",
                                  lightCard
                                    ? "border-black/10 bg-black/5 text-black/80"
                                    : "border-white/10 bg-white/6 text-white/88",
                                ].join(" ")}
                              >
                                <TechIcon label={item} className="h-3.5 w-3.5 md:h-4 md:w-4" />
                              </span>
                            ))}
                          </div>
                        </div>

                        <p className="section-copy mt-5 text-sm leading-7 md:text-base">
                          {skill.description}
                        </p>
                      </div>

                      <ul className="mt-6 flex flex-wrap gap-2">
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

                {/* End spacer so the last card can fully enter the rail */}
                <div
                  aria-hidden="true"
                  className="w-[min(12vw,4rem)] shrink-0 md:w-[min(18%,5rem)]"
                />
              </div>
            </div>

            <aside
              ref={sphereRef}
              className="relative z-20 mx-auto flex w-full max-w-sm flex-col items-center justify-center lg:max-w-none"
            >
              <div className="relative flex aspect-square w-full max-w-[22rem] items-center justify-center xl:max-w-[24rem]">
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                >
                  <g ref={ringOuterRef} style={{ transformOrigin: "100px 100px" }}>
                    <circle
                      cx="100"
                      cy="100"
                      r="96"
                      fill="none"
                      stroke="rgba(236,232,223,0.4)"
                      strokeWidth="1.25"
                      strokeDasharray="3 9"
                      strokeLinecap="round"
                    />
                  </g>
                  <g ref={ringMidRef} style={{ transformOrigin: "100px 100px" }}>
                    <circle
                      cx="100"
                      cy="100"
                      r="88"
                      fill="none"
                      stroke="rgba(236,232,223,0.28)"
                      strokeWidth="1"
                      strokeDasharray="12 16"
                      strokeLinecap="round"
                    />
                  </g>
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative flex h-[78%] w-[78%] items-center justify-center rounded-full border border-white/12 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_64%)] shadow-[0_30px_90px_-42px_rgba(0,0,0,0.85)]">
                  {isStageInView ? (
                    <div className="rounded-full border border-white/10 bg-[rgba(10,10,12,0.72)] p-2 backdrop-blur-xl">
                      <IconCloud
                        size={300}
                        icons={iconCloudNodes}
                        iconLabels={iconCloudLabels}
                        highlightedLabels={highlightedLabels}
                        className="h-[15.5rem] w-[15.5rem] rounded-full sm:h-[17rem] sm:w-[17rem]"
                      />
                    </div>
                  ) : (
                    <div className="h-[15.5rem] w-[15.5rem] rounded-full bg-white/5 sm:h-[17rem] sm:w-[17rem]" />
                  )}
                </div>
              </div>

              <p className="section-subtle mt-5 text-center text-[0.7rem] uppercase tracking-[0.16em]">
                Orbit stack
              </p>
              <p
                ref={titleRef}
                key={activeSkill.title}
                className="section-title mt-2 max-w-[18rem] text-center font-cabinet text-xl font-semibold tracking-tight md:text-2xl"
              >
                {activeSkill.title}
              </p>
            </aside>
          </div>

          <div>
            <div className="h-px w-full overflow-hidden rounded-full bg-white/10">
              <div
                ref={progressRef}
                className="h-full w-full origin-left scale-x-0 bg-[var(--token-color-surface-light)]"
              />
            </div>
            <ul className="mt-4 flex gap-2">
              {skillCards.map((skill, index) => (
                <li
                  key={skill.title}
                  className={[
                    "h-1.5 rounded-full transition-all",
                    activeIndex === index
                      ? "w-8 bg-[var(--token-color-surface-light)]"
                      : "w-1.5 bg-white/25",
                  ].join(" ")}
                  aria-hidden="true"
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsScrollSection;
