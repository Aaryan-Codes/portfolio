"use client";

import { usePortfolioScroll } from "@/components/chapters/scroll-context";

const RING = 100;
const STROKE = 1.85;
const RADIUS = 43.5;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function BrandProgressBadge() {
  const { progress } = usePortfolioScroll();
  const clamped = Math.max(0, Math.min(1, progress));
  const progressValue = Math.round(clamped * 100);
  const dashOffset = CIRCUMFERENCE * (1 - clamped);

  const tipAngle = clamped * 360 - 90;
  const tipRad = (tipAngle * Math.PI) / 180;
  const tipX = RING / 2 + RADIUS * Math.cos(tipRad);
  const tipY = RING / 2 + RADIUS * Math.sin(tipRad);
  const showTip = clamped > 0.015 && clamped < 0.992;

  return (
    <div className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 hidden sm:left-[max(1rem,env(safe-area-inset-left))] sm:right-auto md:block">
      <div
        className="relative flex h-[5.25rem] w-[5.25rem] items-center justify-center md:h-[6rem] md:w-[6rem]"
        role="status"
        aria-label={`Scroll progress ${progressValue} percent`}
      >
        {/* Disc */}
        <div
          aria-hidden
          className="absolute inset-[7%] rounded-full border border-white/[0.09] bg-[rgba(6,6,8,0.7)] shadow-[0_32px_72px_-28px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
        />
        <div
          aria-hidden
          className="absolute inset-[7%] rounded-full bg-[radial-gradient(circle_at_30%_24%,rgba(245,241,232,0.16),transparent_46%)]"
        />

        <svg
          aria-hidden
          viewBox={`0 0 ${RING} ${RING}`}
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="as-progress-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b8b2a6" />
              <stop offset="40%" stopColor="#f5f1e8" />
              <stop offset="100%" stopColor="#ece8df" />
            </linearGradient>
            <filter id="as-tip-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="1.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle
            cx={RING / 2}
            cy={RING / 2}
            r={RADIUS}
            fill="none"
            stroke="rgb(255 255 255 / 0.14)"
            strokeWidth={STROKE}
          />

          <circle
            cx={RING / 2}
            cy={RING / 2}
            r={RADIUS}
            fill="none"
            stroke="url(#as-progress-stroke)"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-300 motion-safe:ease-out"
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "50% 50%",
            }}
          />

          {showTip ? (
            <g filter="url(#as-tip-glow)">
              <circle cx={tipX} cy={tipY} r={2.35} fill="#f7f3ea" />
            </g>
          ) : null}
        </svg>

        {/* Editorial monogram — Cabinet Grotesk, tightly set */}
        <span
          aria-hidden
          className="relative z-10 select-none font-cabinet text-[1.55rem] font-bold leading-none tracking-[-0.04em] text-[var(--token-color-surface-light)] md:text-[1.85rem]"
        >
          AS
        </span>
      </div>

      <p
        aria-hidden
        className="mt-1.5 text-center font-cabinet text-[0.58rem] font-medium tracking-[0.3em] text-[var(--token-color-surface-light)]/38 tabular-nums"
      >
        {String(progressValue).padStart(2, "0")}
      </p>
    </div>
  );
}
