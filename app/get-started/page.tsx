import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { FocusOnHash } from "@/components/FocusOnHash";
import { LeadForm } from "@/components/LeadForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = withSeo({
  title: "Request a free audit",
  description: "A written audit of your search visibility, ad waste and enquiry-to-visit friction. Findings in one week, yours to keep.",
  alternates: { canonical: "/get-started" },
});

const TYPE_LABEL: Record<string, string> = { doctor: "Individual doctor", clinic: "Clinic", hospital: "Hospital" };

/** Rebuild the estimator's inputs as an editable, plain-language summary. Unknown values are ignored. */
function estimatorSummary(q: Record<string, string | string[] | undefined>) {
  const one = (k: string) => {
    const v = q[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const type = TYPE_LABEL[one("type") || ""];
  const enq = Number(one("enq"));
  const val = Number(one("val"));
  if (!type || !Number.isFinite(enq) || !Number.isFinite(val) || enq <= 0 || val <= 0) return undefined;
  return `${type}, about ${Math.round(enq).toLocaleString("en-IN")} enquiries a month, average treatment value ₹${Math.round(val).toLocaleString("en-IN")}.`;
}

export default async function GetStarted({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const summary = estimatorSummary(await searchParams);
  return (
    <section className="mx-auto grid max-w-[1200px] gap-10 px-5 pb-24 pt-24 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-10 lg:pt-40">
      {/* On phones the form comes straight after a one-line heading; the detail follows it. */}
      <div className="lg:order-2">
        <h1 id="audit-form" tabIndex={-1} className="display scroll-mt-28 text-[2.5rem] focus:outline-none sm:text-5xl lg:sr-only">
          Request a free audit.
        </h1>
        <div className="mt-5 rounded-3xl border border-line bg-ink-2 p-5 sm:p-8 lg:mt-0">
          <LeadForm source="get-started" summary={summary} />
        </div>
      </div>
      <div className="lg:order-1">
        <p aria-hidden="true" className="display hidden text-6xl lg:block">Request a free audit.</p>
        <p className="max-w-md text-lg text-muted lg:mt-6">
          A strategist reviews your practice or business and sends written findings within a week. You keep them whether or not you hire us.
        </p>
        <h2 className="mt-8 text-sm font-semibold text-paper">What the audit covers</h2>
        <ul className="mt-4 space-y-3 text-paper">
          {[
            "Where you rank in the area you actually serve",
            "What a patient or customer sees when they try to reach you at night",
            "Ad spend that buys no visits or sales",
            "Compliance risks in your live copy (India)",
          ].map((t) => (
            <li key={t} className="flex gap-3"><span className="mt-3 h-px w-4 shrink-0 bg-gold" />{t}</li>
          ))}
        </ul>
        <h2 className="mt-8 text-sm font-semibold text-paper">What happens after you send it</h2>
        <p className="mt-3 max-w-md text-muted">We reply within one working day to confirm scope, then send the written audit within a week. No call is needed unless you want one.</p>
        <p className="mt-8 text-sm text-muted">
          Prefer to talk? Call <a className="text-paper underline underline-offset-4" href={SITE.phoneHref}>{SITE.phone}</a> or{" "}
          <a className="text-paper underline underline-offset-4" href={SITE.whatsapp}>WhatsApp us</a>. We work in {SITE.timezone}.
        </p>
      </div>
      <FocusOnHash id="audit-form" />
    </section>
  );
}
