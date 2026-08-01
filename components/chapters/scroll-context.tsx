"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { chapters, type ChapterId } from "@/lib/chapters";

type ScrollContextValue = {
  progress: number;
  activeSection: ChapterId;
  prefersReducedMotion: boolean;
  scrollToSection: (id: ChapterId | string, immediate?: boolean) => void;
};

const ScrollContext = createContext<ScrollContextValue | null>(null);

export function usePortfolioScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) {
    throw new Error("usePortfolioScroll must be used within PortfolioScrollProvider");
  }
  return ctx;
}

function resolveActiveSection(): ChapterId {
  const marker = window.innerHeight * 0.28;
  let current: ChapterId = "hero";

  for (const chapter of chapters) {
    const el = document.getElementById(chapter.id);
    if (!el) continue;
    const top = el.getBoundingClientRect().top;
    if (top <= marker) {
      current = chapter.id;
    }
  }

  return current;
}

export function PortfolioScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<ChapterId>("hero");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const scrollToSection = useCallback(
    (id: ChapterId | string, immediate = false) => {
      const target = document.getElementById(id);
      if (!target) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: -24,
          immediate: immediate || prefersReducedMotion,
          duration: 1.15,
        });
        return;
      }

      target.scrollIntoView({
        behavior: prefersReducedMotion || immediate ? "auto" : "smooth",
        block: "start",
      });
    },
    [prefersReducedMotion],
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lenis: Lenis | null = null;
    let cleanupScrollTrigger: (() => void) | null = null;

    const onNativeScroll = () => {
      const doc = document.documentElement;
      const limit = Math.max(doc.scrollHeight - window.innerHeight, 0);
      const scroll = window.scrollY;
      setProgress(limit === 0 ? 0 : scroll / limit);
      setActiveSection(resolveActiveSection());
    };

    if (prefersReducedMotion) {
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      onNativeScroll();
      return () => window.removeEventListener("scroll", onNativeScroll);
    }

    const init = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        autoRaf: false,
      });

      lenisRef.current = lenis;

      lenis.on("scroll", ({ scroll, limit }) => {
        const safeLimit = Math.max(limit, 0);
        setProgress(safeLimit === 0 ? 0 : scroll / safeLimit);
        setActiveSection(resolveActiveSection());
        ScrollTrigger.update();
      });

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
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      if (chapters.some((chapter) => chapter.id === hash)) {
        scrollToSection(hash, true);
      }
    };

    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [scrollToSection]);

  const value = useMemo(
    () => ({
      progress,
      activeSection,
      prefersReducedMotion,
      scrollToSection,
    }),
    [progress, activeSection, prefersReducedMotion, scrollToSection],
  );

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}
