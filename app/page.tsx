import type { Metadata } from "next";
import Link from "next/link";
import { Arches } from "@/components/Arches";
import { EnquiryFlow } from "@/components/EnquiryFlow";
import { Stages } from "@/components/Stages";
import { LeakEstimator } from "@/components/LeakEstimator";
import { LeadForm } from "@/components/LeadForm";
import { PRICE, SITE } from "@/lib/site";

const TITLE = "Monk Mantra | Healthcare MarTech Studio for doctors, clinics and hospitals";
const DESCRIPTION =
  "Healthcare MarTech studio in Bengaluru for doctors, clinics and hospitals: search, ads, front-desk automation and MedDeskOS, reported in attended patients.";

/** The homepage leads with healthcare, as the business card does; every other page keeps the site-wide defaults. */
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE.name, url: SITE.url, title: TITLE, description: DESCRIPTION },
};

const PRACTICES = [
  { name: "Individual doctors", price: PRICE.doctor, href: "/healthcare-marketing/doctors", body: "Consultants who practise across two or three hospitals and need patients to find them, not the hospital's switchboard." },
  { name: "Clinics", price: PRICE.clinic, href: "/healthcare-marketing/clinics", body: "Single and multi-chair clinics where the front desk is the bottleneck and the map pack decides the week." },
  { name: "Hospitals", price: PRICE.hospital, href: "/healthcare-marketing/hospitals", body: "Departments, branches and specialists, each needing their own demand and their own numbers." },
];

const SECTORS = [
  { name: "E-commerce & D2C", href: "/industries/ecommerce", body: "Contribution margin over revenue, COD and RTO economics, retention before scale." },
  { name: "SaaS & technology", href: "/industries/saas", body: "Bottom-of-funnel content and pipeline metrics, not MQL counts." },
  { name: "Hospitality & travel", href: "/industries/hospitality", body: "Shift the mix toward direct bookings without losing OTA visibility." },
  { name: "Real estate", href: "/industries/real-estate", body: "RERA-safe advertising, measured per site visit, not per lead." },
  { name: "Education", href: "/industries/education", body: "Enrolments planned against the admission calendar." },
  { name: "Financial services", href: "/industries/financial", body: "Acquisition inside SEBI, RBI and IRDAI advertising rules." },
  { name: "Professional services", href: "/industries/professional-services", body: "Growth for firms whose regulators restrict advertising." },
  { name: "Manufacturing & B2B", href: "/industries/manufacturing", body: "Specification depth, part-level search and export enquiries." },
  { name: "Nonprofit", href: "/industries/nonprofit", body: "Recurring giving, CSR funding and the FCRA and 80G realities." },
];

const PLATFORM = [
  ["Live queue", "Reception and consult room on one line of tokens."],
  ["Notes and prescriptions", "SOAP notes, ICD-10, allergy and interaction warnings."],
  ["Billing", "GST-ready invoices on cash, UPI and card."],
  ["Bookings with their source", "Every appointment knows where the patient came from."],
  ["DPDP-compliant", "Consent at registration and a full audit trail."],
  ["ABDM-ready", "ABHA creation and verification at registration."],
];

const RULES = [
  { law: "MCI Code of Ethics 2002, Regulation 6.1", body: "Doctors may not solicit patients or self-promote in ways that tout or exaggerate. The NMC's 2023 replacement was placed in abeyance, so the 2002 code still applies." },
  { law: "Drugs and Magic Remedies Act, 1954", body: "Advertising treatment to the public for a scheduled list of conditions, including infertility, obesity, diabetes and cancer, is a criminal offence. It applies to everyone." },
  { law: "CCPA guidelines on misleading advertisements, 2022", body: "Every claim must be substantiated and material limitations disclosed. A technically true statement that misleads overall still breaches them." },
  { law: "Digital Personal Data Protection Act, 2023", body: "Governs patient data in India, with Rules notified in November 2025 on consent, retention and breach reporting. HIPAA is US law and does not apply here." },
];

