"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import AsLogo from "@/components/brand/as-logo";
import { usePortfolioScroll } from "@/components/chapters/scroll-context";
import { chapters, type ChapterId } from "@/lib/chapters";

const navItems = [
  { label: "About", id: "about" as ChapterId },
  { label: "Skills", id: "skills" as ChapterId },
  { label: "Projects", id: "projects" as ChapterId },
  { label: "Contact", id: "contact" as ChapterId },
];

const mobileItems = chapters.filter((chapter) => chapter.id !== "hero");

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { scrollToSection, activeSection } = usePortfolioScroll();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const goTo = (id: ChapterId) => {
    setIsOpen(false);
    // Defer scroll so menu unmounts first (avoids Lenis/touch conflicts)
    window.setTimeout(() => {
      scrollToSection(id);
      window.history.replaceState(null, "", `#${id}`);
    }, 40);
  };

  const menu =
    mounted && isOpen
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/70"
              aria-label="Close menu"
              onClick={() => setIsOpen(false)}
            />
            <div className="relative z-10 px-4 pt-[max(0.85rem,env(safe-area-inset-top))]">
              <div className="flex items-center justify-between rounded-full border border-white/15 bg-[#0c0c0e] px-3.5 py-3">
                <div className="flex items-center gap-2.5">
                  <AsLogo size="sm" animated={false} orbit={false} className="h-9 w-9" />
                  <span className="font-cabinet text-base font-semibold text-[#ece8df]">
                    Aaryan Singh
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#ece8df] text-[#111113]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-3 rounded-[1.5rem] border border-white/12 bg-[#0c0c0e] p-2">
                <ul className="grid gap-1">
                  {mobileItems.map((item) => {
                    const active = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => goTo(item.id)}
                          className={[
                            "flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left",
                            active ? "bg-white/10 text-white" : "text-zinc-300",
                          ].join(" ")}
                        >
                          <span className="font-cabinet text-lg font-semibold">
                            {item.label}
                          </span>
                          <span className="text-xs tabular-nums text-zinc-500">
                            {item.shortLabel}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-[max(0.85rem,env(safe-area-inset-top))]">
        <div className="portfolio-shell">
          <div className="pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full border border-white/14 bg-[rgba(10,10,12,0.88)] px-3.5 py-3 backdrop-blur-xl sm:px-5">
            <button
              type="button"
              onClick={() => goTo("hero")}
              aria-label="Aaryan Singh — go to intro"
              className="flex min-w-0 items-center gap-2.5"
            >
              <AsLogo
                size="sm"
                animated={false}
                orbit={false}
                className="h-10 w-10 shrink-0 sm:h-11 sm:w-11"
              />
              <span className="truncate font-cabinet text-base font-semibold text-[#ece8df] sm:text-lg">
                Aaryan Singh
              </span>
            </button>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(item.id)}
                    className={[
                      "rounded-full px-4 py-2 text-sm transition",
                      active ? "bg-white/10 text-white" : "text-zinc-300 hover:text-white",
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
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsOpen((v) => !v)}
              className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-[#ece8df] px-3.5 text-[#111113] md:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="font-cabinet text-sm font-semibold">
                {isOpen ? "Close" : "Menu"}
              </span>
            </button>
          </div>
        </div>
      </header>
      {menu}
    </>
  );
}
