import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { Arches } from "@/components/Arches";
import { CountUp } from "@/components/CountUp";
import { EnquiryFlow } from "@/components/EnquiryFlow";
import { Icon, type IconName } from "@/components/Icon";
import { QueueMock } from "@/components/QueueMock";
import { Stages } from "@/components/Stages";
import { LeakEstimator } from "@/components/LeakEstimator";
import { LeadForm } from "@/components/LeadForm";
import { CtaBand } from "@/components/CtaBand";
import { PRICE, SITE } from "@/lib/site";

const TITLE = "Healthcare MarTech for Doctors & Clinics | Monk Mantra";
const DESCRIPTION =
  "Healthcare MarTech studio in Bengaluru for doctors, clinics and hospitals: search, ads, front-desk automation and MedDeskOS, reported in attended patients.";

/** The homepage leads with healthcare, as the business card does; every other page keeps the site-wide defaults. */
export const metadata: Metadata = withSeo({
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE.name, url: SITE.url, title: TITLE, description: DESCRIPTION },
});

const PRACTICES: { name: string; price: string; href: string; icon: IconName; tone: string; body: string }[] = [
  { name: "Individual doctors", price: PRICE.doctor, href: "/healthcare-marketing/doctors", icon: "stethoscope", tone: "bg-blush", body: "Consultants who practise across two or three hospitals and need patients to find them, not the hospital's switchboard." },
  { name: "Clinics", price: PRICE.clinic, href: "/healthcare-marketing/clinics", icon: "clinic", tone: "bg-butter", body: "Single and multi-chair clinics where the front desk is the bottleneck and the map pack decides the week." },
  { name: "Hospitals", price: PRICE.hospital, href: "/healthcare-marketing/hospitals", icon: "hospital", tone: "bg-lilac", body: "Departments, branches and specialists, each needing their own demand and their own numbers." },
];

const SECTORS: { name: string; href: string; icon: IconName; body: string }[] = [
  { name: "E-commerce & D2C", href: "/industries/ecommerce", icon: "cart", body: "Contribution margin over revenue, COD and RTO economics, retention before scale." },
  { name: "SaaS & technology", href: "/industries/saas", icon: "code", body: "Bottom-of-funnel content and pipeline metrics, not MQL counts." },
  { name: "Hospitality & travel", href: "/industries/hospitality", icon: "bed", body: "Shift the mix toward direct bookings without losing OTA visibility." },
  { name: "Real estate", href: "/industries/real-estate", icon: "home", body: "RERA-safe advertising, measured per site visit, not per lead." },
  { name: "Education", href: "/industries/education", icon: "cap", body: "Enrolments planned against the admission calendar." },
  { name: "Financial services", href: "/industries/financial", icon: "bank", body: "Acquisition inside SEBI, RBI and IRDAI advertising rules." },
  { name: "Professional services", href: "/industries/professional-services", icon: "briefcase", body: "Growth for firms whose regulators restrict advertising." },
  { name: "Manufacturing & B2B", href: "/industries/manufacturing", icon: "factory", body: "Specification depth, part-level search and export enquiries." },
  { name: "Nonprofit", href: "/industries/nonprofit", icon: "heart", body: "Recurring giving, CSR funding and the FCRA and 80G realities." },
];

const PLATFORM: [IconName, string, string][] = [
  ["queue", "Live queue", "Reception and consult room on one line of tokens."],
  ["note", "Notes and prescriptions", "SOAP notes, ICD-10, allergy and interaction warnings."],
  ["receipt", "Billing", "GST-ready invoices on cash, UPI and card."],
  ["link", "Bookings with their source", "Every appointment knows where the patient came from."],
  ["lock", "DPDP-compliant", "Consent at registration and a full audit trail."],
  ["id", "ABDM-ready", "ABHA creation and verification at registration."],
];

/** What the studio actually does, for the ribbon under the hero. Each has its own page on the site. */
const RIBBON = ["Local SEO", "Google Business Profile", "Google Ads", "Reputation", "WhatsApp automation", "Appointment booking", "Patient CRM", "MedDeskOS", "Dashboards", "Content doctors review"];

