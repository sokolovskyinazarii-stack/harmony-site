import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white pb-[96px] pt-[88px] sm:pt-[116px] md:pt-[104px]">
      <div className="wrap">
        <p className="text-[15px] font-semibold text-accent">404</p>
        <h1 className="mt-3 text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-[76px]">
          Сторінку не знайдено
        </h1>
        <p className="mt-5 max-w-[520px] text-[17px] leading-[1.65] text-muted">
          Можливо, посилання застаріле. Перейдіть на головну або відкрийте
          напрями й послуги.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn--primary">
            На головну
          </Link>
          <Link href="/napriamy" className="btn btn--secondary">
            Напрями і послуги
          </Link>
        </div>
      </div>
    </section>
  );
}
