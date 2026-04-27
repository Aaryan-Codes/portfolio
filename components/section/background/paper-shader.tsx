"use client"

import { MeshGradient } from "@paper-design/shaders-react"

type PaperShadersProps = {
  className?: string
}

export default function PaperShaders({ className = "" }: PaperShadersProps) {
  const speed = 0.9

  return (
    <div className={`w-full h-full bg-black relative overflow-hidden ${className}`}>
      <MeshGradient
        className="absolute inset-0 h-full w-full scale-[1.08]"
        colors={["#040404", "#111214", "#3a3a40", "#f1ede4"]}
        speed={speed}
        distortion={1.05}
        swirl={1.12}
        grainOverlay={0.18}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_24%,rgba(0,0,0,0.18)_74%,rgba(0,0,0,0.5)_100%)]" />
    </div>
  )
}
