"use client";

import AsLogo from "@/components/brand/as-logo";
import { usePortfolioScroll } from "@/components/chapters/scroll-context";

export default function BrandProgressBadge() {
  const { progress } = usePortfolioScroll();
  const progressValue = Math.round(Math.max(0, Math.min(1, progress)) * 100);

  return (
    <div className="pointer-events-none fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40">
      <div className="relative flex h-[4.75rem] w-[4.75rem] items-center justify-center rounded-full border border-white/10 bg-[rgba(14,14,16,0.72)] shadow-[0_26px_70px_-34px_rgba(0,0,0,0.85)] backdrop-blur-2xl md:h-24 md:w-24">
        <AsLogo size="lg" className="absolute inset-0 m-auto h-[4.25rem] w-[4.25rem] opacity-90 md:h-[5.25rem] md:w-[5.25rem]" />
        <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[rgba(8,8,10,0.82)] text-[0.65rem] font-medium text-white md:h-12 md:w-12 md:text-[0.7rem]">
          <span className="tabular-nums">{progressValue}%</span>
        </div>
      </div>
    </div>
  );
}
