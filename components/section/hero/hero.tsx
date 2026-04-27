"use client";

import { motion } from "framer-motion";
import ButtonLink from "@/components/ui/button-link";

const HeroSection = () => {
  const marquee = ["Full Stack", "Systems", "Motion", "Scalable"];

  return (
    <section id="hero" className="portfolio-shell relative flex min-h-screen items-center py-28 md:py-32">
      <div className="theme-default max-w-5xl">
        

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.76, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
          className="section-title mt-6 max-w-4xl font-cabinet text-5xl font-semibold tracking-tight sm:text-7xl md:text-[6.6rem] md:leading-[0.96]"
        >
          Crafting fast systems and beautiful digital experiences.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="section-copy mt-6 max-w-2xl text-lg md:text-xl"
        >
          Full Stack Engineer building performant products, immersive interfaces, and scalable
          systems across aerospace analytics, AI workflows, and design-driven web experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.64, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <ButtonLink href="#work" variant="primary">
            View Work
          </ButtonLink>
          <ButtonLink href="#resume" variant="secondary">
            Resume
          </ButtonLink>
          <ButtonLink href="#contact" variant="ghost">
            Contact
          </ButtonLink>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-14 flex flex-wrap gap-3"
        >
          {marquee.map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.16em] text-zinc-300 backdrop-blur-xl"
            >
              {item}
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="section-subtle mt-16 inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em]"
        >
          <span className="block h-px w-12 bg-white/20" />
          Scroll to explore
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
