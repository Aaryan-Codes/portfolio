"use client";

import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import { SpinningText } from "@/components/ui/spinning-text";

export default function BrandProgressBadge() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.18,
  });
  const [progressValue, setProgressValue] = useState("0");

  useMotionValueEvent(progress, "change", (value) => {
    setProgressValue(`${Math.round(Math.max(0, Math.min(1, value)) * 100)}`);
  });

  return (
    <div className="pointer-events-none fixed bottom-5 left-5 z-40 hidden md:block">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-[rgba(14,14,16,0.72)] shadow-[0_26px_70px_-34px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
        <SpinningText
          radius={4.65}
          duration={16}
          className="absolute inset-0 text-[0.5rem] uppercase tracking-[0.16em] text-zinc-400"
        >
          {"Aaryan Singh • Portfolio • "}
        </SpinningText>
        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[0.7rem] font-medium text-white">
          <span className="tabular-nums">{progressValue}%</span>
        </div>
      </div>
    </div>
  );
}