const STEPS = [
  { when: "Week 1", title: "Audit before opinions", body: "What you rank for, what you pay for, what a patient sees at midnight, and where enquiries drop. Yours in writing whether or not you hire us." },
  { when: "Weeks 2 to 4", title: "Fix the leaks first", body: "Profiles rebuilt, tracking installed, ad waste cut, the booking path unblocked and compliance risk removed from live copy." },
  { when: "Months 2 to 4", title: "Build the demand engine", body: "Condition and location pages, medically reviewed content, structured data, review systems and intent-led campaigns." },
  { when: "Ongoing", title: "Run the front desk on MedDeskOS", body: "Queue, records, reminders and recall in one place, so every enquiry has an owner and every visit is counted." },
];

const FAQ = [
  { q: "What does Monk Mantra do?", a: "We are a healthcare MarTech studio in Bengaluru: a marketing and software team under one roof. For doctors, clinics and hospitals we run SEO, paid media, content, conversion and analytics, run the front desk on MedDeskOS and build custom tools, so enquiries turn into attended appointments. The same team works in nine other sectors." },
  { q: "Can doctors legally advertise in India?", a: "Doctors cannot solicit patients or make promotional claims. They can be accurately listed, explain conditions and treatments, publish their qualifications and timings, and make it easy to book. Most of the growth we deliver comes from that permitted ground, done properly." },
  { q: "How long does it take to work?", a: "Leak fixes such as profiles, tracking, missed-call recovery and reminders usually show within the first month. Organic search compounds over three to six months, depending on your speciality and how competitive your catchment is." },
  { q: "How much does it cost?", a: `Retainers start from ${PRICE.doctor} a month for individual doctors, ${PRICE.clinic} for clinics and ${PRICE.hospital} for hospitals. Custom tools start from ${PRICE.singleTool} one-time. Other sectors start from ${PRICE.base} a month depending on scope. Every figure is scoped against what you actually need.` },
  { q: "Why does a marketing team run software?", a: "Because in a clinic the enquiry is the easy part. If calls after seven go unanswered and nobody confirms appointments, more marketing just buys more leaks. MedDeskOS and our custom tools close that gap, and give us the attended-patient numbers we report on." },
  { q: "Do you work outside healthcare?", a: "Yes. We work with e-commerce and D2C brands, SaaS companies, hotels and homestays, developers, schools, financial firms, professional practices, manufacturers and nonprofits. Healthcare is where we go deepest, because its rules and its front-desk gap reward specialisation, but the same measurement discipline runs through every sector." },
];

