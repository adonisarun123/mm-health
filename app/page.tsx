import type { Metadata } from "next";
import Link from "next/link";
import { Arches } from "@/components/Arches";
import { EnquiryFlow } from "@/components/EnquiryFlow";
import { FocusOnHash } from "@/components/FocusOnHash";
import { Icon, type IconName } from "@/components/Icon";
import { LeadForm } from "@/components/LeadForm";
import { AUDIT_LABEL, PRICE, SITE } from "@/lib/site";

const TITLE = "Monk Mantra | Healthcare marketing and technology for doctors, clinics and hospitals";
const DESCRIPTION =
  "Websites, search and automated follow-ups for doctors, clinics and hospitals, from a Bengaluru studio. See which channels bring patients through your door.";

/** The homepage leads with healthcare, as the business card does; every other page keeps the site-wide defaults. */
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE.name, url: SITE.url, title: TITLE, description: DESCRIPTION },
};

/**
 * Sample figures for the report preview. The same numbers appear on How we measure, so a visitor
 * never sees two versions of "the" example. Always shown with a "Sample data" label.
 */
const SAMPLE = { enquiries: 412, visits: 268, costPerVisit: "₹310" };
const RATE = Math.round((SAMPLE.visits / SAMPLE.enquiries) * 100); // 65

/** Practice selection directly under the hero: one outcome each, the starting price on the row. */
const PRACTICES: { name: string; outcome: string; price: string; href: string }[] = [
  { name: "Doctors", outcome: "Help patients find your practice", price: PRICE.doctor, href: "/healthcare-marketing/doctors" },
  { name: "Clinics", outcome: "Follow up on missed enquiries", price: PRICE.clinic, href: "/healthcare-marketing/clinics" },
  { name: "Hospitals", outcome: "Compare visits across branches", price: PRICE.hospital, href: "/healthcare-marketing/hospitals" },
];

/** A labelled walkthrough of the report, in the shape a published project page will take. */
const WALKTHROUGH: { k: string; v: string }[] = [
  { k: "Context", v: "Illustrative: a two-doctor outpatient clinic in one city, one month. Starting point: enquiries were counted, but nobody could say which ones became visits." },
  { k: "Work delivered", v: "Every booking carries its source into the clinic system. A missed call becomes a follow-up task with an owner, and a WhatsApp message confirms or reschedules the visit." },
  { k: "Outcome", v: `${SAMPLE.enquiries} enquiries, ${SAMPLE.visits} attended visits: a ${((SAMPLE.visits / SAMPLE.enquiries) * 100).toFixed(1)}% enquiry-to-visit rate at ${SAMPLE.costPerVisit} per visit. Here, a visit counts when the patient's phone number matches at check-in.` },
  { k: "Next action", v: "Move budget toward the sources with the lowest cost per visit, and fix the step where most enquiries stall." },
];

const STAGES: { icon: IconName; name: string; body: string; href: string }[] = [
  { icon: "search", name: "Get found", body: "Search, maps, ads and a website that answers the questions patients ask.", href: "/services/seo-organic-growth" },
  { icon: "chat", name: "Follow up", body: "Missed calls and web enquiries become tasks; WhatsApp confirms or reschedules the visit.", href: "/services/conversion-optimization" },
  { icon: "bars", name: "Measure", body: "Visits matched back to their source, so you can see cost per visit by channel and branch.", href: "/services/analytics-reporting" },
];

const MONTH_ONE = [
  { when: "Week 1", title: "Written audit", body: "Search visibility, ad waste and where enquiries stall. Yours to keep, whether or not you hire us." },
  { when: "Weeks 2 to 4", title: "Fix the leaks first", body: "Profiles rebuilt, tracking installed, the booking path unblocked and risky claims removed from live copy." },
  { when: "Month 2 onwards", title: "Build demand and report monthly", body: "Pages, campaigns and follow-ups, with a monthly report of enquiries, visits and cost per visit." },
];

