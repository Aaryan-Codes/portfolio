"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

const AboutSection = () => {
  return (
    <section id="about" className="portfolio-shell theme-default relative py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-start">
        <motion.h2
          {...fadeInUp}
          className="section-title font-cabinet text-4xl font-semibold tracking-tight md:text-6xl"
        >
          Who I Am
        </motion.h2>

        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.12 }}
          className="card-surface-light theme-inverse space-y-6 p-8 text-base leading-relaxed md:p-10 md:text-lg"
        >
          <p className="section-copy">
            Engineer focused on building products that merge design, speed, and scale.
          </p>
          <p className="section-copy">
            Experience across aerospace systems, analytics platforms, AI workflows, and full stack development.
          </p>
          <p className="section-copy">
            Worked with Next.js, FastAPI, MongoDB, Docker, cloud systems, and data-intensive applications.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
