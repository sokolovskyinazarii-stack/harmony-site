import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { Header } from "@/components/Header";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import { Footer } from "@/components/Footer";
import { SectionNav } from "@/components/SectionNav";
import { asset } from "@/lib/asset";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["cyrillic", "latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "НРЦ «ГАРМОНІЯ» — навчання й реабілітація дітей у Бориславі",
    template: "%s — НРЦ «ГАРМОНІЯ»",
  },
  description:
    "Багатопрофільний навчально-реабілітаційний центр «ГАРМОНІЯ» у Бориславі: освіта, реабілітація, психолого-педагогічний супровід і позакласне життя.",
  // Іконки лежать у public/ і підключаються явно з basePath — однаково на всіх сторінках
  // (файлові конвенції Next для /favicon.ico на головній із basePath давали пропуск лінка).
  icons: {
    icon: [
      { url: asset("/favicon.ico"), type: "image/x-icon" },
      { url: asset("/brand/icon-512.png"), type: "image/png", sizes: "512x512" },
    ],
    apple: [
      {
        url: asset("/brand/apple-icon.png"),
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  other: {
    "page-type": "service",
    "site-kind": "other",
  },
  openGraph: {
    title: "НРЦ «ГАРМОНІЯ» — навчання й реабілітація в Бориславі",
    description:
      "Комунальний навчально-реабілітаційний центр Львівської обласної ради для дітей з особливими освітніми потребами.",
    locale: "uk_UA",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      data-type="service"
      className={`${onest.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg font-sans text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-[10px] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Перейти до вмісту
        </a>
        <Header />
        <PartnerMarquee />
        <main id="main">{children}</main>
        <Footer />
        <SectionNav />
      </body>
    </html>
  );
}
