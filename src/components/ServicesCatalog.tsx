"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  categoryTitle,
  center,
  services,
  type CategoryId,
  type Service,
} from "@/content/data";
import { gmailComposeUrl } from "@/lib/gmail";

type Filter = CategoryId | "all";

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "Усі" },
  { id: "education", label: "Освіта" },
  { id: "rehab", label: "Реабілітація" },
  { id: "support", label: "Супровід" },
  { id: "life", label: "Позакласне життя" },
];

export function ServicesCatalog() {
  const reduce = useReducedMotion();
  const [category, setCategory] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Service | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.short.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  function resetFilters() {
    setCategory("all");
    setQuery("");
  }

  return (
    <>
      <section
        id="services"
        data-nav-label="Послуги"
        className="relative bg-surface pb-[96px] pt-[88px]"
      >
        <div className="wrap">
          <h2 className="text-[40px] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-[56px] xl:text-[64px]">
            Послуги
          </h2>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Фільтр за напрямом"
            >
              {tabs.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(tab.id)}
                    className={`h-11 rounded-full border px-5 text-[15px] font-medium transition-colors duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-white text-ink hover:border-ink/40"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-[320px]">
              <label htmlFor="service-search" className="sr-only">
                Пошук послуги за назвою
              </label>
              <Search
                size={18}
                strokeWidth={1.8}
                aria-hidden
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                id="service-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Знайти послугу"
                autoComplete="off"
                className="h-11 w-full rounded-[12px] border border-line bg-white pl-10 pr-10 text-[16px] text-ink placeholder:text-muted/75 transition-colors duration-150 focus:border-accent focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Очистити пошук"
                  className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  <X size={16} strokeWidth={2} aria-hidden />
                </button>
              )}
            </div>
          </div>

          <p aria-live="polite" className="sr-only">
            Знайдено послуг: {filtered.length}
          </p>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-[20px] border border-line bg-white p-10 text-center">
              <p className="text-[18px] font-medium">
                За цим запитом нічого не знайдено
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn btn--secondary mt-6"
              >
                Скинути пошук
              </button>
            </div>
          ) : (
            <motion.div
              layout={!reduce}
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filtered.map((s) => (
                  <motion.button
                    key={s.id}
                    type="button"
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                    onClick={() => setSelected(s)}
                    className="card-lift group flex min-h-[204px] cursor-pointer flex-col rounded-[20px] border border-line bg-white p-6 text-left"
                  >
                    <span className="text-[13px] font-medium text-muted">
                      {categoryTitle[s.category]}
                    </span>
                    <span className="mt-2 text-[19px] font-medium leading-[1.25] tracking-[-0.01em] text-ink">
                      {s.title}
                    </span>
                    <span className="mt-2 text-[15px] leading-[1.55] text-muted">
                      {s.short}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-medium text-accent">
                      Детальніше
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2}
                        aria-hidden
                        className="transition-transform duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <ServiceModal service={selected} onClose={() => setSelected(null)} />
    </>
  );
}

type FormState = { name: string; phone: string; comment: string };
type FormErrors = { name?: string; phone?: string };
type MailDraft = { gmailUrl: string; mailtoUrl: string };

function ServiceModal({
  service,
  onClose,
}: {
  service: Service | null;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!service) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])',
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastFocus.current?.focus?.();
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div
            className="absolute inset-0 bg-ink/60"
            aria-hidden
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            tabIndex={-1}
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[94svh] w-full max-w-[960px] flex-col overflow-hidden rounded-t-[24px] bg-white shadow-[0_40px_90px_-30px_rgba(14,23,38,0.6)] sm:rounded-[24px]"
          >
            <div className="overflow-y-auto overscroll-contain">
              {/* Липка шапка картки */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-line bg-white px-5 py-3 sm:px-8">
                <p className="text-[14px] font-medium text-muted">
                  {categoryTitle[service.category]}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Закрити картку послуги"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-white text-ink transition-colors duration-150 hover:bg-surface"
                >
                  <X size={20} strokeWidth={1.8} aria-hidden />
                </button>
              </div>

              {/* Фото на всю ширину, без обрізання */}
              <img
                src={service.image}
                alt={service.imageAlt}
                className="block h-auto w-full bg-surface"
              />

              <div className="grid gap-10 p-6 sm:p-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:p-10">
                {/* Опис */}
                <div>
                  <h3
                    id="service-modal-title"
                    className="text-[30px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[38px]"
                  >
                    {service.title}
                  </h3>
                  <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.7] text-ink/85">
                    {service.description}
                  </p>

                  <dl className="mt-8 border-t border-line text-[15px]">
                    <div className="grid grid-cols-[112px_1fr] gap-4 border-b border-line py-3.5">
                      <dt className="text-muted">Для кого</dt>
                      <dd className="font-medium">{service.who}</dd>
                    </div>
                    <div className="grid grid-cols-[112px_1fr] gap-4 border-b border-line py-3.5">
                      <dt className="text-muted">Формат</dt>
                      <dd className="font-medium">{service.format}</dd>
                    </div>
                    <div className="grid grid-cols-[112px_1fr] gap-4 border-b border-line py-3.5">
                      <dt className="text-muted">Телефон</dt>
                      <dd className="font-medium">
                        <a
                          href={center.phoneHref}
                          className="text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                        >
                          {center.phonePrimary}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Форма заявки */}
                <ServiceForm key={service.id} service={service} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputBase =
  "h-12 w-full rounded-[12px] border bg-white px-4 text-[16px] text-ink outline-none transition-colors duration-150 focus:border-accent";

function ServiceForm({ service }: { service: Service }) {
  const [form, setForm] = useState<FormState>({ name: "", phone: "", comment: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState<MailDraft | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Вкажіть ім’я";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 9) next.phone = "Вкажіть номер телефону, наприклад 097 123 45 67";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setDraft(null);
      setStatus("Перевірте поля форми.");
      document.getElementById(next.name ? "svc-name" : "svc-phone")?.focus();
      return;
    }
    const subject = `Запит щодо послуги: ${service.title}`;
    const body = [
      "Вітаю!",
      `Цікавить послуга «${service.title}».`,
      `Ім’я: ${form.name.trim()}`,
      `Телефон: ${form.phone.trim()}`,
      form.comment.trim() ? `Коментар: ${form.comment.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const gmailUrl = gmailComposeUrl({ to: center.email, subject, body });
    const mailtoUrl = `mailto:${center.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ gmailUrl, mailtoUrl });
    setStatus(
      "Відкриваємо Gmail у новій вкладці: перевірте лист, за потреби відредагуйте текст і натисніть «Надіслати».",
    );
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="self-start rounded-[20px] bg-surface p-6 sm:p-7"
    >
      <h4 className="text-[21px] font-medium leading-tight tracking-[-0.01em]">
        Заявка на послугу
      </h4>
      <p className="mt-1.5 text-[14px] leading-[1.55] text-muted">
        Заповніть поля — у новій вкладці відкриється Gmail із готовим листом на{" "}
        {center.email}. Текст можна відредагувати перед надсиланням.
      </p>

      <div className="mt-5">
        <label htmlFor="svc-name" className="mb-1.5 block text-[14px] font-medium">
          Ім’я
        </label>
        <input
          id="svc-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Наприклад, Олена"
          value={form.name}
          onChange={(e) => {
            setForm((f) => ({ ...f, name: e.target.value }));
            if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
          }}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "svc-name-err" : undefined}
          className={`${inputBase} ${errors.name ? "border-red-700" : "border-line"}`}
        />
        {errors.name && (
          <p id="svc-name-err" className="mt-1.5 text-[13px] text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label htmlFor="svc-phone" className="mb-1.5 block text-[14px] font-medium">
          Телефон
        </label>
        <input
          id="svc-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="097 123 45 67"
          value={form.phone}
          onChange={(e) => {
            setForm((f) => ({ ...f, phone: e.target.value }));
            if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
          }}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "svc-phone-err" : undefined}
          className={`${inputBase} ${errors.phone ? "border-red-700" : "border-line"}`}
        />
        {errors.phone && (
          <p id="svc-phone-err" className="mt-1.5 text-[13px] text-red-700">
            {errors.phone}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label htmlFor="svc-comment" className="mb-1.5 block text-[14px] font-medium">
          Коментар <span className="font-normal text-muted">(не обов’язково)</span>
        </label>
        <textarea
          id="svc-comment"
          name="comment"
          rows={3}
          placeholder="Вік дитини, запитання"
          value={form.comment}
          onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))}
          className="w-full resize-none rounded-[12px] border border-line bg-white px-4 py-3 text-[16px] leading-[1.5] text-ink outline-none transition-colors duration-150 placeholder:text-muted/70 focus:border-accent"
        />
      </div>

      <button type="submit" className="btn btn--primary mt-5 w-full">
        Сформувати лист
      </button>

      <p role="status" aria-live="polite" className="mt-3 text-[13px] leading-[1.55] text-muted">
        {status}
      </p>

      {draft && (
        <p className="mt-1 text-[13px] leading-[1.55] text-muted">
          Вкладка не відкрилася?{" "}
          <a
            href={draft.gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
          >
            Відкрити лист у Gmail
          </a>{" "}
          або{" "}
          <a
            href={draft.mailtoUrl}
            className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
          >
            у поштовій програмі
          </a>
          .
        </p>
      )}

      <p className="mt-2 text-[13px] leading-[1.55] text-muted">
        Або зателефонуйте:{" "}
        <a
          href={center.phoneHref}
          className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
        >
          {center.phonePrimary}
        </a>
      </p>
    </form>
  );
}
