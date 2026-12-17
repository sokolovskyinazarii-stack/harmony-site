import { center, documentGroups } from "@/content/data";

export function Documents() {
  return (
    <section
      id="documents"
      data-nav-label="Документи"
      className="bg-surface pb-[96px] pt-[104px]"
    >
      <div className="wrap">
        <h2 className="text-[40px] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-[56px] xl:text-[64px]">
          Документи
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-6">
          {documentGroups.map((group, gi) => (
            <div key={group.title}>
              <h3 className="flex items-baseline gap-3 text-[22px] font-medium leading-tight tracking-[-0.015em]">
                <span
                  aria-hidden
                  className="numeral-outline text-[20px] font-semibold"
                >
                  0{gi + 1}
                </span>
                {group.title}
              </h3>
              <ul className="mt-4 border-t border-ink/15">
                {group.items.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-baseline gap-3 border-b border-ink/15 py-3.5 text-[16px] leading-[1.5]"
                  >
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-accent"
                    />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-[560px] text-[15px] leading-relaxed text-muted">
          Повний перелік і порядок зарахування — у{" "}
          <a
            href={center.admission}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
          >
            Правилах прийому
          </a>{" "}
          на сайті закладу.
        </p>
      </div>
    </section>
  );
}
