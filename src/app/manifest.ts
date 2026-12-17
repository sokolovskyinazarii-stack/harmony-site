import type { MetadataRoute } from "next";

// Потрібно для output: "export" — маніфест генерується під час збірки
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "КЗ ЛОР «Багатопрофільний навчально-реабілітаційний центр «ГАРМОНІЯ»»",
    short_name: "НРЦ «ГАРМОНІЯ»",
    description:
      "Навчання й реабілітація дітей з особливими освітніми потребами в Бориславі: освіта, реабілітація, психолого-педагогічний супровід і позакласне життя.",
    lang: "uk",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
