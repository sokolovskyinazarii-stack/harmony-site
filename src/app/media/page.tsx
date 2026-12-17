import type { Metadata } from "next";
import { Videos } from "@/components/Videos";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Відео і фото",
  description:
    "Відео з YouTube-каналу «Моя ГАРМОНІЯ» та фотогалерея навчально-реабілітаційного центру «ГАРМОНІЯ».",
};

export default function MediaPage() {
  return (
    <>
      <Videos />
      <Gallery />
    </>
  );
}
