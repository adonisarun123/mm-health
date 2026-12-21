import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { LeadForm, type Intent } from "@/components/LeadForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = withSeo({
  title: "Contact Monk Mantra",
  description: "Talk to Monk Mantra about marketing and growth software for your business or practice. Email, call, WhatsApp, or book a 30-minute call.",
  alternates: { canonical: "/contact" },
});

const WAYS = [
  { label: "Call", value: SITE.phone, href: SITE.phoneHref },
  { label: "WhatsApp", value: "Message us on WhatsApp", href: SITE.whatsapp },
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
];

/** The heading and the form follow the reason for the visit: a general enquiry, or a client reference. */
const HEAD: Record<Exclude<Intent, "audit">, { h1: string; intro: string; form: string; formIntro: string }> = {
  contact: {
    h1: "Talk to us.",
    intro: "Tell us about your business and what you want fixed. Email or phone, any country.",
    form: "Send an enquiry",
    formIntro: "We reply within one working day.",
  },
  reference: {
    h1: "Request a client reference.",
    intro: "Speak to a current client in a comparable situation before you decide anything.",
    form: "Request a client reference",
    formIntro: "Tell us which kind of project you are considering, so we can match you with a client who has done something similar.",
  },
};

export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const intent: Exclude<Intent, "audit"> = q.purpose === "reference" ? "reference" : "contact";
  const h = HEAD[intent];
  return (
    <section className="mx-auto grid max-w-[1200px] gap-12 px-5 pb-24 pt-28 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-10 lg:pt-40">
      <div>
        <h1 className="display text-[2.5rem] sm:text-6xl">{h.h1}</h1>
        <p className="mt-6 max-w-md text-lg text-muted">{h.intro}</p>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {WAYS.map((w) => (
            <li key={w.label}>
              <a href={w.href} className="group block py-5">
                <span className="block text-sm text-muted">{w.label}</span>
                <span className="mt-1 block text-xl text-paper group-hover:text-gold">{w.value}</span>
              </a>
            </li>
          ))}
          <li>
            <a href={SITE.booking} className="group block py-5">
              <span className="block text-sm text-muted">Book a 30-minute call</span>
              <span className="mt-1 block text-xl text-paper group-hover:text-gold">Pick a slot</span>
              <span className="mt-1 block text-sm text-muted">We work in {SITE.timezone}. Check the slot times against your own time zone before you book.</span>
            </a>
          </li>
        </ul>
        <p className="mt-8 max-w-md text-muted">{SITE.markets}</p>
      </div>
      <div className="self-start rounded-3xl border border-line bg-ink-2 p-5 sm:p-10">
        <h2 className="display text-3xl">{h.form}</h2>
        <p className="mt-2 text-muted">{h.formIntro}</p>
        <div className="mt-6">
          <LeadForm source={intent === "reference" ? "contact:reference" : "contact"} intent={intent} />
        </div>
        {intent === "contact" && (
          <p className="mt-6 text-sm text-muted">
            Want a written audit instead? <a href="/get-started" className="text-paper underline underline-offset-4">Request a free audit</a>.
          </p>
        )}
      </div>
    </section>
  );
}
