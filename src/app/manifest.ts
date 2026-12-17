import type { MetadataRoute } from "next";
import { BASE_PATH, asset } from "@/lib/asset";

// Потрібно для output: "export" — маніфест генерується під час збірки
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "КЗ ЛОР «Багатопрофільний навчально-реабілітаційний центр «ГАРМОНІЯ»»",
    short_name: "НРЦ «ГАРМОНІЯ»",
    description:
      "Навчання й реабілітація дітей з особливими освітніми потребами в Бориславі: освіта, реабілітація, психолого-педагогічний супровід і позакласне життя.",
    lang: "uk",
    start_url: `${BASE_PATH}/`,
    scope: `${BASE_PATH}/`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: asset("/brand/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: asset("/brand/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
