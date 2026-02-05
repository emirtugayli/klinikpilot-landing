 "use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DemoPage({
  searchParams
}: {
  searchParams?: { paket?: string };
}) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const paket = searchParams?.paket === "advanced" ? "KlinikPilot Advanced" : "KlinikPilot";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSending(true);

    const form = e.currentTarget;
    const payload = {
      adSoyad: (form.elements.namedItem("adSoyad") as HTMLInputElement).value.trim(),
      klinikAdi: (form.elements.namedItem("klinikAdi") as HTMLInputElement).value.trim(),
      telefon: (form.elements.namedItem("telefon") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim() || undefined,
      paket: (form.elements.namedItem("paket") as HTMLSelectElement).value,
      not: (form.elements.namedItem("not") as HTMLTextAreaElement).value.trim() || undefined,
    };

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error ?? "Bir hata oluştu. Lütfen tekrar deneyin.");
        setSending(false);
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <Section
        id="demo-form"
        align="center"
        eyebrow="Demo Talebi"
        title="KlinikPilot için Demo Talep Edin"
        description={
          <>
            Klinik ekibinizin WhatsApp randevu akışını birlikte inceleyelim.
            <br />
            Formu doldurun, en geç 1 iş günü içinde sizi arayalım.
          </>
        }
      >
        <div className="mx-auto max-w-xl">
          <Card className="border-slate-200 bg-white p-6 sm:p-7 shadow-subtle text-sm">
            {submitted ? (
              <div className="space-y-3 text-center">
                <h2 className="text-base font-semibold text-slate-900">
                  Talebiniz alındı.
                </h2>
                <p className="text-sm text-slate-700">
                  KlinikPilot ekibi, ilettiğiniz bilgiler üzerinden en kısa sürede
                  sizinle iletişime geçecek.
                </p>
                <p className="text-xs text-slate-500">
                  Genellikle aynı gün içinde, en geç 1 iş günü içerisinde dönüş
                  yapıyoruz.
                </p>
                <div className="pt-2">
                  <Link href="/">
                    <Button variant="secondary" size="md">
                      Ana sayfaya dön
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                {error && (
                  <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">
                    {error}
                  </div>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="adSoyad"
                      className="text-xs font-medium text-slate-700"
                    >
                      Ad Soyad<span className="text-red-500">*</span>
                    </label>
                    <input
                      id="adSoyad"
                      name="adSoyad"
                      required
                      className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary"
                      placeholder="Örn. Ayşe Demir"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="klinikAdi"
                      className="text-xs font-medium text-slate-700"
                    >
                      Klinik / Muayenehane Adı<span className="text-red-500">*</span>
                    </label>
                    <input
                      id="klinikAdi"
                      name="klinikAdi"
                      required
                      className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary"
                      placeholder="Örn. Gülüş Diş Kliniği"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="telefon"
                      className="text-xs font-medium text-slate-700"
                    >
                      Telefon (WhatsApp)<span className="text-red-500">*</span>
                    </label>
                    <input
                      id="telefon"
                      name="telefon"
                      type="tel"
                      required
                      className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary"
                      placeholder="Örn. 5XX XXX XX XX"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-medium text-slate-700"
                    >
                      E-posta
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary"
                      placeholder="Örn. info@klinikpilot.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="paket"
                    className="text-xs font-medium text-slate-700"
                  >
                    İlgi duyduğunuz paket
                  </label>
                  <select
                    id="paket"
                    name="paket"
                    defaultValue={paket}
                    className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary"
                  >
                    <option value="KlinikPilot">KlinikPilot</option>
                    <option value="KlinikPilot Advanced">KlinikPilot Advanced</option>
                    <option value="Kararsızım">Henüz karar vermedim</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="not"
                    className="text-xs font-medium text-slate-700"
                  >
                    Kısaca ihtiyaçlarınız
                  </label>
                  <textarea
                    id="not"
                    name="not"
                    rows={3}
                    className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary"
                    placeholder="Örn. WhatsApp'tan gelen talepleri düzenlemek ve no-show oranını azaltmak istiyoruz."
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <p className="text-[11px] text-slate-500">
                    Formu göndererek iletişim bilgilerinizin demo planlamak için
                    kullanılmasını
                    <br />
                    kabul etmiş olursunuz.
                  </p>
                  <Button variant="primary" size="lg" type="submit" disabled={sending}>
                    <span className="leading-none">{sending ? "Gönderiliyor…" : "Gönder"}</span>
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </div>
      </Section>
    </>
  );
}

