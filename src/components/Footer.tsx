import Link from "next/link";
import { Phone } from "lucide-react";
import { center, navLinks } from "@/content/data";
import { gmailComposeUrl } from "@/lib/gmail";

export function Footer() {
  const year = new Date().getFullYear();
  const gmailUrl = gmailComposeUrl({ to: center.email });

  return (
    <footer id="contacts" className="relative bg-sun text-ink">
      <div className="wrap pb-10 pt-[104px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <h2 className="max-w-[640px] text-[38px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[52px] lg:text-[60px]">
              Зателефонуйте — розкажемо про зарахування
            </h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={center.phoneHref} className="btn btn--primary w-full sm:w-auto">
                <Phone size={17} strokeWidth={1.8} aria-hidden />
                Зателефонувати
              </a>
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary w-full sm:w-auto"
              >
                Написати на пошту
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <dl className="space-y-5 text-[16px] leading-[1.55]">
              <div>
                <dt className="text-[14px] font-medium text-ink/65">Адреса</dt>
                <dd className="mt-1 font-medium">
                  {center.addressFull}
                  <br />
                  <a
                    href={center.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    Прокласти маршрут
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[14px] font-medium text-ink/65">Телефони</dt>
                <dd className="mt-1 font-medium">
                  <a
                    href={center.phoneHref}
                    className="underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    {center.phonePrimary}
                  </a>
                  <br />
                  <a
                    href={center.phoneHref2}
                    className="underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    {center.phoneSecondary}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[14px] font-medium text-ink/65">Пошта</dt>
                <dd className="mt-1 font-medium">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    {center.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[14px] font-medium text-ink/65">У мережі</dt>
                <dd className="mt-1 flex flex-wrap gap-x-6 gap-y-1 font-medium">
                  <a
                    href={center.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    Facebook-група
                  </a>
                  <a
                    href={center.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    YouTube-канал
                  </a>
                  <a
                    href={center.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    nrcharmony.xyz
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ink/20 pt-6 text-[13px] leading-relaxed text-ink/75">
          <nav aria-label="Сторінки сайту" className="flex flex-wrap gap-x-6 gap-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <p>© {year} {center.fullName}</p>
            <p className="max-w-[560px] md:text-right">
              Фото й відео — з офіційного сайту закладу та YouTube-каналу «Моя
              ГАРМОНІЯ».
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
