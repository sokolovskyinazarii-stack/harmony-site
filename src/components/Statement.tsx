"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

type Token = { text: string; strong?: boolean };

const tokens: Token[] = [
  { text: "Кожна" },
  { text: "дитина" },
  { text: "має" },
  { text: "право" },
  { text: "навчатися" },
  { text: "у" },
  { text: "своєму" },
  { text: "темпі." },
  { text: "Поруч" },
  { text: "—" },
  { text: "фахівці," },
  { text: "які" },
  { text: "допоможуть,", strong: true },
  { text: "і" },
  { text: "родина," },
  { text: "яку" },
  { text: "почують." },
];

export function Statement({ as = "h2" }: { as?: "h1" | "h2" }) {
  const Heading = as;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });

  return (
    <section
      id="statement"
      data-nav-label="Слово"
      ref={ref}
      className="relative bg-accent text-white"
    >
      <div className="wrap flex flex-col justify-center py-[72px] sm:py-[96px] lg:min-h-[calc(100svh-120px)] lg:py-[112px]">
        <Heading className="max-w-[1120px] text-[30px] font-medium leading-[1.16] tracking-[-0.025em] sm:text-[42px] lg:text-[56px]">
          {tokens.map((t, i) =>
            reduce ? (
              <span key={i} className={t.strong ? "text-sun" : undefined}>
                {t.text}
                {i < tokens.length - 1 ? " " : ""}
              </span>
            ) : (
              <Word
                key={i}
                index={i}
                total={tokens.length}
                progress={scrollYProgress}
                token={t}
                last={i === tokens.length - 1}
              />
            ),
          )}
        </Heading>
      </div>
    </section>
  );
}

function Word({
  index,
  total,
  progress,
  token,
  last,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  token: Token;
  last: boolean;
}) {
  const start = index / total;
  const end = Math.min(1, (index + 1.15) / total);
  const color = useTransform(
    progress,
    [start, end],
    ["rgba(255,255,255,0.65)", token.strong ? "#f6c62f" : "#ffffff"],
  );

  return (
    <motion.span style={{ color }}>
      {token.text}
      {last ? "" : " "}
    </motion.span>
  );
}
