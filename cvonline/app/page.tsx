"use client";

import Link from "next/link";
import { THEME_LIST } from "@/lib/themes";
import { createMetadata, from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FileText, ChevronRight, Star, Users, Globe, CheckCircle, Zap, Download, Palette, RefreshCw, Lock } from "lucide-react";

export const metadata = createMetadata({
  title: "Buat CV Online Gratis — Template Profesional | CV Online",
  description: "Buat CV online gratis dengan mudah. Pilih dari 7 template profesional, edit di browser, download PDF tanpa login.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="border-b sticky top-0 z-40 bg-background/95 backdrop-blur">
        <div className="container max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg text-primary flex items-center gap-2"><FileText className="h-5 w-5" />CV Online</Link>
          <Button asChild size="sm"><Link href="/builder">Mulai Buat CV</Link></Button>
        </div>
      </header>

      <main>
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-primary/5 to-background">
          <div className="container max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Gratis Selamanya</Badge>
            <h1 className="text-4xl md:text-5xl font-bold">Buat CV Online Gratis</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Platform buat CV online gratis terlengkap. Pilih template, edit di browser, download PDF tanpa login.
            </p>
            <div className="flex gap-3 justify-center mt-8">
              <Button size="lg" asChild><Link href="/builder">Mulai Buat CV <ChevronRight className="ml-1 h-4 w-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link href="/tema">Lihat Template</Link></Button>
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">Semua Fitur yang Anda Butuhkan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <Zap className="h-5 w-5" />, title: "Cepat", desc: "CV siap dalam 10 menit." },
                { icon: <Lock className="h-5 w-5" />, title: "Tanpa Login", desc: "Data tersimpan di browser Anda." },
                { icon: <Download className="h-5 w-5" />, title: "Download PDF", desc: "Export PDF A4, langsung dikirim." },
                { icon: <Palette className="h-5 w-5" />, title: "7 Tema", desc: "Professional hingga ATS-Friendly." },
                { icon: <RefreshCw className="h-5 w-5" />, title: "Autosave", desc: "Tersimpan otomatis." },
              ].map((f) => (
                <div key={f.title} className="p-5 rounded-xl border">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">{f.icon}</div>
                  <h3 className="font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-muted/30" id="faq">
          <div className="container max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">Pertanyaan Umum</h2>
            <div className="space-y-3">
              {[
                "Bagaimana cara buat CV online gratis?",
                "Apakah gratis?",
                "Apakah data aman?",
                "Perlu login?",
              ].map((q, i) => (
                <details key={i} className="border rounded-lg p-4">
                  <summary className="font-medium cursor-pointer">{q}</summary>
                  <p className="text-sm text-muted-foreground mt-2">{i === 0 ? "Ya, cukup klik tomb 'Mulai Buat CV' untuk memulai CV Anda otomatis tersimpan di browser." : (i === 1 ? "Ya, semuanya gratis tanpa login." : (i === 2 ? "Ya, dengan tombol di toolbar atas pilih 'Download PDF' untuk export." : (i === 3 ? "Ya, gunakan import/export JSON untuk backup." : (i === 4 ? "Ya, template sudah lengkap dengan fitur ini!"}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Siap Buat CV Sekarang?</h2>
            <Button size="lg" asChild><Link href="/builder">Mulai Buat CV<ChevronRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 px-4 mt-auto">
        <div className="container max-w-6xl mx-auto text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CV Online. Gratis selamanya.</p>
        </div>
      </footer>
    </div>
  );
}
