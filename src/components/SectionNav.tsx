"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";

type Sec = { id: string; label: string };

export function SectionNav() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [sections, setSections] = useState<Sec[]>([]);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const ticking = useRef(false);

  // Секції поточної сторінки: main > section[id][data-nav-label]
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("main > section[id][data-nav-label]"),
    );
    const secs = els.map((el) => ({
      id: el.id,
      label: el.dataset.navLabel || el.id,
    }));
    const raf = requestAnimationFrame(() => {
      setSections(secs);
      setActive(0);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  const measure = useCallback(() => {
    if (sections.length === 0) return;
    const line = window.scrollY + window.innerHeight * 0.35;
    let current = 0;
    sections.forEach((s, i) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top <= line) current = i;
    });
    if (
      window.innerHeight + Math.round(window.scrollY) >=
      document.documentElement.scrollHeight - 4
    ) {
      current = sections.length - 1;
    }
    setActive(current);
    const isPhone = window.innerWidth < 640;
    setVisible(!isPhone || window.scrollY > window.innerHeight * 0.5);
  }, [sections]);

  useEffect(() => {
    if (sections.length < 2) return;
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        ticking.current = false;
        measure();
      });
    };
    const raf = requestAnimationFrame(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [measure, sections.length]);

  if (sections.length < 2) return null;

  const current = Math.min(active, sections.length - 1);
  const total = sections.length;
  const prev = sections[current - 1];
  const next = sections[current + 1];
  const pad = (n: number) => String(n).padStart(2, "0");

  const goTo = (index: number) => {
    const target = sections[index];
    if (!target) return;
    const el = document.getElementById(target.id);
    if (!el) return;
    const header = window.innerWidth >= 768 ? 72 : 60;
    const top =
      index === 0 && target.id === "top"
        ? 0
        : el.getBoundingClientRect().top + window.scrollY - header;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <nav
      aria-label="Перехід між секціями"
      className={`fixed bottom-4 right-4 z-40 transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] sm:bottom-6 sm:right-6 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <div className="flex items-center gap-1 rounded-full border border-line bg-white p-1.5 shadow-[0_18px_40px_-20px_rgba(14,23,38,0.45)]">
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          aria-label={prev ? `Попередня секція: ${prev.label}` : "Попередня секція"}
          className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors duration-150 hover:bg-surface disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowLeft size={18} strokeWidth={2} aria-hidden />
        </button>

        <span className="min-w-[54px] px-1 text-center text-[13px] font-medium leading-none text-ink sm:min-w-[178px]">
          <span className="tabular-nums text-muted">
            {pad(current + 1)}/{pad(total)}
          </span>
          <span className="hidden sm:inline">
            <span className="mx-1.5 text-muted">·</span>
            {sections[current].label}
          </span>
        </span>

        <button
          type="button"
          onClick={() => goTo(current + 1)}
          disabled={current === total - 1}
          aria-label={next ? `Наступна секція: ${next.label}` : "Наступна секція"}
          className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition-colors duration-150 hover:bg-accent disabled:cursor-default disabled:bg-ink/15 disabled:text-ink/40"
        >
          <ArrowRight size={18} strokeWidth={2} aria-hidden />
        </button>
      </div>
    </nav>
  );
}
