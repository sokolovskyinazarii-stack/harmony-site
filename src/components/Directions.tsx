import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/content/data";
import { directionDetails } from "@/content/directions";

export function Directions() {
  return (
    <section
      id="directions"
      data-nav-label="Напрями"
      className="bg-white pb-[88px] pt-[56px]"
    >
      <div className="wrap">
        <h2 className="sr-only">Напрями</h2>

        <div className="grid gap-6 lg:grid-cols-2">
          {directionDetails.map((dir) => {
            const cat = categories.find((c) => c.id === dir.category)!;
            return (
              <Link
                key={dir.slug}
                href={`/napriamy/${dir.slug}`}
                className="card-lift group grid gap-6 rounded-[20px] border border-line bg-white p-5 sm:grid-cols-[220px_1fr] sm:items-start sm:p-6"
              >
                <span className="block aspect-[4/3] overflow-hidden rounded-[16px] bg-surface">
                  <Image
                    src={cat.photo}
                    alt={cat.alt}
                    width={1200}
                    height={900}
                    sizes="(min-width: 1024px) 220px, 100vw"
                    className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex h-full flex-col">
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-[24px] font-medium leading-[1.2] tracking-[-0.015em] text-ink">
                      {dir.navTitle}
                    </span>
                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.8}
                      aria-hidden
                      className="mt-1 shrink-0 text-accent transition-transform duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="mt-2.5 text-[15.5px] leading-[1.6] text-muted">
                    {dir.short}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-medium text-accent">
                    Про напрям
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
