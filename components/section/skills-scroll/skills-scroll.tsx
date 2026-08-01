"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { IconCloud } from "@/components/ui/icon-cloud";
import OrbitStack from "@/components/ui/orbit-stack";
import { TechIcon } from "@/lib/tech-icons";
import { skillCards } from "@/data/skills";

/**
 * Skills horizontal chapter.
 *
 * Desktop: GSAP pin + scrub.
 * Compact: sticky runway + scroll-linked translate (no GSAP pin-spacer).
 * Reduced motion: native horizontal swipe only.
 */
const SkillsScrollSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  // Default compact=true so SSR/first paint never mounts the desktop GSAP pin path.
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isCompact, setIsCompact] = useState(true);
  const [isDesktopReady, setIsDesktopReady] = useState(false);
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
        <TechIcon key={label} label={label} className="h-8 w-8 text-white md:h-9 md:w-9" />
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
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactMedia = window.matchMedia("(max-width: 1023px)");

    const syncMotion = () => setPrefersReducedMotion(motionMedia.matches);
    const syncCompact = () => {
      const compact = compactMedia.matches;
      setIsCompact(compact);
      setIsDesktopReady(!compact && !motionMedia.matches);
    };

    syncMotion();
    syncCompact();
    motionMedia.addEventListener("change", syncMotion);
    compactMedia.addEventListener("change", syncCompact);

    return () => {
      motionMedia.removeEventListener("change", syncMotion);
      compactMedia.removeEventListener("change", syncCompact);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsStageInView(entry.isIntersecting),
      { rootMargin: "200px" },
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Reduced motion: native horizontal swipe only.
  useEffect(() => {
    if (!prefersReducedMotion) return;

    const rail = railRef.current;
    const track = trackRef.current;
    const progressEl = progressRef.current;
    if (!rail || !track) return;

    const syncFromRail = () => {
      const cards = track.querySelectorAll<HTMLElement>("[data-skill-card]");
      if (!cards.length) return;

      const railRect = rail.getBoundingClientRect();
      const railCenter = railRect.left + railRect.width / 2;
      let best = 0;
      let bestDist = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(center - railCenter);
        if (dist < bestDist) {
          bestDist = dist;
          best = index;
        }
      });

      setActiveIndex(best);

      if (progressEl) {
        progressEl.style.transform = `scaleX(${(best + 1) / skillCards.length})`;
      }
    };

    rail.addEventListener("scroll", syncFromRail, { passive: true });
    syncFromRail();

    return () => {
      rail.removeEventListener("scroll", syncFromRail);
    };
  }, [prefersReducedMotion]);

  // Compact (not reduced motion): sticky runway + scroll-linked horizontal translate.
  useEffect(() => {
    if (!isCompact || prefersReducedMotion) return;

    const runway = runwayRef.current;
    const rail = railRef.current;
    const track = trackRef.current;
    const progressEl = progressRef.current;
    if (!runway || !rail || !track) return;

    let raf = 0;

    const getTravel = () => {
      const cards = track.querySelectorAll<HTMLElement>("[data-skill-card]");
      if (cards.length < 2) return 0;
      const first = cards[0];
      const last = cards[cards.length - 1];
      // Bring the last card to the same starting x as the first card.
      return Math.max(last.offsetLeft - first.offsetLeft, 0);
    };

    const sync = () => {
      raf = 0;
      const travel = getTravel();
      const runwayRect = runway.getBoundingClientRect();
      const total = Math.max(runway.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-runwayRect.top, 0), total);
      const progress = scrolled / total;
      const x = -travel * progress;

      track.style.transform = `translate3d(${x}px, 0, 0)`;

      const count = skillCards.length;
      const next = Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1))));
      setActiveIndex(next);

      if (progressEl) {
        progressEl.style.transition = "none";
        progressEl.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(sync);
    };

    const onResize = () => sync();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    sync();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) window.cancelAnimationFrame(raf);
      track.style.transform = "";
    };
  }, [isCompact, prefersReducedMotion]);

  // Desktop only: pin + scrub. Guard against async race leaving pin-spacers on phones.
  useEffect(() => {
    if (!isDesktopReady) return;

    const section = sectionRef.current;
    const stage = stageRef.current;
    const rail = railRef.current;
    const track = trackRef.current;
    const progressEl = progressRef.current;

    if (!section || !stage || !rail || !track) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const stillDesktop = () =>
      !cancelled &&
      !window.matchMedia("(max-width: 1023px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const init = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (!stillDesktop()) return;

      gsap.registerPlugin(ScrollTrigger);

      let resizeHandler: (() => void) | null = null;

      const ctx = gsap.context(() => {
        if (!stillDesktop()) return;

        const getTravel = () => {
          const cards = track.querySelectorAll<HTMLElement>("[data-skill-card]");
          if (cards.length < 2) return Math.max(track.scrollWidth - rail.clientWidth, 0);
          const first = cards[0];
          const last = cards[cards.length - 1];
          return Math.max(last.offsetLeft - first.offsetLeft, 0);
        };

        gsap.set(track, { x: 0, force3D: true });

        gsap.to(track, {
          x: () => -getTravel(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${Math.max(getTravel() * 1.05, window.innerHeight * 1.6)}`,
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

        resizeHandler = () => {
          if (stillDesktop()) ScrollTrigger.refresh();
        };
        window.addEventListener("resize", resizeHandler, { passive: true });
      }, section);

      if (!stillDesktop()) {
        ctx.revert();
        return;
      }

      requestAnimationFrame(() => {
        if (stillDesktop()) ScrollTrigger.refresh();
      });

      cleanup = () => {
        if (resizeHandler) {
          window.removeEventListener("resize", resizeHandler);
        }
        ctx.revert();
      };
    };

    void init();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [isDesktopReady]);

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
          translateY: [20, 0],
          delay: stagger(70),
          duration: 600,
          ease: "out(3)",
        });
      },
      { threshold: 0.1 },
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

  const useNativeSwipe = prefersReducedMotion;
  const useStickyScrub = isCompact && !prefersReducedMotion;

  // Compact sticky runway: enough vertical distance to scrub every card without GSAP pin.
  const runwayMinHeight = useStickyScrub
    ? `${Math.round(100 + (skillCards.length - 1) * 36)}svh`
    : undefined;

  return (
    <section id="skills" ref={sectionRef} className="relative overflow-x-clip">
      <div
        ref={runwayRef}
        className="relative"
        style={runwayMinHeight ? { minHeight: runwayMinHeight } : undefined}
      >
        <div
          ref={stageRef}
          className={[
            "relative flex flex-col",
            useStickyScrub
              ? "sticky top-0 h-svh justify-start overflow-x-clip overflow-y-hidden pt-[max(4.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
              : isCompact
                ? "min-h-0 py-14 pb-20"
                : "min-h-svh justify-center overflow-hidden",
          ].join(" ")}
        >
          <div
            className={[
              "portfolio-shell theme-default relative z-10 flex w-full flex-col",
              useStickyScrub ? "h-full min-h-0 gap-3" : "gap-5 md:gap-8",
            ].join(" ")}
          >
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-4">
              <div>
                <p className="section-label text-[0.7rem] sm:text-sm">Systems-first toolkit</p>
                <h2
                  className={[
                    "section-title mt-1 font-cabinet font-semibold tracking-tight",
                    useStickyScrub
                      ? "text-[clamp(1.55rem,6.5vw,2.75rem)]"
                      : "mt-2 text-[clamp(1.85rem,7vw,4.5rem)]",
                  ].join(" ")}
                >
                  Tools I build with
                </h2>
              </div>
              <p className="section-subtle text-left text-[0.65rem] uppercase tracking-[0.16em] sm:max-w-xs sm:text-right sm:text-xs sm:tracking-[0.18em]">
                {useNativeSwipe ? "Swipe to explore" : "Scroll to orbit the stack"}
                <span className="mt-1 block tabular-nums text-zinc-400 sm:mt-2">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(skillCards.length).padStart(2, "0")}
                </span>
              </p>
            </div>

            <div
              className={[
                "grid min-h-0",
                useStickyScrub
                  ? "flex-1 grid-rows-[minmax(0,1fr)_auto] items-stretch gap-3"
                  : "items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,22rem)] lg:items-center lg:gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(19rem,24rem)]",
              ].join(" ")}
            >
              <div
                ref={railRef}
                className={[
                  "relative order-1 w-full",
                  useNativeSwipe
                    ? "-mx-4 overflow-x-auto overflow-y-visible px-4 pb-1 touch-pan-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
                    : "overflow-hidden",
                  useStickyScrub ? "min-h-0 self-center" : "",
                  !useNativeSwipe && !isCompact ? "min-h-[min(56svh,32rem)]" : "",
                ].join(" ")}
              >
                <div
                  ref={trackRef}
                  className={[
                    "flex w-max items-stretch gap-3 transform-gpu will-change-transform sm:gap-4 md:gap-5",
                    useNativeSwipe ? "" : "items-center",
                  ].join(" ")}
                >
                  {skillCards.map((skill, index) => {
                    const lightCard = index % 3 === 1;
                    const isActive = activeIndex === index;

                    return (
                      <article
                        key={skill.title}
                        data-skill-card
                        className={[
                          "flex shrink-0 snap-center flex-col justify-between rounded-[1.5rem] p-5 transition-[transform,box-shadow] duration-300 sm:rounded-[1.75rem] sm:p-6 md:p-8",
                          useStickyScrub
                            ? "h-auto min-h-[14.5rem] w-[min(100%,calc(100vw-2.75rem))]"
                            : "h-auto min-h-[17.5rem] w-[min(100%,calc(100vw-2.75rem))] sm:min-h-[20rem] sm:w-[22rem] md:min-h-[24rem] md:w-[24rem]",
                          isCompact || prefersReducedMotion ? "opacity-100" : "opacity-0",
                          lightCard
                            ? "card-surface-light theme-inverse"
                            : "card-surface theme-default",
                          isActive
                            ? "scale-[1.01] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.55)]"
                            : "scale-100",
                        ].join(" ")}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3
                              className={[
                                "section-title max-w-[11rem] font-cabinet sm:max-w-52",
                                useStickyScrub
                                  ? "text-lg"
                                  : "text-xl sm:text-2xl md:text-3xl",
                              ].join(" ")}
                            >
                              {skill.title}
                            </h3>
                            <div className="flex flex-wrap justify-end gap-1.5 sm:gap-2">
                              {skill.iconKeys.slice(0, isCompact ? 3 : 4).map((item) => (
                                <span
                                  key={item}
                                  className={[
                                    "inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-xl sm:h-9 sm:w-9 md:h-10 md:w-10",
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

                          <p
                            className={[
                              "section-copy text-sm leading-6 md:text-base",
                              useStickyScrub
                                ? "mt-3 line-clamp-3 leading-5"
                                : "mt-4 sm:mt-5 sm:leading-7",
                            ].join(" ")}
                          >
                            {skill.description}
                          </p>
                        </div>

                        <ul
                          className={[
                            "flex flex-wrap gap-1.5 sm:gap-2",
                            useStickyScrub ? "mt-3" : "mt-5 sm:mt-6",
                          ].join(" ")}
                        >
                          {(useStickyScrub ? skill.tools.slice(0, 4) : skill.tools).map((tool) => (
                            <li
                              key={tool}
                              className="skill-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.65rem] uppercase tracking-[0.12em] sm:gap-2 sm:px-3 sm:py-2 sm:text-xs sm:tracking-[0.14em]"
                            >
                              <TechIcon label={tool} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                              {tool}
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}

                  <div
                    aria-hidden="true"
                    className="w-5 shrink-0 sm:w-[min(18%,5rem)]"
                  />
                </div>
              </div>

              <aside
                className={[
                  "relative z-20 order-2 mx-auto flex w-full flex-col items-center justify-center overflow-visible",
                  useStickyScrub
                    ? "max-w-[11rem] shrink-0"
                    : "max-w-[16rem] sm:max-w-[18rem] lg:max-w-none",
                ].join(" ")}
              >
                {isCompact ? (
                  <OrbitStack
                    labels={iconCloudLabels}
                    highlightedLabels={highlightedLabels}
                    size={useStickyScrub ? 148 : 210}
                  />
                ) : (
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
                      <div className="rounded-full border border-white/10 bg-[rgba(10,10,12,0.72)] p-2 backdrop-blur-xl">
                        {isStageInView ? (
                          <IconCloud
                            size={300}
                            icons={iconCloudNodes}
                            iconLabels={iconCloudLabels}
                            highlightedLabels={highlightedLabels}
                            className="h-[15.5rem] w-[15.5rem] rounded-full xl:h-[17rem] xl:w-[17rem]"
                          />
                        ) : (
                          <div className="h-[15.5rem] w-[15.5rem] rounded-full bg-white/5" />
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <p
                  className={[
                    "section-subtle text-center uppercase tracking-[0.16em]",
                    useStickyScrub
                      ? "mt-1.5 text-[0.6rem]"
                      : "mt-3 text-[0.65rem] lg:mt-5 lg:text-[0.7rem]",
                  ].join(" ")}
                >
                  Orbit stack
                </p>
                <p
                  ref={titleRef}
                  key={activeSkill.title}
                  className={[
                    "section-title mt-0.5 max-w-[16rem] text-center font-cabinet font-semibold tracking-tight",
                    useStickyScrub ? "text-base" : "text-lg sm:text-xl md:text-2xl",
                  ].join(" ")}
                >
                  {activeSkill.title}
                </p>
              </aside>
            </div>

            <div className="shrink-0">
              <div className="h-px w-full overflow-hidden rounded-full bg-white/10">
                <div
                  ref={progressRef}
                  className="h-full w-full origin-left scale-x-0 bg-[var(--token-color-surface-light)] transition-transform duration-300 ease-out"
                />
              </div>
              <ul className={["flex gap-1.5", useStickyScrub ? "mt-2" : "mt-3 sm:mt-4 sm:gap-2"].join(" ")}>
                {skillCards.map((skill, index) => (
                  <li
                    key={skill.title}
                    className={[
                      "h-1.5 rounded-full transition-all",
                      activeIndex === index
                        ? "w-6 bg-[var(--token-color-surface-light)] sm:w-8"
                        : "w-1.5 bg-white/25",
                    ].join(" ")}
                    aria-hidden="true"
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsScrollSection;
