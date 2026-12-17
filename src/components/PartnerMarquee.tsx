import { Fragment } from "react";
import { partners } from "@/content/data";

/**
 * Бігуча стрічка «Засновник і партнери» під хедером — на всіх сторінках (у layout).
 * Рух — чистий CSS (transform), без JS. Пауза на hover, у prefers-reduced-motion
 * стрічка стає статичною з горизонтальним скролом, дублікати приховані.
 * Три копії списку — щоб петля була безшовною навіть на широких екранах.
 */
export function PartnerMarquee() {
  return (
    <section
      aria-label="Засновник і партнери НРЦ «ГАРМОНІЯ»"
      className="relative mt-[60px] border-b border-line bg-surface md:mt-[72px]"
    >
      <div className="flex h-11 items-center md:h-12">
        {/* Підпис стрічки — вирівняний по лівому краю .wrap */}
        <p className="hidden shrink-0 items-center gap-2.5 pl-[max(24px,calc((100vw-1280px)/2))] pr-8 text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-muted lg:flex">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
          Засновник і партнери
        </p>

        <div className="partners-marquee relative min-w-0 flex-1 overflow-hidden">
          <ul className="partners-marquee__track">
            {[0, 1, 2].map((copy) => (
              <li
                key={copy}
                aria-hidden={copy > 0 ? true : undefined}
                className={`partners-marquee__group${
                  copy > 0 ? " partners-marquee__group--dup" : ""
                }`}
              >
                {partners.map((p) => (
                  <Fragment key={p.name}>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="flex h-8 w-11 shrink-0 items-center justify-center md:h-9 md:w-12">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.logo}
                          alt=""
                          decoding="async"
                          className="max-h-full w-auto max-w-full object-contain"
                        />
                      </span>
                      <span className="flex flex-col justify-center">
                        <span className="whitespace-nowrap text-[13.5px] font-medium leading-none tracking-[-0.005em] text-ink">
                          {p.name}
                        </span>
                        <span className="mt-[5px] whitespace-nowrap text-[10.5px] font-semibold uppercase leading-none tracking-[0.14em] text-muted">
                          {p.role}
                        </span>
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="h-1 w-1 shrink-0 rounded-full bg-ink/20"
                    />
                  </Fragment>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
