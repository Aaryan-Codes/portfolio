"use client";

import PaperShaders from "@/components/section/background/paper-shader";
import AboutSection from "@/components/section/about/about";
import BrandProgressBadge from "@/components/brand-progress-badge";
import ContactSection from "@/components/section/contact/contact";
import HeroSection from "@/components/section/hero/hero";
import MetricsSection from "@/components/section/metrics/metrics";
import ProjectsSection from "@/components/section/projects/projects";
import ResumeSection from "@/components/section/resume/resume";
import SkillsScrollSection from "@/components/section/skills-scroll/skills-scroll";
import TimelineSection from "@/components/section/timeline/timeline";
import SiteHeader from "@/components/site-header";
import { PortfolioScrollProvider } from "@/components/chapters/scroll-context";

export default function Home() {
  return (
    <PortfolioScrollProvider>
      <main className="relative min-h-screen w-full overflow-x-clip">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
          <PaperShaders className="h-full w-full" />
        </div>

        <div className="relative z-10">
          <SiteHeader />
          <BrandProgressBadge />

          <div className="pt-4">
            <HeroSection />
            <AboutSection />
            <SkillsScrollSection />
            <ProjectsSection />
            <TimelineSection />
            <MetricsSection />
            <ResumeSection />
            <ContactSection />
          </div>
        </div>
      </main>
    </PortfolioScrollProvider>
  );
}
