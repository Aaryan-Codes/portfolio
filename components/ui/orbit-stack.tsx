"use client";

import { useEffect, useMemo, useState } from "react";
import { TechIcon } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

type OrbitStackProps = {
  labels: string[];
  highlightedLabels?: string[];
  className?: string;
  /** Visual diameter in px for layout */
  size?: number;
};

/**
 * Lightweight CSS orbit for mobile / reduced-motion.
 * Avoids canvas + renderToString which often fail silently on iOS Safari.
 */
export default function OrbitStack({
  labels,
  highlightedLabels = [],
  className,
  size = 220,
}: OrbitStackProps) {
  const [spinning, setSpinning] = useState(true);
  const highlight = useMemo(() => new Set(highlightedLabels), [highlightedLabels]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSpinning(!reduce);
  }, []);

  const items = useMemo(() => {
    const list = labels.slice(0, 14);
    const radius = size * 0.36;
    return list.map((label, index) => {
      const angle = (Math.PI * 2 * index) / list.length - Math.PI / 2;
      return {
        label,
        x: Math.round(Math.cos(angle) * radius * 10) / 10,
        y: Math.round(Math.sin(angle) * radius * 10) / 10,
      };
    });
  }, [labels, size]);

  return (
    <div
      className={cn("relative mx-auto shrink-0", className)}
      style={{ width: size, height: size }}
      data-orbit-stack
      aria-hidden
    >
      <div className="absolute inset-0 rounded-full border border-white/20" />
      <div className="absolute inset-[10%] rounded-full border border-dashed border-white/30" />
      <div className="absolute inset-[22%] rounded-full border border-white/12 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)]" />

      <div className={cn("absolute inset-0", spinning && "orbit-spin")}>
        {items.map(({ label, x, y }) => {
          const active = highlight.size === 0 || highlight.has(label);
          return (
            <div
              key={label}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
              }}
            >
              <div className={cn(spinning && "orbit-spin-counter")}>
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-[opacity,transform,background-color,border-color] duration-300",
                    active
                      ? "scale-110 border-white/35 bg-white/18 text-[#ece8df]"
                      : "scale-90 border-white/12 bg-black/50 text-zinc-500 opacity-50",
                  )}
                >
                  <TechIcon label={label} className="h-4 w-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
