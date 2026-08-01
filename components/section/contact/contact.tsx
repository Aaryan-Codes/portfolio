"use client";

import { motion } from "framer-motion";
import AsLogo from "@/components/brand/as-logo";
import ButtonLink from "@/components/ui/button-link";
import { fadeInUp } from "@/lib/animations";

const links = [
  { label: "Email", href: "mailto:hiaaryansingh@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aaryan-s1ngh/" },
  { label: "GitHub", href: "https://github.com/Aaryan-Codes" },
];

const ContactSection = () => {
  return (
    <footer id="contact" className="portfolio-shell theme-default pb-20 pt-24 md:pt-32">
      <motion.div {...fadeInUp} className="border-t border-white/10 pt-10 md:pt-14">
        <AsLogo size="md" className="mb-6 h-12 w-12" />
        <p className="section-label">Contact</p>
        <h2 className="section-title mt-4 font-cabinet text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold tracking-tight">
          Let&apos;s build something exceptional.
        </h2>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {links.map((item) => (
            <ButtonLink
              key={item.label}
              href={item.href}
              variant="ghost"
              className="min-h-0 px-0 py-0 text-sm"
            >
              {item.label}
            </ButtonLink>
          ))}
        </div>
      </motion.div>
    </footer>
  );
};

export default ContactSection;
