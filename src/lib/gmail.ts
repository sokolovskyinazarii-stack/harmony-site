// Чернетка листа у вебверсії Gmail: відкривається в новій вкладці браузера,
// текст можна відредагувати перед надсиланням. На відміну від mailto:,
// не залежить від поштової програми, налаштованої на пристрої.

export function gmailComposeUrl({
  to,
  subject,
  body,
}: {
  to: string;
  subject?: string;
  body?: string;
}): string {
  const params = [
    "view=cm",
    "fs=1",
    `to=${encodeURIComponent(to)}`,
    subject ? `su=${encodeURIComponent(subject)}` : "",
    body ? `body=${encodeURIComponent(body)}` : "",
  ].filter(Boolean);

  return `https://mail.google.com/mail/?${params.join("&")}`;
}
