"use client";

import { useEffect, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";

type PaperShadersProps = {
  className?: string;
};

export default function PaperShaders({ className = "" }: PaperShadersProps) {
  const [useShader, setUseShader] = useState(false);

  useEffect(() => {
    const compact = window.matchMedia("(max-width: 1023px)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData =
      "connection" in navigator &&
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
        ?.saveData;

    // MeshGradient is expensive on phones — keep a CSS atmosphere there instead
    setUseShader(!compact && !reduceMotion && !saveData);
  }, []);

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#050505] ${className}`}>
      {/* Always-on CSS atmosphere (visible even if WebGL fails) */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 90% 70% at 12% 10%, rgba(241, 237, 228, 0.22), transparent 58%),
            radial-gradient(ellipse 75% 55% at 88% 8%, rgba(140, 140, 150, 0.32), transparent 52%),
            radial-gradient(ellipse 65% 50% at 72% 82%, rgba(70, 70, 78, 0.6), transparent 55%),
            linear-gradient(165deg, #0c0c0e 0%, #070708 48%, #0b0b0d 100%)
          `,
        }}
      />
      <div
        aria-hidden
        className="mobile-aurora absolute -left-[20%] top-[-8%] h-[58%] w-[78%] rounded-full opacity-90 blur-3xl md:opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(236,232,223,0.34) 0%, transparent 68%)",
        }}
      />
      <div
        aria-hidden
        className="mobile-aurora-delayed absolute -right-[18%] bottom-[-8%] h-[50%] w-[68%] rounded-full opacity-85 blur-3xl md:opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(150,150,160,0.38) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="mobile-aurora absolute left-[30%] top-[40%] h-[36%] w-[50%] rounded-full opacity-70 blur-3xl md:opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(200,198,190,0.18) 0%, transparent 70%)",
        }}
      />

      {useShader ? (
        <MeshGradient
          className="absolute inset-0 h-full w-full scale-[1.08]"
          colors={["#040404", "#111214", "#3a3a40", "#f1ede4"]}
          speed={0.9}
          distortion={1.05}
          swirl={1.12}
          grainOverlay={0.18}
        />
      ) : null}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(0,0,0,0.08)_78%,rgba(0,0,0,0.28)_100%)]" />
    </div>
  );
}
