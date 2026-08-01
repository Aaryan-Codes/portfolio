"use client";

import { useEffect, useRef } from "react";
import { animate, createDrawable, createTimeline } from "animejs";
import { cn } from "@/lib/utils";

type AsLogoProps = {
  className?: string;
  animated?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  inverse?: boolean;
};

const sizeMap = {
  sm: "h-8 w-8",
  md: "h-11 w-11",
  lg: "h-16 w-16",
  xl: "h-24 w-24",
};

export default function AsLogo({
  className,
  animated = true,
  size = "md",
  inverse = false,
}: AsLogoProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const stroke = inverse ? "currentColor" : "currentColor";

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !animated) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mark = svg.querySelector<SVGGElement>("[data-as-mark]");
    const orbit = svg.querySelector<SVGCircleElement>("[data-as-orbit]");
    const paths = svg.querySelectorAll<SVGPathElement>("[data-as-stroke]");

    if (orbit) {
      orbit.style.strokeDasharray = "6 10";
    }

    const drawable = createDrawable(paths);
    const tl = createTimeline({ defaults: { ease: "inOut(2)" } });

    tl.add(drawable, {
      draw: ["0 0", "0 1"],
      duration: 1100,
    });

    if (mark) {
      tl.add(
        mark,
        {
          scale: [0.92, 1],
          duration: 700,
          ease: "out(3)",
        },
        "<<",
      );
    }

    const breathe = mark
      ? animate(mark, {
          scale: [1, 1.035, 1],
          duration: 4200,
          ease: "inOutSine",
          loop: true,
          delay: 900,
        })
      : null;

    const spin = orbit
      ? animate(orbit, {
          rotate: "1turn",
          duration: 14000,
          ease: "linear",
          loop: true,
        })
      : null;

    return () => {
      tl.revert();
      breathe?.revert();
      spin?.revert();
    };
  }, [animated]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Aaryan Singh monogram"
      className={cn(sizeMap[size], "text-[var(--token-color-surface-light)]", className)}
      fill="none"
    >
      <circle
        data-as-orbit
        cx="32"
        cy="32"
        r="29"
        stroke={stroke}
        strokeWidth="1"
        opacity="0.35"
        style={{ transformOrigin: "32px 32px" }}
      />
      <circle cx="32" cy="32" r="24.5" stroke={stroke} strokeWidth="1" opacity="0.18" />
      <g data-as-mark style={{ transformOrigin: "32px 32px" }}>
        <path
          data-as-stroke
          d="M18 46 L32 14 L46 46"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          data-as-stroke
          d="M24.5 34 H39.5"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          data-as-stroke
          d="M40 22 C48 22 48 30 40 31 C32 32 32 40 42 40"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
