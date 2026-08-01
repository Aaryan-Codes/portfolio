"use client"

import React, { useEffect, useMemo, useRef } from "react"
import { renderToString } from "react-dom/server"

interface Icon {
  x: number
  y: number
  z: number
  scale: number
  opacity: number
  id: number
}

interface IconCloudProps {
  icons?: React.ReactNode[]
  images?: string[]
  /** Labels parallel to `icons`, used for highlight matching */
  iconLabels?: string[]
  /** Labels that should glow / scale up on the sphere */
  highlightedLabels?: string[]
  className?: string
  size?: number
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export function IconCloud({
  icons,
  images,
  iconLabels = [],
  highlightedLabels = [],
  className,
  size = 320,
}: IconCloudProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isDraggingRef = useRef(false)
  const lastMousePosRef = useRef({ x: 0, y: 0 })
  const mousePosRef = useRef({ x: size / 2, y: size / 2 })
  const targetRotationRef = useRef<{
    x: number
    y: number
    startX: number
    startY: number
    distance: number
    startTime: number
    duration: number
  } | null>(null)
  const animationFrameRef = useRef<number>(0)
  const rotationRef = useRef({ x: 0.42, y: 0.65 })
  const iconCanvasesRef = useRef<HTMLCanvasElement[]>([])
  const imagesLoadedRef = useRef<boolean[]>([])
  const isInViewRef = useRef(true)
  const isPageVisibleRef = useRef(true)
  const prefersReducedMotionRef = useRef(false)
  const resumeAnimationRef = useRef<(() => void) | null>(null)
  const highlightedSetRef = useRef<Set<string>>(new Set())
  const iconLabelsRef = useRef<string[]>(iconLabels)

  useEffect(() => {
    highlightedSetRef.current = new Set(highlightedLabels)
  }, [highlightedLabels])

  useEffect(() => {
    iconLabelsRef.current = iconLabels
  }, [iconLabels])
  const iconPositions = useMemo(() => {
    const items = icons ?? images ?? []
    const nextIcons: Icon[] = []
    const numIcons = items.length || 20

    const offset = 2 / numIcons
    const increment = Math.PI * (3 - Math.sqrt(5))
    // Slightly larger sphere radius so icons feel less congested
    const radius = 118

    for (let i = 0; i < numIcons; i++) {
      const y = i * offset - 1 + offset / 2
      const r = Math.sqrt(1 - y * y)
      const phi = i * increment

      const x = Math.cos(phi) * r
      const z = Math.sin(phi) * r

      nextIcons.push({
        x: x * radius,
        y: y * radius,
        z: z * radius,
        scale: 1,
        opacity: 1,
        id: i,
      })
    }

    return nextIcons
  }, [icons, images])

  // Create icon canvases once when icons/images change
  useEffect(() => {
    if (!icons && !images) return

    const items = icons ?? images ?? []
    imagesLoadedRef.current = new Array(items.length).fill(false)

    const newIconCanvases = items.map((item, index) => {
      const offscreen = document.createElement("canvas")
      offscreen.width = 40
      offscreen.height = 40
      const offCtx = offscreen.getContext("2d")

      if (offCtx) {
        if (images) {
          // Handle image URLs directly
          const img = new Image()
          img.crossOrigin = "anonymous"
          img.src = items[index] as string
          img.onload = () => {
            offCtx.clearRect(0, 0, offscreen.width, offscreen.height)

            // Create circular clipping path
            offCtx.beginPath()
            offCtx.arc(20, 20, 20, 0, Math.PI * 2)
            offCtx.closePath()
            offCtx.clip()

            // Draw the image
            offCtx.drawImage(img, 0, 0, 40, 40)

            imagesLoadedRef.current[index] = true
          }
        } else {
          // Handle SVG icons
          const svgString = renderToString(item as React.ReactElement);
          const img = new Image();
          img.src = "data:image/svg+xml;base64," + btoa(svgString);
          img.onload = () => {
            offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
            offCtx.drawImage(img, 0, 0, 40, 40);
            imagesLoadedRef.current[index] = true;
          };
        }
      }
      return offscreen
    })

    iconCanvasesRef.current = newIconCanvases
  }, [icons, images])

  // Handle mouse events
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect || !canvasRef.current) return

    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvasRef.current.getContext("2d")
    if (!ctx) return

