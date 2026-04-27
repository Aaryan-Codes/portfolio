"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { TechIcon } from "@/lib/tech-icons";
import { IconCloud } from "@/components/ui/icon-cloud";
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-based-velocity";
import { skillCards } from "@/data/skills";

const iconCloudNodes = Array.from(
  new Set(skillCards.flatMap((skill) => skill.iconKeys)),
).map((label) => <TechIcon key={label} label={label} className="h-10 w-10" />);

const velocityTerms = skillCards.map((skill) => skill.title);

export default function SkillsScene() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  const cloudShift = useTransform(smoothVelocity, [-2400, 2400], [-12, 12]);
  const cloudOpacity = useTransform(
    smoothVelocity,
    [-2400, 0, 2400],
    [0.75, 0.95, 0.75],
  );

  return (
    <div className="grid gap-10 pb-12 pt-14">
      <div className="flex w-full justify-between items-center">
        <div>
          <p className="section-label">Systems-first toolkit</p>
        <h2 className="section-title mt-4 font-cabinet text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Skills in Motion
        </h2>
        <p className="section-copy mt-5 max-w-2xl text-base leading-7 sm:text-lg">
          A continuous technical canvas spanning product interfaces, backend
          architecture, performance tuning, and applied AI workflows.
        </p>
        </div>
        
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : cloudShift,
            opacity: prefersReducedMotion ? 1 : cloudOpacity,
          }}
          className="relative flex h-72 w-72 items-center justify-center rounded-full border border-white/10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_60%)] sm:h-80 sm:w-80"
        >
          <div className="relative rounded-full border border-white/10 bg-[rgba(12,12,14,0.72)] shadow-[0_25px_80px_-36px_rgba(0,0,0,0.88)] backdrop-blur-2xl">
            <IconCloud
              size={320}
              icons={iconCloudNodes}
              className="h-62 w-62 rounded-full opacity-95 sm:h-68 sm:w-68"
            />
          </div>
        </motion.div>
      </div>

      <div className="flex flex-col items-center gap-8">
        <div className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-white/2 p-6 backdrop-blur-xl">
          <ScrollVelocityContainer className="space-y-3">
            <ScrollVelocityRow baseVelocity={2.4} direction={1}>
              <div className="mr-5 flex items-center gap-4 text-sm uppercase tracking-[0.16em] text-zinc-300">
                {velocityTerms.map((term) => (
                  <span key={term} className="whitespace-nowrap">
                    {term}
                  </span>
                ))}
              </div>
            </ScrollVelocityRow>
            <ScrollVelocityRow baseVelocity={2.1} direction={-1}>
              <div className="mr-5 flex items-center gap-4 text-sm uppercase tracking-[0.16em] text-zinc-500">
                {velocityTerms
                  .slice()
                  .reverse()
                  .map((term) => (
                    <span key={term} className="whitespace-nowrap">
                      {term}
                    </span>
                  ))}
              </div>
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
        </div>
      </div>
    </div>
  );
}
