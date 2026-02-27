import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Buat CV Online Gratis — Template Profesional | CV Online",
  description: "Buat CV online gratis dengan mudah dan cepat. Pilih dari 7 template CV profesional, edit di browser, download PDF langsung tanpa daftar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">{children}</body>
    </html>
  );
}