const WRAP = "mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10";
const TEXT_LINK = "inline-flex min-h-11 items-center font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold";
const BTN_QUIET = "inline-flex min-h-11 items-center rounded-full border border-line bg-white px-7 py-3 font-semibold text-paper transition-colors hover:border-gold hover:text-gold";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`size-5 ${className}`}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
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
      {/* Hero: the back of the business card. Type on the left, the arches standing on the fold at the right. */}
      <section className="relative overflow-hidden border-b border-line pt-16 lg:pt-20">
        <div className={`relative flex flex-col lg:min-h-[min(49.6vw,721px)] lg:justify-center ${WRAP}`}>
          <div className="relative z-10 pb-6 pt-12 sm:pt-16 lg:w-[56%] lg:py-14">
            <p className="text-xl font-semibold text-paper sm:text-2xl">Healthcare MarTech Studio</p>
            <h1 className="display mt-5 text-balance text-[13vw] sm:text-7xl lg:text-6xl xl:text-[5.25rem]">
              Every patient who looked for you, accounted for.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              We get doctors, clinics and hospitals found, close the gaps between the enquiry and the appointment, and report in patients who turned up rather than clicks.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#audit" className="btn-primary px-7 py-3">Get a free growth audit</a>
              <a href={SITE.booking} className={BTN_QUIET}>Book a 30-minute call</a>
            </div>
            <p className="mt-5 text-muted">
              Not in healthcare? <a href="#sectors" className={TEXT_LINK}>The same team works in nine other sectors</a>
            </p>
          </div>
        </div>
        <Arches
          draw
          className="pointer-events-none relative ml-auto block h-auto w-[74vw] max-w-[430px] lg:absolute lg:bottom-0 lg:right-0 lg:w-[min(44vw,640px)] lg:max-w-none"
        />
      </section>

      {/* Practices */}
      <section id="practices" aria-labelledby="pr-h" className={`scroll-mt-24 py-16 lg:py-28 ${WRAP}`}>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
          <h2 id="pr-h" className="display text-4xl sm:text-6xl">Built around how your practice works.</h2>
          <p className="max-w-lg text-lg text-muted">A consultant, a clinic and a hospital lose patients in different places. Each gets its own plan, its own price and its own numbers.</p>
        </div>
        <div className="mt-12 divide-y divide-line border-y border-line">
          {PRACTICES.map((p) => (
            <Link key={p.name} href={p.href} className="group grid gap-3 py-8 sm:grid-cols-[1.1fr_1.6fr_auto] sm:items-center sm:gap-10 lg:py-10">
              <h3 className="display text-3xl transition-colors group-hover:text-gold sm:text-4xl">{p.name}</h3>
              <p className="max-w-xl text-muted">{p.body}</p>
              <p className="flex items-center justify-between gap-5 whitespace-nowrap text-paper sm:justify-end">
                <span>from <span className="font-semibold tabular-nums">{p.price}</span> a month</span>
                <span className="grid size-11 place-items-center rounded-full border border-line bg-white text-paper transition-all group-hover:translate-x-1 group-hover:border-gold group-hover:bg-gold group-hover:text-white"><Arrow /></span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Statement and the patient flow */}
      <section className="border-y border-line bg-ink-2">
        <div className={`py-16 lg:py-28 ${WRAP}`}>
          <p className="display display-loose max-w-5xl text-[1.7rem] sm:text-4xl lg:text-5xl">
            <span className="text-muted">Patients don&apos;t disappear at the search.</span> They disappear at the missed call after seven, the enquiry nobody followed up, and the clinic that answered first. Each one went four hundred metres down the road.
          </p>
          <p className="mt-8 max-w-2xl text-lg text-muted">
            So we treat growth as one system: demand, conversion and measurement, run by a single team.
          </p>
          <div className="card mt-12 p-5 sm:p-8">
            <EnquiryFlow />
          </div>
        </div>
      </section>

      <div className="pt-12 lg:pt-20">
        <Stages />
      </div>

      {/* Proof numbers */}
      <section aria-label="Monk Mantra in numbers" className="relative border-b border-line bg-butter/70">
        <div aria-hidden="true" className="brand-gradient h-[3px]" />
        <dl className="mx-auto grid max-w-[1320px] grid-cols-2 lg:grid-cols-4">
          {[
            ["45+", "doctors served in the last 18 months"],
            ["1 week", "to a written audit you keep"],
            ["2–4", "weeks to ship a custom front-desk tool"],
            [PRICE.doctor, "a month, the entry point for a doctor"],
          ].map(([v, k], i) => (
            <div key={k} className={`px-4 py-10 sm:px-6 lg:px-10 lg:py-14 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <dt className="sr-only">{k}</dt>
              <dd>
                <span className="display-condensed block whitespace-nowrap text-[9.5vw] text-paper sm:text-5xl lg:text-[clamp(2.5rem,4.4vw,4rem)]">{v}</span>
                <span className="mt-4 block max-w-[22ch] text-sm text-muted">{k}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* MedDeskOS */}
      <section aria-labelledby="md-h">
        <div className={`grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-28 ${WRAP}`}>
          <div>
            <p className="font-semibold text-gold">The platform layer</p>
            <h2 id="md-h" className="display mt-3 text-5xl sm:text-7xl">MedDeskOS</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Our cloud front desk and EMR for Indian outpatient practices. It is where marketing ends and care begins: every booking lands here with its source, and the visit, prescription and invoice join the same record we measure against.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/platform" className="btn-primary px-7 py-3">How MedDeskOS fits</Link>
              <a href={SITE.meddeskos} className={BTN_QUIET}>Visit meddeskos.com</a>
            </div>
          </div>
          <ul className="card grid content-start gap-px self-start overflow-hidden bg-line sm:grid-cols-2">
            {PLATFORM.map(([k, v]) => (
              <li key={k} className="bg-white p-5">
                <p className="font-semibold">{k}</p>
                <p className="mt-1 text-sm text-muted">{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LeakEstimator />

      {/* Compliance */}
      <section aria-labelledby="law-h" className={`py-16 lg:py-28 ${WRAP}`}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 id="law-h" className="display text-4xl sm:text-5xl">What healthcare can and cannot say in India.</h2>
            <p className="mt-6 max-w-md text-lg text-muted">
              Getting this wrong is a regulatory problem, and the doctor carries the consequence, not the agency. Every campaign we run is written inside these four.
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {RULES.map((r) => (
              <div key={r.law} className="grid gap-2 py-7 sm:grid-cols-[1fr_1.5fr] sm:gap-8">
                <dt className="font-semibold text-paper">{r.law}</dt>
                <dd className="text-muted">{r.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sectors */}
      <section id="sectors" aria-labelledby="sec-h" className="scroll-mt-24 border-t border-line">
        <div className={`py-16 lg:py-28 ${WRAP}`}>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <h2 id="sec-h" className="display text-4xl sm:text-5xl">The same discipline, in nine more sectors.</h2>
            <div>
              <p className="max-w-2xl text-lg text-muted">Keyword research works the same for a hotel and a hospital. What a customer is worth, how long they take to decide and what you may legally say to them does not, so every sector gets its own playbook.</p>
              <Link href="/industries" className={`mt-3 ${TEXT_LINK}`}>How the work differs by sector</Link>
            </div>
          </div>
          <ul className="mt-12 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((s) => (
              <li key={s.href} className="border-b border-line">
                <Link href={s.href} className="group flex h-full items-start justify-between gap-4 py-6">
                  <span>
                    <span className="block text-lg font-semibold text-paper transition-colors group-hover:text-gold">{s.name}</span>
                    <span className="mt-1.5 block text-muted">{s.body}</span>
                  </span>
                  <Arrow className="mt-1 shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-gold" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-muted">
            A health brand rather than a provider? <Link href="/industries/healthcare" className={TEXT_LINK}>Pharma, medtech and wellness have their own practice</Link>
          </p>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="pro-h" className="border-t border-line">
        <div className={`py-16 lg:py-28 ${WRAP}`}>
          <h2 id="pro-h" className="display max-w-3xl text-4xl sm:text-6xl">The first month should pay for itself.</h2>
          <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t border-line py-8">
                <p className="flex items-end justify-between">
                  <span className="display-condensed brand-text text-6xl">{i + 1}</span>
                  <span className="text-sm font-semibold text-gold">{s.when}</span>
                </p>
                <h3 className="mt-7 text-xl font-semibold text-paper">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="border-t border-line">
        <div className={`grid gap-10 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-28 ${WRAP}`}>
          <h2 id="faq-h" className="display text-4xl sm:text-5xl">Questions we get asked.</h2>
          <div className="divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-paper [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-xl font-normal text-gold transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="audit" aria-labelledby="cta-h" className="relative scroll-mt-24 overflow-hidden border-t border-line bg-ink-2">
        <div aria-hidden="true" className="wash pointer-events-none absolute inset-0" />
        <div className={`relative grid gap-12 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-28 ${WRAP}`}>
          <div>
            <h2 id="cta-h" className="display text-5xl sm:text-6xl">Find the patients you are already losing.</h2>
            <p className="mt-6 max-w-md text-lg text-muted">
              Send your name, number and practice. You get a written audit of your search visibility, ad waste and enquiry-to-appointment friction, with no obligation. Other sectors get the same audit.
            </p>
            <p className="mt-6 text-muted">
              Prefer to talk? <a href={SITE.whatsapp} className={TEXT_LINK}>WhatsApp {SITE.phone}</a>
            </p>
          </div>
          <div className="card p-6 sm:p-8"><LeadForm source="home" example="e.g. Sunrise Children's Clinic, or yourclinic.in" /></div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
