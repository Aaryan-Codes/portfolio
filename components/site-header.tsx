"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import AsLogo from "@/components/brand/as-logo";
import { usePortfolioScroll } from "@/components/chapters/scroll-context";
import { chapters, type ChapterId } from "@/lib/chapters";

const navItems = [
  { label: "About", id: "about" as ChapterId },
  { label: "Skills", id: "skills" as ChapterId },
  { label: "Projects", id: "projects" as ChapterId },
  { label: "Contact", id: "contact" as ChapterId },
];

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollToSection, activeSection } = usePortfolioScroll();

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const goTo = (id: ChapterId) => {
    scrollToSection(id);
    window.history.replaceState(null, "", `#${id}`);
    setIsOpen(false);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40">
      <div className="portfolio-shell">
        <div className="pointer-events-auto mx-auto flex items-center justify-between rounded-full border border-white/10 bg-[rgba(14,14,16,0.62)] px-3 py-2.5 shadow-[0_30px_80px_-36px_rgba(0,0,0,0.8)] backdrop-blur-2xl md:px-5">
          <button
            type="button"
            onClick={() => goTo("hero")}
            aria-label="Aaryan Singh — go to intro"
            className="flex items-center gap-2.5 rounded-full pr-2 transition hover:opacity-90"
          >
            <AsLogo size="sm" className="h-9 w-9" />
            <span className="hidden font-cabinet text-sm font-semibold tracking-tight text-white sm:inline">
              Aaryan Singh
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(item.id)}
                  className={[
                    "rounded-full px-4 py-2 text-sm transition",
                    isActive
                      ? "bg-white/[0.08] text-white"
                      : "text-zinc-300 hover:bg-white/[0.05] hover:text-white",
                  ].join(" ")}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white transition hover:bg-white/[0.1] md:hidden"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.nav
              id="mobile-nav"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
              className="pointer-events-auto mt-3 rounded-[1.75rem] border border-white/10 bg-[rgba(14,14,16,0.72)] p-3 shadow-[0_28px_80px_-36px_rgba(0,0,0,0.86)] backdrop-blur-2xl md:hidden"
            >
              <div className="grid gap-1">
                {chapters.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(item.id)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm text-zinc-200 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs tabular-nums text-zinc-500">{item.shortLabel}</span>
                  </button>
                ))}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
