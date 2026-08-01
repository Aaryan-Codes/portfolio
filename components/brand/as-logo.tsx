"use client";

import { useEffect, useRef } from "react";
import { animate, createDrawable, createTimeline } from "animejs";
import { cn } from "@/lib/utils";

type AsLogoProps = {
  className?: string;
  animated?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  inverse?: boolean;
  /** When false, renders only the AS mark — no decorative rings. */
  orbit?: boolean;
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
  orbit = true,
}: AsLogoProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const stroke = inverse ? "currentColor" : "currentColor";

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !animated) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mark = svg.querySelector<SVGGElement>("[data-as-mark]");
    const orbitEl = svg.querySelector<SVGCircleElement>("[data-as-orbit]");
    const paths = svg.querySelectorAll<SVGPathElement>("[data-as-stroke]");

    if (orbitEl) {
      orbitEl.style.strokeDasharray = "6 10";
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

    const spin = orbitEl
      ? animate(orbitEl, {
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
      {orbit ? (
        <>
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
        </>
      ) : null}
      <g data-as-mark style={{ transformOrigin: "32px 32px" }}>
        {/* A — geometric, slightly condensed */}
        <path
          data-as-stroke
          d="M19 45.5 L32 15 L45 45.5"
          stroke={stroke}
          strokeWidth="2.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          data-as-stroke
          d="M25 33.5 H39"
          stroke={stroke}
          strokeWidth="2.55"
          strokeLinecap="round"
        />
        {/* S — tighter companion stroke, optically balanced to the A */}
        <path
          data-as-stroke
          d="M39.5 20.5 C47.2 20.5 47.2 29 40 30.2 C32.8 31.4 33 40 42.2 40.5"
          stroke={stroke}
          strokeWidth="2.55"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
