import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const DEMO_TO_EMAIL = "info@klinikpilot.com";
const FROM_EMAIL = process.env.DEMO_FROM_EMAIL ?? "KlinikPilot <onboarding@resend.dev>";

export type DemoRequestBody = {
  adSoyad: string;
  klinikAdi: string;
  telefon: string;
  email?: string;
  paket: string;
  not?: string;
};

function validateBody(body: unknown): body is DemoRequestBody {
  return (
    typeof body === "object" &&
    body !== null &&
    "adSoyad" in body &&
    typeof (body as DemoRequestBody).adSoyad === "string" &&
    "klinikAdi" in body &&
    typeof (body as DemoRequestBody).klinikAdi === "string" &&
    "telefon" in body &&
    typeof (body as DemoRequestBody).telefon === "string" &&
    "paket" in body &&
    typeof (body as DemoRequestBody).paket === "string"
  );
}

function buildEmailHtml(data: DemoRequestBody): string {
  const now = new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" });
  return `
    <h2>Yeni Demo Talebi</h2>
    <p><strong>Gönderim Tarihi:</strong> ${escapeHtml(now)}</p>
    <hr/>
    <p><strong>Ad Soyad:</strong> ${escapeHtml(data.adSoyad)}</p>
    <p><strong>Klinik / Muayenehane:</strong> ${escapeHtml(data.klinikAdi)}</p>
    <p><strong>Telefon (WhatsApp):</strong> ${escapeHtml(data.telefon)}</p>
    <p><strong>E-posta:</strong> ${data.email ? escapeHtml(data.email) : "—"}</p>
    <p><strong>İlgi duyduğu paket:</strong> ${escapeHtml(data.paket)}</p>
    ${data.not ? `<p><strong>İhtiyaçlar:</strong><br/>${escapeHtml(data.not).replace(/\n/g, "<br/>")}</p>` : ""}
    <hr/>
    <p><em>Bu e-posta KlinikPilot web sitesi demo formundan otomatik olarak gönderilmiştir.</em></p>
  `.trim();
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (c) => map[c] ?? c);
}

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json(
      { error: "E-posta servisi yapılandırılmamış." },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Geçersiz istek gövdesi." },
      { status: 400 }
    );
  }

  if (!validateBody(body)) {
    return NextResponse.json(
      { error: "Eksik veya geçersiz alanlar." },
      { status: 400 }
    );
  }

  const subject = "KlinikPilot - Yeni Demo Talebi";
  const html = buildEmailHtml(body);

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: DEMO_TO_EMAIL,
      subject,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "E-posta gönderilemedi. Lütfen daha sonra tekrar deneyin." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Demo email send failed:", err);
    return NextResponse.json(
      { error: "E-posta gönderilemedi. Lütfen daha sonra tekrar deneyin." },
      { status: 500 }
    );
  }
}
