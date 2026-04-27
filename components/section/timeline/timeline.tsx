"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/experience";
import { fadeInUp } from "@/lib/animations";

const TimelineSection = () => {
  return (
    <section id="experience" className="portfolio-shell theme-default py-24 md:py-32">
      <motion.h2
        {...fadeInUp}
        className="section-title font-cabinet text-4xl font-semibold tracking-tight md:text-6xl"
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
            <p className="section-subtle text-xs uppercase tracking-[0.14em]">{item.period}</p>
            <h3 className="section-title mt-2 font-cabinet text-2xl">{item.company}</h3>
            <p className="section-copy">{item.role}</p>
            <p className="section-copy mt-3 max-w-3xl">{item.summary}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default TimelineSection;
