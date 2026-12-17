import Image from "next/image";
import { units } from "@/content/data";
import { asset } from "@/lib/asset";

export function About() {
  return (
    <section
      id="about"
      data-nav-label="Про заклад"
      className="relative bg-white pb-[96px] pt-[104px]"
    >
      <div className="wrap">
        <h2 className="text-[48px] font-semibold leading-[0.96] tracking-[-0.04em] sm:text-[68px] xl:text-[84px]">
          Про заклад
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <p className="dropcap max-w-[600px] text-[22px] font-medium leading-[1.42] tracking-[-0.015em] text-ink sm:text-[26px]">
              Комунальний заклад Львівської обласної ради. Тут навчаються діти
              з особливими освітніми потребами: з тяжкими порушеннями
              опорно-рухового апарату чи порушеннями інтелектуального розвитку,
              зокрема в поєднанні з іншими порушеннями.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <p className="text-[16px] leading-[1.65] text-ink/85">
                Навчання — в одну зміну. Для вихованців є пансіон із цілодобовим
                перебуванням, їдальня на 90 місць, спортивний і актовий зали,
                майстерня та майданчики на території 22 222 м².
              </p>
              <p className="text-[16px] leading-[1.65] text-ink/85">
                Засновник — Львівська обласна рада. Заклад розташований у
                Бориславі на вул. Івана Миколайчука, 6 і підпорядкований
                Департаменту освіти і науки Львівської ОДА.
              </p>
            </div>

            <h3 className="mt-11 text-[22px] font-medium leading-none tracking-[-0.015em]">
              Підрозділи
            </h3>
            <ul className="mt-5 border-t border-ink/15">
              {units.map((unit) => (
                <li
                  key={unit.name}
                  className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3.5"
                >
                  <span className="text-[17px] font-medium leading-snug">
                    {unit.name}
                  </span>
                  <span className="shrink-0 text-right text-[14px] leading-snug text-muted">
                    {unit.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-surface">
              <Image
                src={asset("/new/about-building.jpg")}
                alt="Будівля навчально-реабілітаційного центру «ГАРМОНІЯ» у Бориславі"
                fill
                sizes="(min-width: 1024px) 519px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
