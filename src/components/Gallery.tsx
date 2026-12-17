"use client";

import { useCallback, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { gallery } from "@/content/data";

const slides = gallery.map((g) => ({
  src: g.src,
  alt: g.alt,
  width: g.width,
  height: g.height,
  description: g.alt,
}));

export function Gallery() {
  const [index, setIndex] = useState(-1);
  const close = useCallback(() => setIndex(-1), []);

  return (
    <section
      id="gallery"
      data-nav-label="Фотогалерея"
      className="bg-surface pb-[96px] pt-[96px]"
    >
      <div className="wrap">
        <h2 className="text-[48px] font-semibold leading-[0.96] tracking-[-0.04em] sm:text-[68px] xl:text-[84px]">
          Фотогалерея
        </h2>

        <div className="mt-12 columns-2 gap-4 md:columns-3 md:gap-6 xl:columns-4">
          {gallery.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Відкрити фото: ${item.alt}`}
              className="group relative mb-4 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-[20px] bg-white text-left md:mb-6"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-200 group-hover:bg-ink/10"
              />
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={close}
        slides={slides}
        plugins={[Thumbnails, Zoom, Counter, Captions]}
        labels={{
          Previous: "Попереднє фото",
          Next: "Наступне фото",
          Close: "Закрити",
          Slide: "Фото",
          Carousel: "Фотогалерея",
          Lightbox: "Перегляд фотографій",
          "Photo gallery": "Фотогалерея",
          Thumbnails: "Мініатюри",
          "Zoom in": "Збільшити",
          "Zoom out": "Зменшити",
          "{index} of {total}": "{index} з {total}",
        }}
        thumbnails={{
          position: "bottom",
          width: 96,
          height: 72,
          border: 2,
          borderRadius: 10,
          padding: 4,
          gap: 8,
          showToggle: false,
          vignette: true,
        }}
        captions={{
          descriptionTextAlign: "center",
          descriptionMaxLines: 2,
          showToggle: false,
        }}
        zoom={{ maxZoomPixelRatio: 3 }}
        counter={{ separator: "/" }}
        carousel={{ padding: 16, spacing: 24, preload: 20 }}
        animation={{ fade: 220, swipe: 280 }}
        controller={{ closeOnBackdropClick: true }}
        styles={{
          container: { backgroundColor: "rgba(14, 23, 38, 0.96)" },
        }}
      />
    </section>
  );
}
