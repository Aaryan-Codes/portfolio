"use client";

import { motion } from "framer-motion";
import ButtonLink from "@/components/ui/button-link";
import { fadeInUp } from "@/lib/animations";

const ResumeSection = () => {
  return (
    <section id="resume" className="portfolio-shell py-24 md:py-32">
      <motion.article
        {...fadeInUp}
        className="card-surface-light theme-inverse relative overflow-hidden p-8 md:p-12"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-black/8 blur-3xl" />
        <p className="section-label">Resume</p>
        <h2 className="section-title mt-4 font-cabinet text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold tracking-tight">
          Want the full story?
        </h2>
        <p className="section-copy mt-4 max-w-2xl md:text-lg">
          Download the complete profile with projects, systems experience, and technical depth.
        </p>
        <ButtonLink href="/aaryan-resume.pdf" variant="inverse" className="mt-8" download>
          Download Resume
        </ButtonLink>
      </motion.article>
    </section>
  );
};

export default ResumeSection;
