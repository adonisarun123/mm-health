import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { LeadTracker } from "@/components/LeadTracker";
import { REFERENCE_PATTERN } from "@/lib/reference";
import { SITE } from "@/lib/site";

export const metadata: Metadata = withSeo({
  title: "Thank you",
  description: "Your enquiry has reached Monk Mantra.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
});

type Kind = "audit" | "contact" | "reference";

const COPY: Record<Kind, { h1: string; body: string; steps: string[] }> = {
  audit: {
    h1: "Thank you. Your audit request is in.",
    body: "A strategist will review your practice or business and reply within one working day to confirm what the audit will cover.",
    steps: [
      "Within one working day: we confirm scope by phone, WhatsApp or email.",
      "Within one week: you receive the written audit, yours to keep.",
      "After that: a call to walk through it, only if you want one.",
    ],
  },
  contact: {
    h1: "Thank you. Your enquiry is in.",
    body: "We reply within one working day, by email or phone, whichever you gave us.",
    steps: [
      "Within one working day: a reply from the team.",
      "If it helps: a 30-minute call at a time that suits you.",
    ],
  },
  reference: {
    h1: "Thank you. Your reference request is in.",
    body: "We will match you with a client in a comparable situation and reply within one working day to arrange the call.",
    steps: [
      "Within one working day: we confirm which client you will speak to.",
      "Then: a call at a time that suits you both.",
    ],
  },
};

export default async function ThankYou({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const one = (k: string) => {
    const v = q[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const raw = (one("ref") || "").toUpperCase();
  const ref = REFERENCE_PATTERN.test(raw) ? raw : "";
  const t = one("type");
  const kind: Kind = t === "contact" || t === "reference" ? t : "audit";
  const c = COPY[kind];
  const wa = `${SITE.whatsapp}?text=${encodeURIComponent(ref ? `Hi Monk Mantra, my enquiry reference is ${ref}.` : "Hi Monk Mantra, I just sent an enquiry.")}`;

  return (
    <section className="mx-auto max-w-[900px] px-5 pb-24 pt-32 sm:px-6 lg:pt-44">
      <p className="text-sm font-semibold uppercase tracking-wide text-gold">Enquiry received</p>
      <h1 className="display mt-4 text-[2.5rem] sm:text-6xl">{c.h1}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">{c.body}</p>

      {ref ? (
        <div className="mt-10 rounded-3xl border border-line bg-ink-2 p-6 sm:p-8">
          <p className="text-sm text-muted">Your reference number</p>
          <p className="display-condensed mt-2 select-all text-4xl tracking-wide text-paper sm:text-5xl">{ref}</p>
          <p className="mt-3 text-sm text-muted">Quote it on any call, WhatsApp message or email about this enquiry. We have it on our side too.</p>
        </div>
      ) : (
        <p className="mt-10 rounded-2xl border border-line bg-ink-2 p-6 text-muted">
          If you sent an enquiry, it has reached us and its reference number is in our records. Mention your name when you get in touch.
        </p>
      )}

      <h2 className="mt-12 text-sm font-semibold text-paper">What happens next</h2>
      <ol className="mt-4 space-y-3">
        {c.steps.map((s, i) => (
          <li key={s} className="flex gap-4 text-paper">
            <span className="display-condensed w-6 shrink-0 text-2xl text-gold">{i + 1}</span>
            <span className="pt-1">{s}</span>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-wrap gap-3">
        <a href={wa} className="btn-primary px-7 py-3">WhatsApp us with this reference</a>
        <a href={SITE.phoneHref} className="inline-flex min-h-11 items-center rounded-full border border-field px-7 py-3 text-paper hover:border-paper">Call {SITE.phone}</a>
        <a href={SITE.booking} className="inline-flex min-h-11 items-center rounded-full border border-field px-7 py-3 text-paper hover:border-paper">Book a 30-minute call</a>
      </div>
      <p className="mt-4 text-sm text-muted">We work in {SITE.timezone}.</p>

      <div className="mt-16 border-t border-line pt-8">
        <h2 className="text-sm font-semibold text-paper">While you wait</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["How we measure results", "/case-studies"],
            ["Estimate what you are losing", "/revenue-leak-estimator"],
            ["Read our notes", "/blog"],
          ].map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="flex min-h-14 items-center justify-between rounded-2xl border border-line px-5 py-4 text-paper hover:border-gold hover:text-gold">
                {label} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {ref && <LeadTracker reference={ref} kind={kind} from={(one("from") || "").slice(0, 60)} />}
    </section>
  );
}
