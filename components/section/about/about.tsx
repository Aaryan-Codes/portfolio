"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

const AboutSection = () => {
  return (
    <section id="about" className="portfolio-shell theme-default relative py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-start">
        <motion.h2
          {...fadeInUp}
          className="section-title font-cabinet text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold tracking-tight"
        >
          Who I Am
        </motion.h2>

        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.12 }}
          className="card-surface-light theme-inverse space-y-6 p-8 text-base leading-relaxed md:p-10 md:text-lg"
        >
          <p className="section-copy">
            Software Development Engineer building telemetry platforms, realtime systems, and
            AI-assisted product workflows across aerospace and full stack environments.
          </p>
          <p className="section-copy">
            Experience at Sarla Aviation, Okulo Aerospace, and Discover Digital spanning dashboards,
            marketplaces, and production-grade web applications.
          </p>
          <p className="section-copy">
            Stack spans TypeScript, Python, React, Next.js, FastAPI, PostgreSQL, MongoDB, AWS, GCP,
            Docker, and desktop tooling with Tauri and PyQt5.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
