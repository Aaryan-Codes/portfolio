"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { aboutFocuses, aboutStory } from "@/data/about";
import { chapterById } from "@/lib/chapters";
import { fadeInUp } from "@/lib/animations";

const easeOut = [0.2, 0.8, 0.2, 1] as const;

const storyContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.06,
    },
  },
};

const storyItem = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: easeOut },
  },
};

const AboutSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(aboutFocuses[0].id);
  const activeFocus = aboutFocuses.find((item) => item.id === activeId) ?? aboutFocuses[0];
  const chapter = chapterById.about;

  const vignetteTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: easeOut };

  return (
    <section id="about" className="portfolio-shell theme-default relative py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] md:items-start md:gap-16">
        <motion.div
          {...(shouldReduceMotion ? {} : fadeInUp)}
          className="md:sticky md:top-28"
        >
          <p className="section-label">
            {chapter.shortLabel} / {chapter.label}
          </p>
          <h2 className="section-title mt-3 font-cabinet text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-tight">
            Who I Am
          </h2>
        </motion.div>

        <div className="min-w-0 space-y-8 md:space-y-10">
          <motion.div
            className="space-y-5 md:space-y-6"
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "show"}
            viewport={{ once: true, amount: 0.25 }}
            variants={shouldReduceMotion ? undefined : storyContainer}
          >
            {aboutStory.paragraphs.map((paragraph) => (
              <motion.p
                key={paragraph}
                variants={shouldReduceMotion ? undefined : storyItem}
                className="section-copy max-w-[38rem] text-[clamp(1.05rem,2vw,1.25rem)] leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}
            <motion.p
              variants={shouldReduceMotion ? undefined : storyItem}
              className="section-title max-w-[34rem] font-cabinet text-[clamp(1.2rem,2.4vw,1.55rem)] font-semibold leading-snug tracking-tight"
            >
              {aboutStory.closer}
            </motion.p>
          </motion.div>

          <motion.div
            {...(shouldReduceMotion ? {} : fadeInUp)}
            transition={
              shouldReduceMotion ? undefined : { ...fadeInUp.transition, delay: 0.08 }
            }
            className="space-y-4"
          >
            <p className="section-subtle text-xs uppercase tracking-[0.16em]">
              Explore a focus
            </p>

            <div
              role="group"
              aria-label="Focus areas"
              className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible"
            >
              {aboutFocuses.map((focus) => {
                const isActive = focus.id === activeId;

                return (
                  <button
                    key={focus.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(focus.id)}
                    className={[
                      "skill-chip shrink-0 rounded-full px-3.5 py-2 text-xs uppercase tracking-[0.14em] transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50",
                      "active:scale-[0.98]",
                      isActive
                        ? "border-white/35 bg-white/15 text-white"
                        : "hover:border-white/20 hover:bg-white/10",
                    ].join(" ")}
                  >
                    {focus.label}
                  </button>
                );
              })}
            </div>

            <div
              className="card-surface-light theme-inverse relative overflow-hidden p-6 md:p-8"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeFocus.id}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 12, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={vignetteTransition}
                >
                  <h3 className="section-title font-cabinet text-[clamp(1.35rem,2.8vw,1.85rem)] font-semibold tracking-tight">
                    {activeFocus.title}
                  </h3>
                  <p className="section-copy mt-3 max-w-[36rem] text-base leading-relaxed md:text-lg">
                    {activeFocus.body}
                  </p>
                  {activeFocus.tags?.length ? (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {activeFocus.tags.map((tag) => (
                        <li
                          key={tag}
                          className="skill-chip inline-flex items-center rounded-full px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.14em]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
