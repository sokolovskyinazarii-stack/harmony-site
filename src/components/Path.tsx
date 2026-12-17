import { center, steps } from "@/content/data";

export function Path() {
  return (
    <section id="path" data-nav-label="Зарахування" className="bg-white pb-[96px] pt-[104px]">
      <div className="wrap">
        <h2 className="max-w-[900px] text-[44px] font-semibold leading-[0.96] tracking-[-0.04em] sm:text-[68px] xl:text-[84px]">
          Як зарахувати дитину
        </h2>

        <ol className="mt-12 grid gap-x-12 sm:grid-cols-2">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[64px_1fr] gap-5 border-t border-ink/15 py-7 sm:grid-cols-[104px_1fr] sm:gap-6 sm:py-8"
            >
              <span
                aria-hidden
                className="numeral-outline text-[44px] font-semibold leading-[0.9] tracking-[-0.04em] sm:text-[64px]"
              >
                0{i + 1}
              </span>
              <div>
                <h3 className="text-[22px] font-medium leading-[1.2] tracking-[-0.015em] sm:text-[26px]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[440px] text-[16px] leading-[1.65] text-muted">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[16px] text-muted">
          <span>Перший крок — дзвінок:</span>
          <a
            href={center.phoneHref}
            className="text-[22px] font-medium tracking-[-0.01em] text-accent underline decoration-accent/30 underline-offset-[6px] transition-colors hover:decoration-accent"
          >
            {center.phonePrimary}
          </a>
        </p>
      </div>
    </section>
  );
}
