 "use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { Accordion } from "@/components/ui/accordion";
import {
  IconAutomation,
  IconChat,
  IconClock,
  IconCommand,
  IconDoubleBooking,
  IconOffline,
  IconReminder,
  IconShield
} from "@/components/ui/icons";

const navItems = [
  { href: "#nasil-calisir", label: "Nasıl Çalışır" },
  { href: "#ozellikler", label: "Özellikler" },
  { href: "#fiyatlandirma", label: "Fiyatlandırma" },
  { href: "#demo", label: "Demo" }
];

function AssistantAvatar() {
  return (
    <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white">
      <Image
        src="/icon.svg"
        alt="KlinikPilot asistan simgesi"
        fill
        className="object-contain p-1"
        sizes="28px"
      />
    </div>
  );
}

export default function Page() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="container-content flex h-16 items-center justify-between gap-4 sm:gap-6">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.svg"
              alt="KlinikPilot logo"
              width={140}
              height={40}
              className="object-contain -mb-1"
              priority
            />
          </Link>
          <nav className="hidden items-center gap-8 text-xs font-medium text-slate-700 sm:flex" aria-label="Ana gezinme">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-brand-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden sm:flex">
            <Link href="/demo">
              <Button variant="primary" size="md">
                Demo Talep Et
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main id="ana-icerik">
        {/* Hero */}
        <Section
          id="hero"
          className="pt-10 sm:pt-16 lg:pt-24"
          aria-labelledby="hero-baslik"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.05fr)]">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-secondary" />
                WhatsApp tabanlı randevu otomasyonu
              </p>
              <h1
                id="hero-baslik"
                className="text-3xl sm:text-4xl lg:text-[2.7rem] leading-tight tracking-tight text-slate-900"
              >
                WhatsApp Randevularınızı{" "}
                <span className="text-brand-secondary">Otomatikleştirin</span>
              </h1>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-700">
                KlinikPilot, hastalarınızın randevu taleplerini WhatsApp üzerinden 7/24 yanıtlar,
                takvimlerinize işler ve hatırlatmaları gönderir. Sekreter yükünü azaltın, günü
                daha planlı yönetin.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/demo">
                  <Button variant="primary" size="lg">
                    Ücretsiz Demo Talep Et
                  </Button>
                </Link>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    const el = document.getElementById("nasil-calisir");
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  Nasıl Çalıştığını Gör
                </Button>
              </div>
              <p className="text-xs text-slate-500">
                Küçük ve orta ölçekli diş, estetik ve güzellik klinikleri için
                tasarlanmıştır.
              </p>
            </div>
            <div className="relative">
              <div className="pointer-events-none absolute -inset-x-6 -top-6 -bottom-4 -z-10 rounded-[2rem] bg-slate-100/80 blur-2xl" />
              <Card className="relative mx-auto max-w-md border-slate-200 bg-white shadow-subtle animate-[float-soft_10s_ease-in-out_infinite]">
                <div className="rounded-[1.4rem] border border-slate-200 bg-slate-100/80 p-1.5">
                  {/* Header bar */}
                  <div className="flex items-center justify-between rounded-[1.1rem] bg-brand-primary px-3 py-2 text-[11px] text-white">
                    <div className="flex items-center gap-2">
                      <AssistantAvatar />
                      <div>
                        <p className="font-semibold leading-none text-white">
                          KlinikPilot Asistan
                        </p>
                        <p className="mt-0.5 text-[10px] text-sky-100">
                          çevrimiçi · WhatsApp
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-lg leading-none text-slate-100/80">
                      <span>⋮</span>
                    </div>
                  </div>

                  {/* Chat area */}
                  <div className="space-y-1.5 rounded-[1.1rem] bg-[#f3f4f6] px-3.5 py-3 text-[11px] text-slate-900">
                    <div className="flex justify-center">
                      <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] text-slate-500 shadow-sm">
                        Bugün
                      </span>
                    </div>

                    {/* Hasta: ilk mesaj */}
                    <div className="flex justify-end">
                      <div>
                        <div className="max-w-[220px] rounded-2xl rounded-br-sm bg-brand-primary px-3 py-2 text-white shadow-sm">
                          <p className="text-[11px] text-white">
                            Merhaba, yarın için randevu alabilir miyim?
                          </p>
                        </div>
                        <p className="mt-0.5 text-right text-[10px] text-slate-500">
                          14:32
                        </p>
                      </div>
                    </div>

                    {/* KlinikPilot: uygun saatler */}
                    <div className="flex items-end gap-2">
                      <div className="mb-1 flex-none">
                        <AssistantAvatar />
                      </div>
                      <div>
                        <div className="max-w-[260px] rounded-2xl rounded-bl-sm bg-white px-3 py-2 shadow-sm">
                          <p className="mb-1 font-medium text-slate-900">
                            Merhaba, tabii ki.
                          </p>
                          <p className="mb-1 text-[11px] text-slate-700">
                            Yarın için uygun saatlerimiz:
                          </p>
                          <ul className="space-y-0.5 text-[11px] text-slate-700">
                            <li>1) 09:30 – Dr. Elif Yılmaz</li>
                            <li>2) 11:00 – Dr. Elif Yılmaz</li>
                            <li>3) 14:30 – Dr. Ahmet Kaya</li>
                            <li>4) 16:00 – Dr. Ahmet Kaya</li>
                          </ul>
                          <p className="mt-2 text-[11px] text-slate-700">
                            Sizin için hangisi daha uygun olur?
                          </p>
                        </div>
                        <p className="mt-0.5 text-[10px] text-slate-500">
                          14:32
                        </p>
                      </div>
                    </div>

                    {/* Hasta: seçim */}
                    <div className="flex justify-end">
                      <div>
                        <div className="inline-flex h-7 min-w-[32px] items-center justify-center rounded-full bg-brand-primary px-3 py-1 text-[11px] font-medium text-white shadow-sm">
                          2
                        </div>
                        <p className="mt-0.5 text-right text-[10px] text-slate-500">
                          14:33
                        </p>
                      </div>
                    </div>

                    {/* KlinikPilot: onay + detay */}
                    <div className="flex items-end gap-2">
                      <div className="mb-1 flex-none">
                        <AssistantAvatar />
                      </div>
                      <div>
                        <div className="max-w-[260px] rounded-2xl rounded-bl-sm bg-white px-3 py-2 shadow-sm">
                          <p className="mb-1 font-medium text-slate-900">
                            Tamamdır, ayarladım.
                          </p>
                          <p className="text-[11px] text-slate-700">
                            📅 Yarın 11:00, Dr. Elif Yılmaz ile randevunuz
                            oluşturuldu. Randevudan 10 dakika önce size
                            hatırlatma mesajı göndereceğim.
                          </p>
                        </div>
                        <p className="mt-0.5 text-[10px] text-slate-500">
                          14:33
                        </p>
                      </div>
                    </div>

                    {/* Hasta: teşekkür */}
                    <div className="flex justify-end">
                      <div>
                        <div className="max-w-[180px] rounded-2xl rounded-br-sm bg-brand-primary px-3 py-2 text-white shadow-sm">
                          <p className="text-[11px] text-white">
                            Çok teşekkürler.
                          </p>
                        </div>
                        <p className="mt-0.5 text-right text-[10px] text-slate-500">
                          14:34
                        </p>
                      </div>
                    </div>

                    {/* KlinikPilot: kapanış */}
                    <div className="flex items-end gap-2">
                      <div className="mb-1 flex-none">
                        <AssistantAvatar />
                      </div>
                      <div>
                        <div className="max-w-[200px] rounded-2xl rounded-bl-sm bg-white px-3 py-2 shadow-sm">
                          <p className="text-[11px] text-slate-700">
                            Rica ederim, iyi günler. Görüşmek üzere.
                          </p>
                        </div>
                        <p className="mt-0.5 text-[10px] text-slate-500">
                          14:34
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Input bar */}
                  <div className="mt-1 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[11px] text-slate-500 shadow-sm">
                    <span className="text-lg" aria-hidden="true">
                      +
                    </span>
                    <span className="flex-1 text-left text-slate-400">
                      Bir mesaj yazın...
                    </span>
                    <span className="text-lg" aria-hidden="true">
                      ︎
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Section>

        {/* Problem */}
        <Section
          id="problem"
          align="center"
          title="Kliniklerde WhatsApp Kaosu"
          description="Telefon trafiği ve mesajlaşma arasında kaybolan randevular, kliniğinizi büyütmek yerine enerjinizi tüketiyor."
          className="bg-slate-50/70"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Gün boyu manuel mesaj cevaplama",
                body: "Asistan ekibiniz, tekrarlayan sorular ve randevu talepleriyle saatler kaybediyor.",
                icon: <IconChat />
              },
              {
                title: "Çift randevu riski",
                body: "Aynı saate birden fazla hasta yazılması, hem hasta memnuniyetini hem gelirinizi etkiliyor.",
                icon: <IconDoubleBooking />
              },
              {
                title: "Unutulan hatırlatmalar",
                body: "Gönderilmeyen hatırlatma mesajları no-show oranını yükseltiyor.",
                icon: <IconReminder />
              },
              {
                title: "Mesai dışı mesaj kaybı",
                body: "Gece gelen mesajlar sabaha kadar bekliyor, sıcak talep soğuyor.",
                icon: <IconOffline />
              }
            ].map((item) => (
              <Card
                key={item.title}
                className="h-full border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-secondary/10 text-brand-primary">
                  {item.icon}
                </div>
                <h3 className="mb-1 text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-700">{item.body}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* Solution */}
        <Section
          id="nasil-calisir"
          eyebrow="Çözüm"
          title="KlinikPilot Nasıl Çalışır?"
          description="Var olan WhatsApp hattınızı, klinik çalışma saatlerinizi ve randevu kurallarınızı KlinikPilot’a tanımlıyoruz. Sistem, hasta mesajlarını otomatik olarak uygun randevulara dönüştürüyor."
          align="center"
        >
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {[
              {
                step: "1",
                title: "WhatsApp hattınızı bağlıyoruz",
                body: "Mevcut WhatsApp veya WhatsApp Business hattınız KlinikPilot ile güvenli bir şekilde entegre edilir."
              },
              {
                step: "2",
                title: "Randevu saatlerinizi tanımlıyoruz",
                body: "Doktor, işlem ve oda bazında çalışma saatleri, mola aralıkları ve kapasite kuralları sisteme girilir."
              },
              {
                step: "3",
                title: "Sistem otomatik olarak randevu oluşturur",
                body: "Hasta uygun saati seçer, sistem randevuyu kaydeder ve onay/hatırlatma mesajlarını otomatik gönderir."
              }
            ].map((item) => (
              <Card
                key={item.step}
                className="flex h-full flex-col items-center gap-3 border-slate-200 bg-white p-6 text-center"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-secondary bg-slate-50 text-xs font-semibold text-brand-secondary">
                  {item.step}
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-700">{item.body}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* Features */}
        <Section
          id="ozellikler"
          eyebrow="Özellikler"
          title="WhatsApp Üzerinden Uçtan Uca Randevu Yönetimi"
          align="center"
        >
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Otomatik Randevu Oluşturma",
                body: "Hasta, WhatsApp üzerinden uygun saati seçtiğinde randevu otomatik olarak sisteminize işlenir.",
                icon: <IconAutomation />
              },
              {
                title: "Anlık Uygun Saat Gösterimi",
                body: "Doluluk durumuna göre anlık güncellenen saat seçenekleri ile yanlış saat paylaşımı engellenir.",
                icon: <IconClock />
              },
              {
                title: "Çift Randevu Engelleme",
                body: "Aynı saat aralığına ikinci bir randevu girilmeden önce sistem otomatik kontrol yapar.",
                icon: <IconShield />
              },
              {
                title: "Otomatik Hatırlatma Mesajları",
                body: "Randevudan önce belirlediğiniz saatlerde hatırlatma mesajları otomatik gönderilir.",
                icon: <IconReminder />
              },
              {
                title: "Randevu İptal ve Değişiklik",
                body: "Hasta WhatsApp üzerinden iptal/değişiklik talebini ilettiğinde uygun süreç otomatik tetiklenir.",
                icon: <IconOffline />
              },
              {
                title: "Yönetici Komutları",
                body: "Yönetici kullanıcılar belirli komutlarla hızlı rapor ve durum bilgisi alabilir.",
                icon: <IconCommand />
              }
            ].map((feature) => (
              <div
                key={feature.title}
                className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="mt-1 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-secondary/10 text-brand-primary">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-700">
                    {feature.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ROI */}
        <Section
          id="roi"
          eyebrow="Gelir Etkisi"
          title="Kaçan Randevular Gelire Dönüşsün"
          align="center"
        >
          <div className="mt-8 flex justify-center">
            <div className="w-full max-w-4xl rounded-2xl border border-brand-secondary/25 bg-white px-8 py-7 text-left text-sm text-slate-900 shadow-subtle">
              <div className="grid gap-6 md:grid-cols-[1.1fr_minmax(0,1fr)] md:items-center">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-secondary">
                    Kaçan randevunun gerçek maliyeti
                  </p>
                  <p className="mb-4 text-base font-semibold text-slate-900">
                    Kliniğiniz için basit bir hesap:
                  </p>
                  <dl className="space-y-3 text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-slate-600">Ortalama randevu değeri</dt>
                      <dd className="text-base font-semibold text-slate-900">
                        2.000 TL
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 rounded-xl bg-brand-secondary/6 px-3 py-2">
                      <dt className="text-slate-700">
                        Ayda yalnızca{" "}
                        <span className="font-semibold text-slate-900">
                          5 kaçan randevu
                        </span>
                      </dt>
                      <dd className="text-base font-semibold text-brand-primary">
                        10.000 TL aylık kayıp
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-slate-600">Yıllık karşılığı</dt>
                      <dd className="text-base font-semibold text-slate-900">
                        120.000 TL
                      </dd>
                    </div>
                  </dl>
                </div>
                <div className="space-y-4 text-sm text-slate-700">
                  <p>
                    KlinikPilot, randevu hatırlatmalarını ve uygun saat
                    yönetimini otomatikleştirerek bu kaybı görünür hale getirir
                    ve azaltmanıza yardımcı olur.
                  </p>
                  <p>
                    Sekreter ekibinizin manuel mesajlara ayırdığı zamanı
                    düşürürken, doluluk oranınızı ve hasta devamlılığını
                    artırırsınız.
                  </p>
                  <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm">
                    <p className="font-semibold text-brand-primary">
                      KlinikPilot kendini çoğu klinikte ilk ay içinde amorti
                      edebilir.
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      10.000 TL&apos;lik aylık kaçak, 2.500 TL seviyesindeki
                      abonelik maliyetini fazlasıyla karşılar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Pricing */}
        <Section
          id="fiyatlandirma"
          eyebrow="Fiyatlandırma"
          title="KlinikPilot"
          description="Klinik ihtiyaçlarına göre şekillenen, sade ve anlaşılır bir abonelik modeli."
          align="center"
        >
          <div className="mx-auto max-w-4xl space-y-4">
            <div className="grid gap-5 md:grid-cols-2">
              <Card className="border-slate-200 bg-white p-7 text-sm shadow-subtle">
                <div className="mb-4">
                  <h3 className="text-base font-semibold text-slate-900">
                    KlinikPilot
                  </h3>
                  <p className="mt-1 text-xs text-slate-700">
                    Tek WhatsApp hattı üzerinden tüm randevu akışınızı
                    otomatize edin.
                  </p>
                </div>
                <ul className="mb-5 space-y-2 text-xs text-slate-700">
                  {[
                    "WhatsApp otomasyon",
                    "Hatırlatma sistemi",
                    "Çift randevu engelleme",
                    "Kurulum desteği"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-secondary/10">
                        <span className="block h-2 w-2 rotate-45 border-b-2 border-r-2 border-brand-primary" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-5 flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-slate-900">
                    2.500 TL
                  </span>
                  <span className="text-xs text-slate-600">
                    / ay&apos;dan başlayan
                  </span>
                </div>
                <Link href="/demo">
                  <Button variant="primary" size="lg" className="w-full">
                    Demo Talep Et
                  </Button>
                </Link>
              </Card>

              <Card className="border-brand-secondary/50 bg-slate-50 p-7 text-sm shadow-subtle">
                <div className="mb-4">
                  <h3 className="text-base font-semibold text-slate-900">
                    KlinikPilot Advanced
                  </h3>
                  <p className="mt-1 text-xs text-slate-700">
                    Veri tabanı, dashboard ve detaylı raporlamayla randevu
                    performansınızı uçtan uca yönetin.
                  </p>
                </div>
                <ul className="mb-5 space-y-2 text-xs text-slate-700">
                  {[
                    "KlinikPilot paketindeki tüm özellikler",
                    "Merkezi randevu veri tabanı",
                    "Yönetim dashboardu",
                    "Detaylı gelir ve no-show raporları"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand-secondary/20">
                        <span className="block h-2 w-2 rotate-45 border-b-2 border-r-2 border-brand-primary" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-5 flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-slate-900">
                    4.500 TL
                  </span>
                  <span className="text-xs text-slate-600">
                    / ay&apos;dan başlayan
                  </span>
                </div>
                <Link href="/demo?paket=advanced">
                  <Button variant="primary" size="lg" className="w-full">
                    Advanced Demo Talep Et
                  </Button>
                </Link>
              </Card>
            </div>
            <p className="text-[11px] text-slate-500">
              Her iki pakette de tek seferlik kurulum ücreti ve{" "}
              <span className="font-semibold text-slate-700">
                aylık bakım ve destek 
              </span>{" "}
               hizmeti ayrıca uygulanır.
            </p>
          </div>
        </Section>

        {/* FAQ */}
        <Section
          id="faq"
          eyebrow="Sık Sorulan Sorular"
          title="Sık Sorulan Sorular"
        >
          <div className="mx-auto max-w-2xl">
            <Accordion
              items={[
                {
                  question: "Mevcut randevu programımızla çalışır mı?",
                  answer:
                    "Evet. KlinikPilot, hali hazırda kullandığınız randevu programının üzerine ek bir katman olarak konumlanır ve WhatsApp üzerinden gelen talepleri bu yapıya göre kurgular."
                },
                {
                  question: "Kurulum ne kadar sürer?",
                  answer:
                    "Tipik bir klinik için kurulum ve canlıya geçiş süreci 3–5 iş günü arasında tamamlanır. Çalışma saatleriniz ve randevu kurallarınız netleştikten sonra canlıya alıyoruz."
                },
                {
                  question: "WhatsApp Business ile uyumlu mu?",
                  answer:
                    "Evet. WhatsApp ve WhatsApp Business hatlarıyla entegre olacak şekilde tasarlanmıştır. Süreci KVKK ve platform kurallarına uygun şekilde yönetiyoruz."
                },
                {
                  question: "Sözleşme zorunlu mu?",
                  answer:
                    "Minimum taahhüt gerektirmeyen esnek bir abonelik modeli sunuyoruz. Ancak KVKK ve veri işleme süreçleri için standart sözleşmeler imzalanır."
                }
              ]}
            />
          </div>
        </Section>

        {/* Final CTA / Demo */}
        <section
          id="demo"
          className="bg-brand-primary py-10 sm:py-12 lg:py-14"
          aria-labelledby="demo-baslik"
        >
          <div className="container-content flex flex-col items-start justify-between gap-6 text-white md:flex-row md:items-center">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-100/90">
                Son adım
              </p>
              <h2
                id="demo-baslik"
                className="text-2xl sm:text-3xl font-semibold leading-tight text-white"
              >
                Randevu Kaosunu Bitirin.
              </h2>
              <p className="max-w-xl text-sm sm:text-base text-slate-100">
                KlinikPilot&apos;un kliniğiniz için nasıl çalıştığını görmek
                için 10 dakikalık bir demo planlayın. Mevcut WhatsApp akışınızı
                birlikte inceleyelim ve kaçan randevuları azaltma
                potansiyelinizi netleştirelim.
              </p>
            </div>
            <div className="space-y-3 md:text-right">
              <Link href="/demo">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-brand-primary hover:bg-slate-100"
                >
                  10 Dakikalık Demo Talep Et
                </Button>
              </Link>
              <p className="text-xs text-slate-100/80">
                İletişim bilgilerinizi bırakın, sizi arayalım.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-xs text-slate-600">
        <div className="container-content flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt="KlinikPilot logo"
              width={140}
              height={28}
              className="object-contain"
            />
            <span className="hidden h-6 w-px bg-slate-200 sm:inline-block" />
            <div className="flex flex-col">
              <p className="text-xs font-semibold text-slate-900">
                İstanbul, Türkiye
              </p>
              <p className="text-xs text-slate-600">info@klinikpilot.com</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/gizlilik-politikasi" className="hover:text-brand-primary">
              Gizlilik Politikası
            </Link>
            <Link href="/kvkk" className="hover:text-brand-primary">
              KVKK
            </Link>
          </div>
          <p className="text-[11px] text-slate-500">
            © 2026 KlinikPilot. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Sayfanın başına dön"
          className="fixed bottom-6 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-white shadow-subtle transition hover:bg-[#0a326d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          <span className="text-lg leading-none">↑</span>
        </button>
      )}
    </>
  );
}

