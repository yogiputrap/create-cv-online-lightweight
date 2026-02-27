import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://cvonline.id";
export const SITE_NAME = "CV Online Gratis";
export const SITE_DESCRIPTION = "Buat CV online gratis, cepat, dan mudah tanpa perlu daftar. Pilih dari berbagai template CV profesional, edit langsung di browser, dan download PDF berkualitas tinggi.";

interface PageMetaOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export function createMetadata(opts: PageMetaOptions): Metadata {
  const url = `${SITE_URL}${opts.path || ""}`;
  const image = opts.image || `${SITE_URL}/og-image.jpg`;
  return {
    title: opts.title,
    description: opts.description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: { title: opts.title, description: opts.description, url, siteName: SITE_NAME, images: [{ url: image, width: 1200, height: 630, alt: opts.title }], locale: "id_ID", type: "website" },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
    robots: opts.noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export interface FAQItem { question: string; answer: string; }

export function websiteSchema() {
  return { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION,
    potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` }, "query-input": "required name=search_term_string" } };
}

export function faqSchema(faqs: FAQItem[]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })) };
}

export function articleSchema(opts: { title: string; description: string; url: string; datePublished: string; dateModified: string; image?: string }) {
  return { "@context": "https://schema.org", "@type": "Article", headline: opts.title, description: opts.description, url: opts.url, datePublished: opts.datePublished, dateModified: opts.dateModified,
    image: opts.image || `${SITE_URL}/og-image.jpg`, publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL } };
}

export const LANDING_FAQS: FAQItem[] = [
  { question: "Bagaimana cara buat CV online gratis di sini?", answer: "Cukup klik tombol 'Mulai Buat CV', isi informasi profil, pengalaman kerja, pendidikan, dan skill Anda melalui form yang mudah dipahami. CV Anda tersimpan otomatis di browser tanpa perlu daftar atau login." },
  { question: "Apakah benar-benar gratis tanpa biaya tersembunyi?", answer: "Ya, 100% gratis. Tidak ada biaya berlangganan, tidak ada watermark, tidak ada batasan download. Semua fitur termasuk export PDF tersedia gratis sepenuhnya." },
  { question: "Apakah data CV saya aman?", answer: "Data CV Anda tersimpan sepenuhnya di browser Anda (menggunakan IndexedDB/localStorage), bukan di server kami. Kami tidak pernah melihat atau menyimpan data pribadi Anda." },
  { question: "Apakah perlu membuat akun atau login?", answer: "Tidak perlu sama sekali. Anda bisa langsung membuat dan mengedit CV tanpa registrasi. Data otomatis tersimpan di browser Anda." },
  { question: "Bagaimana cara export CV ke PDF?", answer: "Setelah selesai mengedit, klik tombol 'Download PDF' di bagian atas builder. Fitur ini menggunakan print CSS yang dioptimalkan untuk menghasilkan PDF A4 yang rapi dan profesional." },
  { question: "Apa itu CV ATS-friendly dan mengapa penting?", answer: "CV ATS-friendly (Applicant Tracking System) dirancang agar mudah dibaca oleh sistem otomatis perusahaan. Template ATS kami menggunakan format single-column, font standar, dan struktur yang jelas agar CV Anda lolos seleksi sistem." },
  { question: "Berapa banyak template CV yang tersedia?", answer: "Saat ini tersedia 7 template: Professional, Black & White, Creative, Colorful, Minimal, Modern, dan ATS-Friendly. Setiap template dirancang oleh desainer profesional dan dioptimalkan untuk cetak." },
  { question: "Bisakah saya menggunakan di handphone (mobile)?", answer: "Ya! Aplikasi ini mobile-first dan responsif. Di smartphone, Anda bisa beralih antara mode Editor dan Preview dengan mudah menggunakan tombol tab di bagian atas." },
  { question: "Apakah bisa import/export data CV?", answer: "Ya. Anda bisa export data CV ke format JSON untuk backup, dan import kembali kapan saja. Fitur ini berguna untuk pindah perangkat atau membuat salinan cadangan." },
  { question: "Bagaimana jika saya ganti browser atau reset HP, apakah CV hilang?", answer: "Data tersimpan di browser lokal, sehingga jika ganti browser atau reset perangkat, data bisa hilang. Kami sarankan selalu export JSON sebagai backup, dan juga download PDF secara berkala." },
];
