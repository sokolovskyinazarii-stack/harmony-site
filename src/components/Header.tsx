"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { center, navLinks } from "@/content/data";
import { asset } from "@/lib/asset";
import { gmailComposeUrl } from "@/lib/gmail";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const gmailUrl = gmailComposeUrl({ to: center.email });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white">
        <div className="wrap flex h-[60px] items-center justify-between gap-4 md:h-[72px]">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="НРЦ «ГАРМОНІЯ» — на головну"
            onClick={() => setOpen(false)}
          >
            <Image
              src={asset("/brand/logo-icon.png")}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-[10px] object-cover ring-1 ring-black/10"
            />
            <span className="min-w-0">
              <span className="block text-[17px] font-semibold leading-none tracking-[-0.01em] md:text-[18px]">
                НРЦ «ГАРМОНІЯ»
              </span>
              <span className="mt-1 hidden text-[12px] leading-tight text-muted xl:block">
                Багатопрофільний навчально-реабілітаційний центр
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Основна навігація">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`nav-word text-[15px] font-medium transition-colors ${
                    active ? "text-ink" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <a
                href={center.phoneHref}
                className="btn btn--primary !h-11 !px-5 !text-[15px]"
              >
                <Phone size={16} strokeWidth={1.8} aria-hidden />
                Зателефонувати
              </a>
            </div>
            <button
              type="button"
              aria-label={open ? "Закрити меню" : "Відкрити меню"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-[12px] border border-ink/20 text-ink transition-colors duration-150 hover:bg-ink/5 lg:hidden"
            >
              {open ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-x-0 bottom-0 top-[60px] z-40 overflow-y-auto bg-white md:top-[72px] lg:hidden"
          >
            <div className="wrap flex min-h-full flex-col py-4">
              <nav aria-label="Мобільна навігація">
                {navLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex h-14 items-center justify-between border-b border-line text-[20px] font-medium ${
                        active ? "text-accent" : "text-ink"
                      }`}
                    >
                      {link.label}
                      <span aria-hidden className="text-muted">
                        →
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto pt-8 pb-6">
                <a
                  href={center.phoneHref}
                  onClick={() => setOpen(false)}
                  className="btn btn--primary w-full"
                >
                  <Phone size={17} strokeWidth={1.8} aria-hidden />
                  Зателефонувати
                </a>
                <p className="mt-4 text-[14px] leading-relaxed text-muted">
                  {center.addressFull}
                  <br />
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    {center.email}
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
