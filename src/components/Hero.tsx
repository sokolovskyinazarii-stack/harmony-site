import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { center } from "@/content/data";
import { asset } from "@/lib/asset";

const heroAlt =
  "Вихованці та педагоги НРЦ «ГАРМОНІЯ» на святі в Бориславі: діти з жовтими кульками на засніженій площі";

export function Hero() {
  return (
    <section
      id="top"
      data-nav-label="Головна"
      className="relative bg-white xl:h-[calc(100svh-120px)] xl:min-h-[700px] xl:overflow-hidden xl:bg-ink"
      aria-labelledby="hero-title"
    >
      {/* Фото-шар на десктопі */}
      <div className="hero-photo absolute inset-0 hidden xl:block">
        <Image
          src={asset("/new/hero.jpg")}
          alt={heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[36%_46%]"
        />
      </div>

      {/* Фото на планшеті й телефоні */}
      <div className="hero-photo relative h-[38svh] min-h-[260px] w-full overflow-hidden xl:hidden">
        <Image
          src={asset("/new/hero.jpg")}
          alt={heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[40%_44%]"
        />
      </div>

      <div className="relative bg-white xl:absolute xl:inset-0 xl:bg-transparent">
        <div className="wrap flex flex-col pb-10 pt-6 sm:pb-14 sm:pt-8 xl:h-full xl:flex-row xl:items-start xl:justify-end xl:pb-0 xl:pt-[48px]">
          <div className="xl:w-[628px] xl:rounded-[20px] xl:bg-white xl:p-12">
            <p
              className="hero-fade text-[14px] font-medium text-muted"
              style={{ "--d": "120ms" } as CSSProperties}
            >
              м. Борислав · вул. Івана Миколайчука, 6
            </p>

            <h1
              id="hero-title"
              className="mt-4 text-[38px] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[56px] xl:text-[74px]"
            >
              <span className="hero-line block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span style={{ "--i": 0 } as CSSProperties}>Навчання й</span>
              </span>
              <span className="hero-line block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span style={{ "--i": 1 } as CSSProperties}>реабілітація</span>
              </span>
              <span className="hero-line block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <span style={{ "--i": 2 } as CSSProperties}>в Бориславі</span>
              </span>
            </h1>

            <p
              className="hero-fade mt-5 max-w-[46ch] text-[16.5px] leading-[1.6] text-muted sm:mt-6 sm:text-[17px] xl:text-[19px]"
              style={{ "--d": "460ms" } as CSSProperties}
            >
              Багатопрофільний навчально-реабілітаційний центр «ГАРМОНІЯ» —
              комунальний заклад Львівської обласної ради. Від ранньої допомоги
              й дошкільного відділення до спеціальної школи, пансіону та груп
              подовженого дня.
            </p>

            <div
              className="hero-fade mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row"
              style={{ "--d": "560ms" } as CSSProperties}
            >
              <a href={center.phoneHref} className="btn btn--primary w-full sm:w-auto">
                Зателефонувати
              </a>
              <Link href="/napriamy" className="btn btn--secondary w-full sm:w-auto">
                Переглянути послуги
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Підказка про скрол на десктопі */}
      <a
        href="#about"
        className="absolute bottom-6 left-6 z-10 hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-medium text-ink shadow-[0_10px_30px_-14px_rgba(14,23,38,0.5)] transition-colors duration-150 hover:bg-sun xl:inline-flex"
      >
        Гортайте
        <ArrowDown size={15} strokeWidth={2} aria-hidden />
      </a>
    </section>
  );
}
