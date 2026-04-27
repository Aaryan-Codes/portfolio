"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    let lenis: Lenis | null = null;
    let cleanupScrollTrigger: (() => void) | null = null;

    const init = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      ScrollTrigger.scrollerProxy(document.documentElement, {
        scrollTop(value) {
          if (typeof value === "number") {
            lenis?.scrollTo(value, { immediate: true });
          }
          return lenis?.scroll ?? 0;
        },
        getBoundingClientRect() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight,
          };
        },
        pinType: document.documentElement.style.transform ? "transform" : "fixed",
      });

      ScrollTrigger.defaults({ scroller: document.documentElement });

      const handleResize = () => {
        ScrollTrigger.refresh();
      };

      window.addEventListener("resize", handleResize, { passive: true });

      cleanupScrollTrigger = () => {
        window.removeEventListener("resize", handleResize);
        lenis?.off("scroll", ScrollTrigger.update);
        ScrollTrigger.refresh();
      };

      ScrollTrigger.refresh();
    };

    const raf = (time: number) => {
      lenis?.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    void init().then(() => {
      rafId = window.requestAnimationFrame(raf);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      cleanupScrollTrigger?.();
      lenis?.destroy();
    };
  }, []);

  return null;
}
