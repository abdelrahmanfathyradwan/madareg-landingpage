import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "الدورة الصيفية لتحفيظ القرآن الكريم | مركز مدارج",
  description:
    "سجّل أبناءك في الدورة الصيفية لتحفيظ القرآن الكريم بمركز مدارج لتعليم القرآن الكريم في قرية المسلمي. بيئة تربوية آمنة ومعلمون مؤهلون.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable}`} >
      <body className="min-h-screen font-[family-name:var(--font-cairo)]">
        <Navbar />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
