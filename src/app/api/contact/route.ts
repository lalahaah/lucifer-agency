import { NextResponse } from "next/server";
import { SITE } from "@/lib/constants";
import { validateContact } from "@/lib/contact";

/**
 * POST /api/contact — validates the inquiry and emails it via Resend's REST API
 * (plain fetch, no SDK/dependency).
 *
 * Env (see .env.example):
 *   RESEND_API_KEY     required — without it the route answers 503 and the form
 *                      falls back to a mailto link.
 *   CONTACT_TO_EMAIL   optional — recipient, defaults to SITE.email.
 *   CONTACT_FROM_EMAIL optional — sender; defaults to Resend's shared onboarding
 *                      address, which can only deliver to the Resend account's own
 *                      email. Verify a domain in Resend to use your own address.
 */

const RESEND_URL = "https://api.resend.com/emails";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: real users never see/fill this field. Pretend success, send nothing.
  if (body && typeof body === "object" && (body as Record<string, unknown>).website) {
    return NextResponse.json({ ok: true });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: "validation", errors: result.errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set — inquiry was not delivered");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const { name, company, email, phone, service, budget, message } = result.data;
  const to = process.env.CONTACT_TO_EMAIL || SITE.email;
  const from = process.env.CONTACT_FROM_EMAIL || `${SITE.name} Website <onboarding@resend.dev>`;
  const receivedAt = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });

  const text = [
    `이름: ${name}`,
    `회사/브랜드: ${company || "-"}`,
    `이메일: ${email}`,
    `연락처: ${phone || "-"}`,
    `문의 분야: ${service}`,
    `예산: ${budget}`,
    "",
    "[문의 내용]",
    message,
    "",
    `접수 시각(KST): ${receivedAt}`,
  ].join("\n");

  let res: Response;
  try {
    res = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[${SITE.name} 문의] ${name} · ${service}`,
        text,
      }),
    });
  } catch {
    console.error("[contact] could not reach Resend");
    return NextResponse.json({ ok: false, error: "upstream_unreachable" }, { status: 502 });
  }

  if (!res.ok) {
    // Log only status + provider message — never the inquiry itself (personal data).
    const detail = await res.json().catch(() => null);
    console.error("[contact] Resend rejected the email", res.status, detail && detail.message);
    return NextResponse.json({ ok: false, error: "upstream_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
