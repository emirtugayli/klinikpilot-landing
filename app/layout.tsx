import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "KlinikPilot | WhatsApp Randevu Otomasyonu",
  description:
    "Klinikler için WhatsApp randevu otomasyon sistemi. Çift randevuyu engelleyin, no-show oranını azaltın.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "KlinikPilot | WhatsApp Randevu Otomasyonu",
    description:
      "Klinikler için WhatsApp randevu otomasyon sistemi. Çift randevuyu engelleyin, no-show oranını azaltın.",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-zinc-50 text-slate-900 antialiased">
        <a
          href="#ana-icerik"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0b397b] focus:shadow"
        >
          İçeriğe geç
        </a>
        {children}
      </body>
    </html>
  );
}