const PRICES: { k: string; v: string; note: string }[] = [
  { k: "Individual doctors", v: PRICE.doctor, note: "a month" },
  { k: "Clinics", v: PRICE.clinic, note: "a month" },
  { k: "Hospitals", v: PRICE.hospital, note: "a month" },
  { k: "Other sectors", v: PRICE.base, note: "a month" },
  { k: "Custom tools", v: PRICE.singleTool, note: "one-time, per tool" },
];

const FAQ = [
  { q: "What if we already use another system for records or bookings?", a: "It can stay. Where your system supports it, we run an integration check and connect to it. Where it does not, we report from your existing records. MedDeskOS is optional; it is simply the quickest way to join bookings to visits." },
  { q: "How much does it cost?", a: `For practices in India: from ${PRICE.doctor} a month for individual doctors, ${PRICE.clinic} for clinics and ${PRICE.hospital} for hospitals. Other sectors start from ${PRICE.base} a month and custom tools from ${PRICE.singleTool} one-time. Prices are in rupees. Outside India, we scope and price on a short call.` },
  { q: "How long before we see a difference?", a: "Leak fixes such as profiles, tracking, missed-call follow-up and reminders usually show within the first month. Organic search builds over three to six months, depending on your speciality and how competitive your area is." },
  { q: "Can doctors legally advertise in India?", a: "Doctors cannot solicit patients or make promotional claims. They can be listed accurately, explain conditions and treatments, publish qualifications and timings, and make booking easy. Most of the growth we deliver comes from that permitted ground. The detail is on our healthcare page." },
  { q: "Do you work outside healthcare?", a: "Yes, in nine other sectors, from e-commerce and SaaS to hospitality, property and education. Healthcare is where we go deepest; the same measurement runs through every sector." },
];

const WRAP = "mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10";
const SECTION = "py-14 lg:py-24";
const TEXT_LINK = "inline-flex min-h-11 items-center gap-1.5 font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold";

function ReportCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative rounded-2xl bg-paper p-5 text-white shadow-[0_30px_60px_-30px_rgba(29,20,31,.6)] sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3 text-xs font-semibold uppercase tracking-wide">
        <span>Monthly practice report</span>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 normal-case tracking-normal">Sample data</span>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3">
        {[["Enquiries", SAMPLE.enquiries], ["Visits", SAMPLE.visits], ["Cost per visit", SAMPLE.costPerVisit]].map(([k, v]) => (
          <div key={k as string}>
            <dt className="text-xs text-white/70">{k}</dt>
            <dd className={`display-condensed mt-1 ${compact ? "text-3xl" : "text-4xl"}`}>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 h-2 rounded-full bg-white/15" aria-hidden="true">
        <div className="h-2 rounded-full bg-arch-orange" style={{ width: `${RATE}%` }} />
      </div>
      <p className="mt-3 text-sm font-semibold">{RATE}% of enquiries led to a visit.</p>
      <Link href="/case-studies#sample-report" className="mt-2 flex min-h-11 items-center justify-between text-sm text-white/80 hover:text-white">
        Explore the report by source <Icon name="arrow" className="size-5" />
      </Link>
    </div>
  );
}

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      {/* 01 Hero + report: can this team help? */}
      <section className="px-3 pt-20 sm:px-4 lg:pt-24">
        <div className="mx-auto max-w-[1296px] overflow-hidden rounded-[24px] border border-line bg-ink-2">
          <div className={`relative grid gap-8 pb-8 pt-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10 lg:pb-14 lg:pt-14 ${WRAP}`}>
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-wide text-gold">Healthcare marketing &amp; technology</p>
              <h1 className="display mt-4 text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">Help patients find you and book a visit.</h1>
              <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted">
                We build websites, manage search and automate follow-ups for doctors, clinics and hospitals. See which channels bring patients through your door.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/get-started#audit-form" className="btn-primary w-full px-7 py-3 sm:w-auto">{AUDIT_LABEL}</Link>
                <Link href="/case-studies#sample-report" className={`${TEXT_LINK} hidden sm:inline-flex`}>View a sample report <Icon name="arrow" className="size-4" /></Link>
              </div>
              <p className="mt-3 text-sm text-muted sm:mt-4">Written findings in one week. Yours to keep.</p>
            </div>

            {/* One focal point: the report, over a cropped piece of the arches. No looping motion. */}
            <div className="relative">
              <Arches className="pointer-events-none absolute -right-10 -top-16 hidden h-[115%] w-auto opacity-90 lg:block" />
              <div className="relative lg:ml-6 lg:mt-10 lg:max-w-[440px]">
                <ReportCard compact />
              </div>
            </div>
          </div>

          {/* 02 Practice type: is this built for me? */}
          <nav aria-label="Choose your practice" className="border-t border-line bg-white">
            <ul className="mx-auto grid max-w-[1200px] divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-10">
              {PRACTICES.map((p) => (
                <li key={p.name}>
                  <Link href={p.href} className="group flex min-h-16 items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-ink-2 sm:px-6 sm:py-5">
                    <span>
                      <span className="block text-lg font-semibold text-paper">{p.name}</span>
                      <span className="block text-sm text-muted">{p.outcome} · from {p.price}/month</span>
                    </span>
                    <Icon name="arrow" className="size-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mx-auto mt-4 max-w-[1296px] px-2 text-sm text-muted">
          Not in healthcare? <Link href="/industries" className="font-semibold text-gold underline underline-offset-4">See the nine other sectors we work in</Link>.
        </p>
      </section>

      {/* 03 Selected work: can I see an example? */}
      <section id="sample-work" aria-labelledby="work-h" className={`${SECTION} ${WRAP} scroll-mt-24`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold">Selected work · illustrative walkthrough</p>
            <h2 id="work-h" className="display mt-3 text-4xl sm:text-5xl">How many enquiries led to visits?</h2>
            <p className="mt-5 max-w-md text-muted">
              Client results are published only with written approval. Until they are, this walkthrough shows exactly what a monthly report contains, using sample figures.
            </p>
            <div className="mt-8 max-w-md"><ReportCard /></div>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {WALKTHROUGH.map((w) => (
              <div key={w.k} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-semibold text-paper">{w.k}</dt>
                <dd className="leading-relaxed text-muted">{w.v}</dd>
              </div>
            ))}
            <div className="flex flex-wrap gap-x-6 py-5">
              <Link href="/case-studies#sample-report" className={TEXT_LINK}>How we measure</Link>
              <Link href="/contact?purpose=reference" className={TEXT_LINK}>Request a client reference</Link>
            </div>
          </dl>
        </div>
      </section>

      {/* 04 How it works: what happens after a search? */}
      <section aria-labelledby="how-h" className="panel-dark mx-3 rounded-[24px] sm:mx-4">
        <div className={`${SECTION} ${WRAP}`}>
          <h2 id="how-h" className="display max-w-3xl text-4xl sm:text-5xl">What happens after a patient searches.</h2>
          <p className="mt-5 max-w-2xl text-white/75">
            Patients are lost at three gates: the search, the unanswered enquiry and the missed appointment. This is a separate illustration from the report above: 100 enquiries through a typical practice, then the same practice with the gaps closed.
          </p>
          <div className="mt-10 rounded-[20px] border border-white/12 bg-white/[0.06] p-5 sm:p-8">
            <EnquiryFlow dark />
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {STAGES.map((s) => (
              <li key={s.name}>
                <Link href={s.href} className="group flex h-full flex-col rounded-2xl border border-white/12 p-5 transition-colors hover:bg-white/[0.06]">
                  <Icon name={s.icon} className="size-6 text-arch-orange" />
                  <span className="mt-4 text-lg font-semibold">{s.name}</span>
                  <span className="mt-1 text-white/75">{s.body}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-white/75">
            Bookings and visits meet in one record on{" "}
            <Link href="/platform" className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">MedDeskOS, our clinic system</Link>. Already have one? It can stay.
          </p>
        </div>
      </section>

      {/* 05 Scope and pricing: what do I get? */}
      <section aria-labelledby="scope-h" className={`${SECTION} ${WRAP}`}>
        <h2 id="scope-h" className="display max-w-3xl text-4xl sm:text-5xl">What you get, and what it costs.</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <ol className="divide-y divide-line border-y border-line">
            {MONTH_ONE.map((s, i) => (
              <li key={s.title} className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr]">
                <span className="display-condensed text-3xl text-gold">{i + 1}</span>
                <div>
                  <p className="text-sm font-semibold text-gold">{s.when}</p>
                  <h3 className="mt-1 text-lg font-semibold text-paper">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="self-start rounded-2xl border border-line bg-ink-2 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-paper">Starting prices in India</h3>
            <dl className="mt-4 divide-y divide-line">
              {PRICES.map((p) => (
                <div key={p.k} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-paper">{p.k}</dt>
                  <dd className="text-right"><span className="font-semibold tabular-nums text-paper">from {p.v}</span> <span className="text-sm text-muted">{p.note}</span></dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted">Prices in INR. Outside India, we scope and price your market on a short call.</p>
            <div className="mt-4 flex flex-col">
              <Link href="/revenue-leak-estimator" className={TEXT_LINK}>Estimate what your practice is losing</Link>
              <Link href="/healthcare-marketing" className={TEXT_LINK}>Healthcare advertising rules in India</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Questions + enquiry */}
      <section aria-labelledby="faq-h" className="border-t border-line">
        <div className={`grid gap-10 ${SECTION} lg:grid-cols-[1fr_1.6fr] ${WRAP}`}>
          <h2 id="faq-h" className="display text-4xl sm:text-5xl">Questions we get asked.</h2>
          <div className="flex flex-col gap-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-white px-5 py-1.5 transition-colors open:border-transparent open:bg-ink-2 sm:px-6">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-paper [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-ink-3 text-xl font-normal text-gold transition-transform group-open:rotate-45 group-open:bg-white">+</span>
                </summary>
                <p className="max-w-2xl pb-5 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="audit" className="mx-3 mb-3 rounded-[24px] border border-line bg-ink-2 sm:mx-4 sm:mb-4">
        <div className={`grid gap-8 ${SECTION} lg:grid-cols-[1fr_1.2fr] lg:gap-16 ${WRAP}`}>
          <div>
            <h2 id="audit" tabIndex={-1} className="display scroll-mt-28 text-4xl focus:outline-none sm:text-5xl">{AUDIT_LABEL}.</h2>
            <p className="mt-4 max-w-md text-muted">Your search visibility, ad waste and the steps where enquiries stall, in writing within a week. No obligation.</p>
            <div className="mt-6 hidden flex-col gap-1 text-muted lg:flex">
              <p>Prefer to talk?</p>
              <a href={SITE.phoneHref} className={TEXT_LINK}>Call {SITE.phone}</a>
              <a href={SITE.whatsapp} className={TEXT_LINK}>WhatsApp us</a>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-[0_30px_60px_-40px_rgba(72,0,114,.35)] sm:p-8">
            <LeadForm source="home" example="e.g. Sunrise Children's Clinic, or yourclinic.in" />
          </div>
          <div className="flex flex-wrap gap-x-6 text-muted lg:hidden">
            <a href={SITE.phoneHref} className={TEXT_LINK}>Call {SITE.phone}</a>
            <a href={SITE.whatsapp} className={TEXT_LINK}>WhatsApp us</a>
          </div>
        </div>
      </section>

      <FocusOnHash id="audit" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
