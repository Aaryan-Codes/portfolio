"use client";

import { motion } from "framer-motion";
import ButtonLink from "@/components/ui/button-link";
import { projects } from "@/data/projects";
import { TechIcon } from "@/lib/tech-icons";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const ProjectsSection = () => {
  return (
    <section id="projects" className="portfolio-shell theme-default py-24 md:py-32">
      <motion.div {...fadeInUp}>
        <p className="section-label">Selected work</p>
        <h2 className="section-title mt-3 font-cabinet text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold tracking-tight">
          Selected Projects
        </h2>
      </motion.div>

      <motion.div {...staggerContainer} className="mt-10 grid gap-7 md:mt-14">
        {projects.map((project, index) => {
          const lightCard = index % 2 === 1;

          return (
            <motion.article
              key={project.title}
              {...fadeInUp}
              className={[
                "p-7 md:p-10",
                lightCard ? "card-surface-light theme-inverse" : "card-surface theme-default",
              ].join(" ")}
            >
              <h3 className="section-title font-cabinet text-[clamp(1.5rem,3vw,2.25rem)]">
                {project.title}
              </h3>
              <p className="section-copy mt-5 max-w-3xl md:text-lg">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item.label}
                    className="skill-chip inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs uppercase tracking-[0.14em]"
                  >
                    <TechIcon label={item.label} className="h-3.5 w-3.5" />
                    {item.label}
                  </li>
                ))}
              </ul>
              <ul className="section-copy mt-7 space-y-2">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <ButtonLink
                href={project.href}
                variant={lightCard ? "soft" : "secondary"}
                className="mt-8"
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.ctaLabel}
              </ButtonLink>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
