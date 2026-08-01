"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/experience";
import { fadeInUp } from "@/lib/animations";

const TimelineSection = () => {
  return (
    <section id="experience" className="portfolio-shell theme-default py-24 md:py-32">
      <motion.h2
        {...fadeInUp}
        className="section-title font-cabinet text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold tracking-tight"
      >
        Experience
      </motion.h2>

      <div className="relative mt-12 border-l border-white/15 pl-8 md:mt-16 md:pl-10">
        {experience.map((item, index) => (
          <motion.article
            key={item.company}
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: index * 0.08 }}
            className={[
              "relative mb-6 rounded-[1.75rem] p-6 last:mb-0 md:p-8",
              index % 2 === 0 ? "card-surface theme-default" : "card-surface-light theme-inverse",
            ].join(" ")}
          >
            <span className="absolute -left-[2.55rem] top-7 block h-3 w-3 rounded-full border border-white/30 bg-white/25 md:-left-[2.85rem]" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="section-subtle text-xs uppercase tracking-[0.14em]">{item.period}</p>
              {item.location ? (
                <p className="section-subtle text-xs uppercase tracking-[0.12em]">{item.location}</p>
              ) : null}
            </div>
            <h3 className="section-title mt-2 font-cabinet text-2xl">{item.company}</h3>
            <p className="section-copy">{item.role}</p>
            <p className="section-copy mt-3 max-w-3xl">{item.summary}</p>
            {item.highlights?.length ? (
              <ul className="section-copy mt-4 space-y-2 text-sm">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-2 block h-1 w-1 shrink-0 rounded-full bg-current opacity-50" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default TimelineSection;
