import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { BuilderClient } from "./BuilderClient";

export const metadata: Metadata = createMetadata({
  title: "CV Builder — Buat CV Online Gratis | CV Online",
  description: "Edit CV Anda dengan mudah. Pilih tema, isi informasi, dan download PDF langsung. Gratis, tanpa login.",
  path: "/builder",
});

export default function BuilderPage() {
  return <BuilderClient />;
}
