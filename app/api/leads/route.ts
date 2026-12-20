import { NextResponse } from "next/server";
import { z } from "zod";
import { esc, mailer } from "@/lib/mail";
import { newReference } from "@/lib/reference";

const blank = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);

const Lead = z.object({
  intent: z.enum(["audit", "contact", "reference"]).default("audit"),
  name: z.string().trim().min(2).max(120),
  phone: z.preprocess(blank, z.string().trim().regex(/^\+?[\d\s().-]{7,20}$/).optional()),
  practice: z.preprocess(blank, z.string().trim().min(2).max(200).optional()),
  email: z.preprocess(blank, z.email().optional()),
  practiceType: z.preprocess((v) => (v === "" ? undefined : v), z.enum(["ecommerce", "saas", "healthcare", "hospitality", "real-estate", "education", "financial", "professional-services", "manufacturing", "nonprofit", "other", "doctor", "clinic", "hospital"]).default("other")),
  message: z.string().trim().max(2000).optional(),
  source: z.string().max(60).optional(),
  company: z.string().optional(), // honeypot
}).superRefine((d, ctx) => {
  if (d.intent === "audit" && !d.phone) ctx.addIssue({ code: "custom", path: ["phone"], message: "Add a phone or WhatsApp number." });
  if (d.intent === "audit" && !d.practice) ctx.addIssue({ code: "custom", path: ["practice"], message: "Add your practice or business name." });
  if (d.intent !== "audit" && !d.phone && !d.email) ctx.addIssue({ code: "custom", path: ["email"], message: "Add an email address or a phone number." });
});

const SUBJECT = { audit: "New audit request", contact: "New enquiry", reference: "Client reference request" } as const;

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const parsed = Lead.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message?.startsWith("Add") ? parsed.error.issues[0].message : "Check the highlighted fields and try again." }, { status: 422 });
  const d = parsed.data;
  const ref = newReference();
  if (d.company) return NextResponse.json({ ok: true, ref }); // bot: same response shape, nothing sent

  const t = mailer();
  if (!t) {
    console.error("[leads] SMTP not configured; lead not emailed", { practice: d.practice, source: d.source });
    return NextResponse.json({ error: "Our form is down right now." }, { status: 503 });
  }

  const rows = Object.entries({ Reference: ref, Purpose: d.intent, Name: d.name, Phone: d.phone || "-", Email: d.email || "-", Business: d.practice || "-", Sector: d.practiceType, Source: d.source || "-", Message: d.message || "-" })
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666">${k}</td><td style="padding:6px 12px">${esc(String(v))}</td></tr>`).join("");

  try {
    await t.sendMail({
      from: process.env.SMTP_FROM || "Monk Mantra <noreply@monkmantra.com>",
      to: process.env.EMAIL_RECIPIENT || "hello@monkmantra.com",
      replyTo: d.email || undefined,
      subject: `[${ref}] ${SUBJECT[d.intent]}: ${d.practice || d.name} (${d.practiceType})`,
      html: `<table>${rows}</table>`,
    });
    console.info("[leads] sent", { ref, intent: d.intent, source: d.source });
    return NextResponse.json({ ok: true, ref });
  } catch (e) {
    console.error("[leads] send failed", e);
    return NextResponse.json({ error: "We couldn't send that just now." }, { status: 502 });
  }
}
