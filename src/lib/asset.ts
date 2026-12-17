// Базовий шлях для статичного хостингу в підкаталозі (напр. GitHub Pages: /harmony-site).
// Якщо NEXT_PUBLIC_BASE_PATH не заданий (локальна розробка, хостинг у корені) — шлях без змін.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Додає basePath до внутрішнього шляху файлу з public/ (напр. "/new/hero.jpg"). */
export function asset(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith("//")) return path;
  return `${BASE_PATH}${path}`;
}