const RULES: { icon: IconName; law: string; body: string }[] = [
  { icon: "megaphone", law: "MCI Code of Ethics 2002, Regulation 6.1", body: "Doctors may not solicit patients or self-promote in ways that tout or exaggerate. The NMC's 2023 replacement was placed in abeyance, so the 2002 code still applies." },
  { icon: "shield", law: "Drugs and Magic Remedies Act, 1954", body: "Advertising treatment to the public for a scheduled list of conditions, including infertility, obesity, diabetes and cancer, is a criminal offence. It applies to everyone." },
  { icon: "scale", law: "CCPA guidelines on misleading advertisements, 2022", body: "Every claim must be substantiated and material limitations disclosed. A technically true statement that misleads overall still breaches them." },
  { icon: "lock", law: "Digital Personal Data Protection Act, 2023", body: "Governs patient data in India, with Rules notified in November 2025 on consent, retention and breach reporting. HIPAA is US law and does not apply here." },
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
/** Inset, rounded, full-width colour blocks: the hero, the dark bands and the closing panel. */
const PANEL = "mx-3 overflow-hidden rounded-[28px] sm:mx-4";
const TEXT_LINK = "inline-flex min-h-11 items-center font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold";
const BTN_QUIET = "inline-flex min-h-11 items-center rounded-full border border-line bg-white px-7 py-3 font-semibold text-paper transition-colors hover:border-gold hover:text-gold";
const GLASS = "rounded-2xl border border-white/80 bg-white/90 shadow-[0_22px_50px_-26px_rgba(29,20,31,.55)] backdrop-blur";

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      {/* Hero: the back of the business card, with the product floating over the arches. */}
      <section className="pt-3 sm:pt-4">
        <div className={`mesh relative ${PANEL}`}>
          <div className={`relative flex flex-col lg:min-h-[min(51vw,750px)] lg:justify-center ${WRAP}`}>
            <div className="relative z-10 pb-2 pt-28 sm:pt-32 lg:w-[54%] lg:pb-12 lg:pt-28">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-white/70 py-1.5 pl-2 pr-4 text-sm font-semibold text-paper backdrop-blur">
                <span aria-hidden="true" className="brand-gradient size-5 rounded-full" />
                Healthcare MarTech Studio
              </p>
              <h1 className="display mt-6 text-balance text-[13vw] sm:text-7xl lg:text-6xl xl:text-[5.25rem]">
                Every patient who looked for you, accounted for.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/75">
                We get doctors, clinics and hospitals found, close the gaps between the enquiry and the appointment, and report in patients who turned up rather than clicks.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#audit" className="btn-primary px-7 py-3">Get a free growth audit</a>
                <a href={SITE.booking} className={BTN_QUIET}>Book a 30-minute call</a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-sm text-paper/75">
                <li className="flex items-center gap-2"><Icon name="check" className="size-4 text-gold" />45+ doctors served in the last 18 months</li>
                <li className="flex items-center gap-2"><Icon name="check" className="size-4 text-gold" />Written audit in one week</li>
                <li><a href="#sectors" className="font-semibold text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">Not in healthcare? Nine other sectors</a></li>
              </ul>
            </div>
          </div>

          <div aria-hidden="true" className="pointer-events-none relative ml-auto mt-6 w-[86vw] max-w-[470px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[min(42vw,610px)] lg:max-w-none">
            <Arches draw className="block h-auto w-full" />
            {/* Found: the map result */}
            <div className={`float absolute left-[-4%] top-[9%] w-[62%] max-w-[290px] p-3.5 sm:p-4 xl:left-[-14%] ${GLASS}`}>
              <p className="flex items-center gap-2 rounded-full bg-ink-3 px-3 py-1.5 text-xs text-muted"><Icon name="search" className="size-3.5" />paediatrician near me</p>
              <p className="mt-3 flex items-center justify-between text-sm font-semibold text-gold">Your clinic<span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-semibold text-white">1st</span></p>
              <p className="mt-0.5 text-xs text-muted">4.8 rating, 1.2 km, open till 9 pm</p>
            </div>
            {/* Answered: the WhatsApp confirmation */}
            <div className={`float absolute right-[5%] top-[43%] w-[60%] max-w-[280px] p-3.5 sm:p-4 ${GLASS}`} style={{ animationDelay: "-2.4s" }}>
              <p className="flex items-center gap-2 text-xs font-semibold text-[#128c4a]"><Icon name="chat" className="size-4" />WhatsApp</p>
              <p className="mt-2 rounded-xl rounded-bl-sm bg-ink-3 px-3 py-2 text-xs leading-snug text-paper sm:text-[13px]">Hello Priya, your appointment is confirmed for Tue, 11:30 am.</p>
            </div>
            {/* Attended: the number the report is built on */}
            <div className={`float absolute bottom-[8%] left-[2%] hidden w-[50%] max-w-[230px] p-4 sm:block xl:left-[-6%] ${GLASS}`} style={{ animationDelay: "-4.6s" }}>
              <p className="text-xs text-muted">Attended this month, sample data</p>
              <p className="display-condensed mt-1 text-4xl text-paper">268</p>
              <div className="mt-3 flex h-9 items-end gap-1.5">
                {[38, 52, 46, 64, 58, 76, 100].map((h, i) => (
                  <span key={i} className={`flex-1 rounded-sm ${i === 6 ? "brand-gradient" : "bg-ink-3"}`} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ribbon of what the studio does */}
      <div aria-hidden="true" className="overflow-hidden py-8 lg:py-10">
        <div className="ribbon">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center">
              {RIBBON.map((r) => (
                <li key={r} className="display flex items-center whitespace-nowrap text-2xl text-paper/70 sm:text-3xl">
                  <span className="px-6 sm:px-9">{r}</span>
                  <span className="brand-gradient size-2 rounded-full" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Numbers, as a bento */}
      <section aria-labelledby="num-h" className={`pb-16 lg:pb-28 ${WRAP}`}>
        <h2 id="num-h" className="sr-only">Monk Mantra in numbers</h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(210px,auto))]">
          <li className="tile-gradient rise-in relative col-span-2 flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[28px] p-7 text-white sm:p-9 lg:col-span-5 lg:row-span-2">
            <svg aria-hidden="true" viewBox="0 0 300 300" fill="none" className="absolute -right-10 -top-6 w-[72%] opacity-35">
              <path d="M40 300V170a110 110 0 0 1 220 0v130" stroke="#fff" strokeWidth="46" />
              <path d="M104 300V170a46 46 0 0 1 92 0v130" stroke="#fff" strokeWidth="2" />
            </svg>
            <p className="display-condensed relative text-[5.5rem] sm:text-[8rem] lg:text-[9.5rem]"><CountUp to={45} suffix="+" /></p>
            <p className="relative mt-3 max-w-[18ch] text-xl font-semibold sm:text-2xl">doctors served in the last 18 months</p>
          </li>
          <li className="rise-in flex flex-col justify-between rounded-[28px] bg-butter p-6 sm:p-7 lg:col-span-4">
            <Icon name="note" className="size-8 text-[#b4470c]" />
            <div>
              <p className="display-condensed text-5xl text-paper sm:text-6xl">1 week</p>
              <p className="mt-2 text-muted">to a written audit you keep</p>
            </div>
          </li>
          <li className="rise-in flex flex-col justify-between rounded-[28px] bg-lilac p-6 sm:p-7 lg:col-span-3">
            <Icon name="clock" className="size-8 text-arch-indigo" />
            <div>
              <p className="display-condensed text-5xl text-paper sm:text-6xl">2–4</p>
              <p className="mt-2 text-muted">weeks to ship a custom front-desk tool</p>
            </div>
          </li>
          <li className="panel-dark rise-in flex flex-col justify-between rounded-[28px] p-6 sm:p-7 lg:col-span-3">
            <Icon name="stethoscope" className="size-8 text-arch-orange" />
            <div>
              <p className="display-condensed whitespace-nowrap text-[8.4vw] sm:text-5xl lg:text-[clamp(2.4rem,3.6vw,3.5rem)]">{PRICE.doctor}</p>
              <p className="mt-2 text-white/75">a month, the entry point for a doctor</p>
            </div>
          </li>
          <li className="rise-in flex flex-col justify-between rounded-[28px] bg-blush p-6 sm:p-7 lg:col-span-4">
            <Icon name="search" className="size-8 text-[#99135f]" />
            <div>
              <p className="display-condensed text-5xl text-paper sm:text-6xl"><CountUp to={20} suffix="+" /> years</p>
              <p className="mt-2 text-muted">of search experience leading the team</p>
            </div>
          </li>
        </ul>
      </section>

      {/* Practices */}
      <section id="practices" aria-labelledby="pr-h" className={`scroll-mt-24 pb-16 lg:pb-28 ${WRAP}`}>
        <div className="rise-in mx-auto max-w-3xl text-center">
          <h2 id="pr-h" className="display text-4xl sm:text-6xl">Built around how your practice works.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">A consultant, a clinic and a hospital lose patients in different places. Each gets its own plan, price and numbers.</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PRACTICES.map((p) => (
            <Link key={p.name} href={p.href} className={`rise-in group relative flex flex-col overflow-hidden rounded-[28px] p-7 lg:min-h-[26rem] transition-transform duration-300 ease-out-quint hover:-translate-y-1.5 sm:p-8 ${p.tone}`}>
              {/* The arch from the card, as a window for the icon */}
              <div className="relative mx-auto w-[40%] max-w-[220px] transition-transform lg:w-[58%] duration-500 ease-out-quint group-hover:scale-[1.04]">
                <div className="aspect-[4/5] rounded-t-full" style={{ backgroundImage: "linear-gradient(180deg, var(--color-arch-orange), var(--color-arch-red) 24%, var(--color-arch-magenta) 52%, var(--color-gold) 100%)" }} />
                <div className="absolute inset-x-[19%] bottom-0 top-[19%] grid place-items-center rounded-t-full bg-white/90 text-gold">
                  <Icon name={p.icon} className="size-12" />
                </div>
              </div>
              <h3 className="display mt-7 text-4xl lg:mt-9">{p.name}</h3>
              <p className="mt-3 text-paper/75">{p.body}</p>
              <p className="mt-auto flex items-center justify-between gap-4 pt-8 text-paper">
                <span>from <span className="font-semibold tabular-nums">{p.price}</span> a month</span>
                <span className="grid size-12 place-items-center rounded-full bg-white text-paper transition-colors duration-300 group-hover:bg-gold group-hover:text-white"><Icon name="arrow" className="size-5" /></span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title="Not sure which plan fits your practice?" body="Tell us your practice and city. We send written findings within a week, with the plan and price we would recommend." />

      {/* Statement and the patient flow, on the dark band */}
      <section className={`panel-dark ${PANEL}`}>
        <div className={`py-16 lg:py-24 ${WRAP}`}>
          <p className="display display-loose rise-in max-w-5xl text-[1.7rem] sm:text-4xl lg:text-5xl">
            <span className="text-white/55">Patients don&apos;t disappear at the search.</span> They disappear at the missed call after seven, the enquiry nobody followed up, and the clinic that answered first.
          </p>
          <div className="mt-12 rounded-[24px] border border-white/12 bg-white/[0.06] p-5 sm:p-8">
            <EnquiryFlow dark />
          </div>
        </div>
      </section>

      <Stages />

      {/* MedDeskOS */}
      <section aria-labelledby="md-h">
        <div className={`grid gap-14 pb-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:pb-28 ${WRAP}`}>
          <div className="rise-in">
            <p className="inline-flex items-center gap-2 rounded-full bg-ink-3 px-4 py-1.5 text-sm font-semibold text-gold">The platform layer</p>
            <h2 id="md-h" className="display mt-5 text-5xl sm:text-7xl">MedDeskOS</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Our cloud front desk and EMR for Indian outpatient practices. Every booking lands here with its source, and the visit, prescription and invoice join the same record we measure against.
            </p>
            <ul className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {PLATFORM.map(([icon, k, v]) => (
                <li key={k} className="flex gap-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink-3 text-gold"><Icon name={icon} className="size-5" /></span>
                  <span>
                    <span className="block font-semibold text-paper">{k}</span>
                    <span className="mt-0.5 block text-sm text-muted">{v}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/platform" className="btn-primary px-7 py-3">How MedDeskOS fits</Link>
              <a href={SITE.meddeskos} className={BTN_QUIET}>Visit meddeskos.com</a>
            </div>
          </div>
          <div className="mesh rise-in rounded-[24px] p-5 sm:p-8 lg:p-10">
            <QueueMock />
          </div>
        </div>
      </section>

      <LeakEstimator />

      {/* Compliance */}
      <section aria-labelledby="law-h" className={`py-16 lg:py-28 ${WRAP}`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="rise-in lg:sticky lg:top-32 lg:self-start">
            <h2 id="law-h" className="display text-4xl sm:text-5xl">What healthcare can and cannot say in India.</h2>
            <p className="mt-6 max-w-md text-lg text-muted">
              Getting this wrong is a regulatory problem, and the doctor carries the consequence, not the agency. Every campaign we run is written inside these four.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {RULES.map((r) => (
              <li key={r.law} className="rise-in rounded-[24px] border border-line bg-white p-7 transition-colors hover:border-gold/50">
                <span className="grid size-12 place-items-center rounded-2xl bg-ink-3 text-gold"><Icon name={r.icon} /></span>
                <h3 className="mt-6 text-lg font-semibold leading-snug text-paper">{r.law}</h3>
                <p className="mt-3 text-muted">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sectors */}
      <section id="sectors" aria-labelledby="sec-h" className={`scroll-mt-24 bg-ink-2 ${PANEL}`}>
        <div className={`py-16 lg:py-24 ${WRAP}`}>
          <div className="rise-in mx-auto max-w-3xl text-center">
            <h2 id="sec-h" className="display text-4xl sm:text-6xl">The same discipline, in nine more sectors.</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">What a customer is worth, how long they take to decide and what you may legally say to them differs by sector, so each gets its own playbook.</p>
          </div>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {SECTORS.map((s) => (
              <li key={s.href} className="rise-in">
                <Link href={s.href} className="group flex h-full items-start gap-4 rounded-[22px] bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_50px_-34px_rgba(72,0,114,.55)] sm:p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink-3 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white"><Icon name={s.icon} /></span>
                  <span>
                    <span className="block text-lg font-semibold text-paper">{s.name}</span>
                    <span className="mt-1 block text-[15px] leading-snug text-muted">{s.body}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-muted">
            <Link href="/industries" className={TEXT_LINK}>How the work differs by sector</Link>
            <span className="mx-3 hidden sm:inline" aria-hidden="true">/</span>
            <span className="block sm:inline">A health brand, not a provider? <Link href="/industries/healthcare" className={TEXT_LINK}>Pharma, medtech and wellness</Link></span>
          </p>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="pro-h" className={`py-16 lg:py-28 ${WRAP}`}>
        <h2 id="pro-h" className="display rise-in mx-auto max-w-3xl text-center text-4xl sm:text-6xl">The first month should pay for itself.</h2>
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <li aria-hidden="true" className="brand-gradient absolute inset-x-0 top-7 hidden h-[3px] rounded-full lg:block" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="rise-in relative">
              <span className="relative grid size-14 place-items-center rounded-full bg-white shadow-[0_0_0_3px_var(--color-line)]">
                <span className="display-condensed brand-text text-3xl">{i + 1}</span>
              </span>
              <p className="mt-6 text-sm font-semibold text-gold">{s.when}</p>
              <h3 className="mt-1.5 text-xl font-semibold text-paper">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand variant="dark" title="Start with the audit. Keep it either way." body="Your search visibility, ad waste and the steps where enquiries stall, in writing within a week." />

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="border-t border-line">
        <div className={`grid gap-10 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-28 ${WRAP}`}>
          <h2 id="faq-h" className="display text-4xl sm:text-5xl">Questions we get asked.</h2>
          <div className="flex flex-col gap-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-[20px] border border-line bg-white px-6 py-2 transition-colors open:border-transparent open:bg-ink-2">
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

      {/* Closing panel */}
      <section id="audit" aria-labelledby="cta-h" className={`panel-dark relative mb-3 scroll-mt-24 sm:mb-4 ${PANEL}`}>
        <Arches className="pointer-events-none absolute bottom-0 right-0 hidden h-[88%] w-auto lg:block" />
        <div className={`relative grid gap-12 py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:py-24 ${WRAP}`}>
          <div>
            <h2 id="cta-h" className="display text-5xl sm:text-6xl">Find the patients you are already losing.</h2>
            <p className="mt-6 max-w-md text-lg text-white/75">
              Send your name, number and practice. You get a written audit of your search visibility, ad waste and enquiry-to-appointment friction, with no obligation. Other sectors get the same audit.
            </p>
            <p className="mt-6 text-white/75">
              Prefer to talk? <a href={SITE.whatsapp} className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">WhatsApp {SITE.phone}</a>
            </p>
          </div>
          <div className="rounded-[24px] bg-white p-6 text-paper shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] sm:p-8"><LeadForm source="home" example="e.g. Sunrise Children's Clinic, or yourclinic.in" /></div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
