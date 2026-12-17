"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { chapters, type Chapter } from "@/content/data";

const EASE_UI = [0.2, 0.8, 0.2, 1] as const;

export function DayChapters() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      chapters.length - 1,
      Math.max(0, Math.floor(v * chapters.length)),
    );
    setActive(idx);
  });

  // Статичний варіант для prefers-reduced-motion: усі глави одразу
  if (reduce) {
    return (
      <section
        id="day"
        data-nav-label="Один день"
        className="bg-white pb-[96px] pt-[112px]"
      >
        <div className="wrap">
          <h2 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
            Один день у «Гармонії»
          </h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-2">
            {chapters.map((ch) => (
              <li key={ch.title}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-surface">
                  <img
                    src={ch.image}
                    alt={ch.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-[14px] font-semibold text-accent">{ch.time}</p>
                <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">
                  {ch.title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-muted">{ch.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  const current = chapters[active];

  return (
    <section
      id="day"
      data-nav-label="Один день"
      ref={ref}
      className="relative bg-ink text-white"
      style={{ height: `${chapters.length * 100}svh` }}
      aria-label="Один день у «Гармонії»"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {chapters.map((ch, i) =>
          i === 0 ? (
            <div key={ch.title} className="absolute inset-0">
              <img
                src={ch.image}
                alt={ch.alt}
                className="h-full w-full object-cover"
                decoding="async"
              />
            </div>
          ) : (
            <ChapterLayer
              key={ch.title}
              index={i}
              total={chapters.length}
              progress={scrollYProgress}
              chapter={ch}
            />
          ),
        )}

        {/* Заголовок секції */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 pt-[84px] md:pt-[96px]">
          <div className="wrap">
            <h2 className="inline-block rounded-[12px] bg-white px-4 py-2 text-[17px] font-semibold tracking-[-0.01em] text-ink md:text-[21px]">
              Один день у «Гармонії»
            </h2>
          </div>
        </div>

        {/* Панель глави */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 pb-6 md:pb-10">
          <div className="wrap">
            <div className="pointer-events-auto max-w-[460px] rounded-[20px] bg-white p-5 text-ink md:p-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_UI }}
                >
                  <p className="text-[14px] font-semibold text-accent">
                    {current.time}
                  </p>
                  <h3 className="mt-1.5 text-[24px] font-semibold leading-tight tracking-[-0.02em] md:text-[28px]">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-muted md:text-[16px]">
                    {current.text}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 flex gap-1.5" aria-hidden>
                {chapters.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
                      i <= active ? "bg-accent" : "bg-line"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChapterLayer({
  index,
  total,
  progress,
  chapter,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  chapter: Chapter;
}) {
  const start = index / total;
  const end = start + 0.36 / total;
  const q = useTransform(progress, [start, end], [0, 1], { clamp: true });
  const clipPath = useTransform(q, (v) => `inset(${(1 - v) * 100}% 0% 0% 0%)`);
  const scale = useTransform(q, [0, 1], [1.06, 1]);

  return (
    <motion.div className="absolute inset-0" style={{ clipPath }}>
      <motion.img
        src={chapter.image}
        alt={chapter.alt}
        className="h-full w-full object-cover"
        style={{ scale }}
        decoding="async"
      />
    </motion.div>
  );
}
