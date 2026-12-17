import type { Metadata } from "next";
import { Directions } from "@/components/Directions";
import { ServicesCatalog } from "@/components/ServicesCatalog";

export const metadata: Metadata = {
  title: "Напрями і послуги",
  description:
    "Освіта і розвиток, реабілітація, психолого-педагогічний супровід і позакласне життя НРЦ «ГАРМОНІЯ»: напрями та каталог послуг.",
};

export default function NapriamyPage() {
  return (
    <>
      <section className="bg-white pb-[40px] pt-[44px] sm:pt-[64px] md:pt-[52px]">
        <div className="wrap">
          <h1 className="max-w-[900px] text-[44px] font-semibold leading-[0.96] tracking-[-0.04em] sm:text-[68px] xl:text-[84px]">
            Напрями і послуги
          </h1>
        </div>
      </section>
      <Directions />
      <ServicesCatalog />
    </>
  );
}
