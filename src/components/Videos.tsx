"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Play, X } from "lucide-react";
import "plyr/dist/plyr.css";
import type Plyr from "plyr";
import { videos, type VideoItem } from "@/content/data";

const EASE_UI = [0.2, 0.8, 0.2, 1] as const;

const plyrI18n = {
  restart: "Спочатку",
  rewind: "Назад на {seektime} с",
  play: "Відтворити",
  fastForward: "Вперед на {seektime} с",
  seek: "Перемотування",
  played: "Відтворено",
  buffered: "Завантажено",
  currentTime: "Поточний час",
  duration: "Тривалість",
  volume: "Гучність",
  mute: "Вимкнути звук",
  unmute: "Увімкнути звук",
  enableCaptions: "Увімкнути субтитри",
  disableCaptions: "Вимкнути субтитри",
  enterFullscreen: "На весь екран",
  exitFullscreen: "Вийти з повноекранного режиму",
  frameTitle: "Відеоплеєр",
  captions: "Субтитри",
  settings: "Налаштування",
  pip: "Картинка в картинці",
  menuBack: "Назад",
  speed: "Швидкість",
  normal: "Звичайна",
  quality: "Якість",
  loop: "Повтор",
  start: "Початок",
  end: "Кінець",
  all: "Усе",
  reset: "Скинути",
  disabled: "Вимкнено",
  enabled: "Увімкнено",
};

export function Videos() {
  const [open, setOpen] = useState<VideoItem | null>(null);

  return (
    <>
      <section
        id="videos"
        data-nav-label="Відео"
        className="relative bg-white pb-[88px] pt-[48px] sm:pt-[68px] md:pt-[56px]"
      >
        <div className="wrap">
          <h1 className="text-[48px] font-semibold leading-[0.96] tracking-[-0.04em] sm:text-[68px] xl:text-[84px]">
            Відео
          </h1>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {videos.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setOpen(v)}
                className="card-lift group flex cursor-pointer flex-col rounded-[20px] border border-line bg-white p-3 text-left"
                aria-label={`Дивитись відео «${v.title}» (${v.duration})`}
              >
                <span className="relative block aspect-video overflow-hidden rounded-[14px] bg-ink">
                  <Image
                    src={v.poster}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-ink shadow-[0_10px_24px_-10px_rgba(14,23,38,0.6)] transition-transform duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-105">
                      <Play
                        size={22}
                        strokeWidth={1.8}
                        fill="currentColor"
                        aria-hidden
                        className="ml-0.5"
                      />
                    </span>
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-full bg-ink/85 px-2.5 py-1 text-[13px] font-medium tabular-nums text-white">
                    {v.duration}
                  </span>
                </span>
                <span className="flex items-baseline justify-between gap-3 px-2 pb-2 pt-4">
                  <span className="text-[19px] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {v.title}
                  </span>
                  <span className="shrink-0 text-[14px] font-medium text-accent">
                    Дивитись
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <VideoModal video={open} onClose={() => setOpen(null)} />
    </>
  );
}

function VideoModal({
  video,
  onClose,
}: {
  video: VideoItem | null;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<Plyr | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!video) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastFocus.current?.focus?.();
    };
  }, [video, onClose]);

  // Plyr: власний відеоплеєр із керуванням, швидкістю та українським інтерфейсом
  useEffect(() => {
    if (!video || !videoRef.current) return;
    const el = videoRef.current;
    let cancelled = false;

    import("plyr").then(({ default: PlyrCtor }) => {
      if (cancelled) return;
      const options: Plyr.Options = {
        controls: [
          "play-large",
          "play",
          "progress",
          "current-time",
          "duration",
          "mute",
          "volume",
          "settings",
          "fullscreen",
        ],
        settings: ["speed"],
        speed: { selected: 1, options: [0.75, 1, 1.25, 1.5] },
        tooltips: { controls: true, seek: true },
        autoplay: true,
        i18n: plyrI18n,
      };
      const player = new PlyrCtor(el, options);
      playerRef.current = player;
      const started = player.play();
      if (started && typeof started.catch === "function") {
        started.catch(() => {
          /* автозапуск може бути заблоковано — користувач натисне «Відтворити» */
        });
      }
    });

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy();
      } catch {
        /* плеєр уже знищено */
      }
      playerRef.current = null;
    };
  }, [video]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_UI }}
        >
          <div className="absolute inset-0 bg-ink/75" aria-hidden onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Відео «${video.title}»`}
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[1000px] overflow-hidden rounded-[20px] bg-white shadow-[0_40px_90px_-30px_rgba(14,23,38,0.7)]"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3">
              <p className="text-[17px] font-medium">{video.title}</p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Закрити відео"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors duration-150 hover:bg-surface"
              >
                <X size={20} strokeWidth={1.8} aria-hidden />
              </button>
            </div>
            <video
              key={video.id}
              ref={videoRef}
              className="aspect-video w-full bg-ink"
              playsInline
              poster={video.poster}
              preload="metadata"
            >
              <source src={video.src} type="video/mp4" />
            </video>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
