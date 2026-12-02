import { NextResponse } from "next/server";

// Real submission via Resend. Without credentials it returns 501 so the UI never fakes success.
export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY, to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) return NextResponse.json({ error: "not_configured" }, { status: 501 });
  const d = await req.json().catch(() => null);
  if (!d?.name || !d?.phone || !d?.message) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const text = ["name", "phone", "email", "vehicle", "service", "location", "message"].map((k) => `${k}: ${String(d[k] ?? "").slice(0, 2000)}`).join("\n");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.ENQUIRY_FROM_EMAIL || "onboarding@resend.dev", to: [to], reply_to: d.email || undefined, subject: `FLOW enquiry: ${String(d.name).slice(0, 80)}`, text }),
  });
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "send_failed" }, { status: 502 });
}
