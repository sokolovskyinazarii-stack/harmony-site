import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { categories, services } from "@/content/data";
import { directionDetails, getDirection } from "@/content/directions";

export const dynamicParams = false;

export function generateStaticParams() {
  return directionDetails.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dir = getDirection(slug);
  if (!dir) return {};
  return {
    title: dir.title,
    description: dir.lead,
  };
}

export default async function DirectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dir = getDirection(slug);
  if (!dir) notFound();

  const dirServices = services.filter((s) => s.category === dir.category);
  const others = directionDetails.filter((d) => d.slug !== dir.slug);

  return (
    <>
      {/* Вступ і змістові блоки напряму */}
      <section
        id="direction"
        data-nav-label={dir.navTitle}
        className="bg-white pb-[88px] pt-[44px] sm:pt-[64px] md:pt-[52px]"
      >
        <div className="wrap">
          <nav aria-label="Навігаційний ланцюжок" className="text-[14px] text-muted">
            <Link
              href="/napriamy"
              className="underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              Напрями і послуги
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-ink">{dir.navTitle}</span>
          </nav>

          <h1 className="mt-5 max-w-[980px] text-[42px] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-[64px] xl:text-[80px]">
            {dir.title}
          </h1>
          <p className="mt-6 max-w-[660px] text-[20px] font-medium leading-[1.45] tracking-[-0.01em] text-ink sm:text-[24px]">
            {dir.lead}
          </p>

          <div className="mt-10 aspect-[16/8] overflow-hidden rounded-[20px] bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dir.hero.src}
              alt={dir.hero.alt}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {dir.paragraphs.map((p) => (
              <p key={p} className="max-w-[600px] text-[17px] leading-[1.7] text-ink/85">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-16 space-y-14">
            {dir.sections.map((sec) => (
              <div key={sec.title} className="grid gap-6 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-4">
                  <h2 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[34px]">
                    {sec.title}
                  </h2>
                  {sec.text && sec.items && (
                    <p className="mt-4 max-w-[420px] text-[16px] leading-[1.65] text-muted">
                      {sec.text}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-8">
                  {sec.text && !sec.items && (
                    <p className="max-w-[660px] text-[17px] leading-[1.7] text-ink/85">
                      {sec.text}
                    </p>
                  )}
                  {sec.items &&
                    (sec.variant === "rows" ? (
                      <ul className="border-t border-ink/15">
                        {sec.items.map((item) => (
                          <li
                            key={item.title}
                            className="flex flex-col gap-1 border-b border-ink/15 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10"
                          >
                            <span className="shrink-0 text-[17px] font-medium leading-snug">
                              {item.title}
                            </span>
                            {item.meta && (
                              <span className="text-[15px] leading-snug text-muted sm:text-right">
                                {item.meta}
                              </span>
                            )}
                            {item.text && (
                              <span className="text-[15px] leading-relaxed text-muted">
                                {item.text}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="grid gap-4 sm:grid-cols-2">
                        {sec.items.map((item) => (
                          <div key={item.title} className="rounded-[20px] bg-surface p-6">
                            {item.meta && (
                              <p className="text-[13px] font-medium text-muted">{item.meta}</p>
                            )}
                            <h3 className="mt-1 text-[19px] font-medium leading-snug tracking-[-0.01em]">
                              {item.title}
                            </h3>
                            {item.text && (
                              <p className="mt-2 text-[15px] leading-[1.6] text-muted">
                                {item.text}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Послуги напряму */}
      <section
        id="services"
        data-nav-label="Послуги напряму"
        className="bg-surface pb-[96px] pt-[88px]"
      >
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-[36px] font-semibold leading-[1] tracking-[-0.035em] sm:text-[48px]">
              Послуги напряму
            </h2>
            <Link href="/napriamy" className="btn btn--secondary">
              Усі послуги
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {dirServices.map((s) => (
              <article
                key={s.id}
                className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-white"
              >
                <div className="aspect-[16/9] overflow-hidden bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-[24px] font-medium leading-tight tracking-[-0.02em]">
                    {s.title}
                  </h3>
                  <p className="mb-5 mt-3 text-[16px] leading-[1.65] text-ink/85">
                    {s.description}
                  </p>
                  <dl className="mt-auto flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4 text-[14px]">
                    <div>
                      <dt className="inline text-muted">Для кого: </dt>
                      <dd className="inline font-medium">{s.who}</dd>
                    </div>
                    <div>
                      <dt className="inline text-muted">Формат: </dt>
                      <dd className="inline font-medium">{s.format}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/vstup" className="btn btn--primary">
              Як зарахувати дитину
            </Link>
            <p className="text-[15px] text-muted">
              або зателефонуйте:{" "}
              <a
                href="tel:+380324849659"
                className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
              >
                +38 (03248) 4-96-59
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Інші напрями */}
      <section
        id="others"
        data-nav-label="Інші напрями"
        className="bg-white pb-[96px] pt-[88px]"
      >
        <div className="wrap">
          <h2 className="text-[34px] font-semibold leading-[1] tracking-[-0.035em] sm:text-[44px]">
            Інші напрями
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {others.map((o) => {
              const cat = categories.find((c) => c.id === o.category)!;
              return (
                <Link
                  key={o.slug}
                  href={`/napriamy/${o.slug}`}
                  className="card-lift group block rounded-[20px] border border-line bg-white p-3"
                >
                  <span className="block aspect-[4/3] overflow-hidden rounded-[14px] bg-surface">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.photo}
                      alt={cat.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="flex items-baseline justify-between gap-3 px-2 pb-2 pt-4">
                    <span className="text-[19px] font-medium leading-snug tracking-[-0.01em] text-ink">
                      {o.navTitle}
                    </span>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.8}
                      aria-hidden
                      className="shrink-0 text-accent transition-transform duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
