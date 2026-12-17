import type { Metadata } from "next";
import { Statement } from "@/components/Statement";
import { Path } from "@/components/Path";
import { Documents } from "@/components/Documents";

export const metadata: Metadata = {
  title: "Вступ",
  description:
    "Як зарахувати дитину до НРЦ «ГАРМОНІЯ»: чотири кроки, перелік документів і контакти для консультації.",
};

export default function VstupPage() {
  return (
    <>
      <Statement as="h1" />
      <Path />
      <Documents />
    </>
  );
}