    iconPositions.forEach((icon) => {
      const cosX = Math.cos(rotationRef.current.x)
      const sinX = Math.sin(rotationRef.current.x)
      const cosY = Math.cos(rotationRef.current.y)
      const sinY = Math.sin(rotationRef.current.y)

      const rotatedX = icon.x * cosY - icon.z * sinY
      const rotatedZ = icon.x * sinY + icon.z * cosY
      const rotatedY = icon.y * cosX + rotatedZ * sinX

      const screenX = canvasRef.current!.width / 2 + rotatedX
      const screenY = canvasRef.current!.height / 2 + rotatedY

      const scale = (rotatedZ + 200) / 300
      const radius = 20 * scale
      const dx = x - screenX
      const dy = y - screenY

      if (dx * dx + dy * dy < radius * radius) {
        const targetX = -Math.atan2(
          icon.y,
          Math.sqrt(icon.x * icon.x + icon.z * icon.z)
        )
        const targetY = Math.atan2(icon.x, icon.z)

        const currentX = rotationRef.current.x
        const currentY = rotationRef.current.y
        const distance = Math.sqrt(
          Math.pow(targetX - currentX, 2) + Math.pow(targetY - currentY, 2)
        )

        const duration = Math.min(2000, Math.max(800, distance * 1000))

        targetRotationRef.current = {
          x: targetX,
          y: targetY,
          startX: currentX,
          startY: currentY,
          distance,
          startTime: performance.now(),
          duration,
        }
        return
      }
    })

    isDraggingRef.current = true
    lastMousePosRef.current = { x: e.clientX, y: e.clientY }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (rect) {
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      mousePosRef.current = { x, y }
    }

    if (isDraggingRef.current) {
      const deltaX = e.clientX - lastMousePosRef.current.x
      const deltaY = e.clientY - lastMousePosRef.current.y

      rotationRef.current = {
        x: rotationRef.current.x + deltaY * 0.002,
        y: rotationRef.current.y + deltaX * 0.002,
      }

      lastMousePosRef.current = { x: e.clientX, y: e.clientY }
    }
  }

  const handleMouseUp = () => {
    isDraggingRef.current = false
  }

  // Visibility + reduced motion state
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let io: IntersectionObserver | null = null
    let mq: MediaQueryList | null = null

    const handleVisibility = () => {
      isPageVisibleRef.current = document.visibilityState === "visible"
      resumeAnimationRef.current?.()
    }

    const handlePRM = () => {
      if (mq) {
        prefersReducedMotionRef.current = mq.matches
      }
      resumeAnimationRef.current?.()
    }

    io = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting
        resumeAnimationRef.current?.()
      },
      { rootMargin: "200px" }
    )
    io.observe(canvas)

    document.addEventListener("visibilitychange", handleVisibility, {
      passive: true,
    })
    handleVisibility()

    mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    mq.addEventListener("change", handlePRM)
    handlePRM()

    return () => {
      if (io) io.disconnect()
      document.removeEventListener("visibilitychange", handleVisibility)
      if (mq) mq.removeEventListener("change", handlePRM)
    }
  }, [])

  // Animation and rendering
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (canvas && ctx) {
      const stopAnimation = () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
          animationFrameRef.current = 0
        }
      }

      const animate = () => {
        if (
          !isInViewRef.current ||
          !isPageVisibleRef.current ||
          prefersReducedMotionRef.current
        ) {
          stopAnimation()
          return
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height)

        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY)
        const dx = mousePosRef.current.x - centerX
        const dy = mousePosRef.current.y - centerY
        const distance = Math.sqrt(dx * dx + dy * dy)
        const mouseInfluence = 0.002 + (distance / maxDistance) * 0.006

        // Always keep a gentle idle spin so the sphere never looks frozen/packed
        const autoSpinY = 0.0055
        const autoSpinX = 0.0014

        if (targetRotationRef.current) {
          const targetRotation = targetRotationRef.current
          const elapsed = performance.now() - targetRotation.startTime
          const progress = Math.min(1, elapsed / targetRotation.duration)
          const easedProgress = easeOutCubic(progress)

          rotationRef.current = {
            x:
              targetRotation.startX +
              (targetRotation.x - targetRotation.startX) * easedProgress,
            y:
              targetRotation.startY +
              (targetRotation.y - targetRotation.startY) * easedProgress,
          }

          if (progress >= 1) {
            targetRotationRef.current = null
          }
        } else if (!isDraggingRef.current) {
          rotationRef.current = {
            x:
              rotationRef.current.x +
              autoSpinX +
              (dy / canvas.height) * mouseInfluence,
            y:
              rotationRef.current.y +
              autoSpinY +
              (dx / canvas.width) * mouseInfluence,
          }
        }

        const highlightSet = highlightedSetRef.current
        const labels = iconLabelsRef.current
        const hasHighlights = highlightSet.size > 0

        const projected = iconPositions.map((icon, index) => {
          const cosX = Math.cos(rotationRef.current.x)
          const sinX = Math.sin(rotationRef.current.x)
          const cosY = Math.cos(rotationRef.current.y)
          const sinY = Math.sin(rotationRef.current.y)

          const rotatedX = icon.x * cosY - icon.z * sinY
          const rotatedZ = icon.x * sinY + icon.z * cosY
          const rotatedY = icon.y * cosX + rotatedZ * sinX

          return { icon, index, rotatedX, rotatedY, rotatedZ }
        })

        // Paint back-to-front so depth reads clearly
        projected.sort((a, b) => a.rotatedZ - b.rotatedZ)

        projected.forEach(({ icon, index, rotatedX, rotatedY, rotatedZ }) => {
          const label = labels[index]
          const isHighlighted = hasHighlights && label ? highlightSet.has(label) : false
          const depthScale = (rotatedZ + 220) / 320
          const depthOpacity = Math.max(0.18, Math.min(1, (rotatedZ + 160) / 220))
          const scale = depthScale * (isHighlighted ? 1.22 : hasHighlights ? 0.88 : 1)
          const opacity = isHighlighted
            ? Math.min(1, depthOpacity + 0.4)
            : hasHighlights
              ? depthOpacity * 0.32
              : depthOpacity

          ctx.save()
          ctx.translate(
            canvas.width / 2 + rotatedX,
            canvas.height / 2 + rotatedY
          )
          ctx.scale(scale, scale)
          ctx.globalAlpha = opacity

          if (icons || images) {
            if (
              iconCanvasesRef.current[index] &&
              imagesLoadedRef.current[index]
            ) {
              ctx.drawImage(iconCanvasesRef.current[index], -20, -20, 40, 40)

              if (isHighlighted) {
                ctx.globalCompositeOperation = "source-atop"
                ctx.fillStyle = "#ece8df"
                ctx.fillRect(-20, -20, 40, 40)
                ctx.globalCompositeOperation = "source-over"
              } else if (hasHighlights) {
                ctx.globalCompositeOperation = "source-atop"
                ctx.fillStyle = "#6b6b73"
                ctx.fillRect(-20, -20, 40, 40)
                ctx.globalCompositeOperation = "source-over"
              }
            }
          } else {
            ctx.beginPath()
            ctx.arc(0, 0, 20, 0, Math.PI * 2)
            ctx.fillStyle = isHighlighted ? "#ece8df" : "#4444ff"
            ctx.fill()
            ctx.fillStyle = isHighlighted ? "#111113" : "white"
            ctx.textAlign = "center"
            ctx.textBaseline = "middle"
            ctx.font = "16px Arial"
            ctx.fillText(`${icon.id + 1}`, 0, 0)
          }

          ctx.restore()
        })
        animationFrameRef.current = requestAnimationFrame(animate)
      }

      resumeAnimationRef.current = () => {
        if (!animationFrameRef.current) {
          animationFrameRef.current = requestAnimationFrame(animate)
        }
      }

      resumeAnimationRef.current()
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = 0
      }
    }
  }, [icons, images, iconPositions])

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={className}
      aria-label="Interactive 3D Icon Cloud"
      role="img"
    />
  )
}
