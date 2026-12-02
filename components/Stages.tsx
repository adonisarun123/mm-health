"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon, type IconName } from "./Icon";
import { ConvertPanel, FoundPanel, MeasurePanel } from "./StagePanels";

const STAGES: readonly { name: string; icon: IconName; title: string; body: string; items: readonly string[]; href: string; Panel: () => React.ReactNode }[] = [
  {
    name: "Get found",
    icon: "search",
    title: "Be the practice a patient finds first",
    body: "Search, maps, ads and AI answers decide who gets the enquiry. We build the pages, profiles and campaigns that put you there, written inside India's medical advertising rules.",
    items: ["SEO and local search", "Google and Meta ads", "Content that AI answers cite", "Reviews and reputation"],
    href: "/services/seo-organic-growth",
    Panel: FoundPanel,
  },
  {
    name: "Convert",
    icon: "chat",
    title: "Turn enquiries into attended appointments",
    body: "Most growth is lost at the missed call, the slow reply and the form nobody followed up. Bookings land in MedDeskOS with their source attached, and WhatsApp confirms, reminds and recovers missed calls.",
    items: ["Conversion optimisation", "WhatsApp and email automation", "CRM and lead routing", "MedDeskOS for clinics"],
    href: "/services/conversion-optimization",
    Panel: ConvertPanel,
  },
  {
    name: "Measure",
    icon: "bars",
    title: "Report in patients, not impressions",
    body: "We join marketing to the visits that actually happened, so budget goes where patients come from: cost per attended patient by source, doctor and branch.",
    items: ["GA4 and call tracking done properly", "Cost per attended patient by source", "Doctor and branch dashboards", "Lost-enquiry reports"],
    href: "/services/analytics-reporting",
    Panel: MeasurePanel,
  },
];

/**
 * The three stages as a showcase: pick a stage on the left, see its worked example on the
 * right. On phones the example opens under the stage that is selected.
 */
export function Stages() {
  const [active, setActive] = useState(0);
  const ActivePanel = STAGES[active].Panel;

  return (
    <section aria-labelledby="stages-h" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-10 lg:py-28">
      <div className="rise-in mx-auto max-w-3xl text-center">
        <h2 id="stages-h" className="display text-4xl sm:text-6xl">One team from search result to attended appointment.</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          Most agencies stop at the enquiry. We run all three stages as one system. Pick a stage to see it at a paediatric clinic.
        </p>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.1fr] lg:items-stretch lg:gap-8">
        <div className="flex flex-col gap-3">
          {STAGES.map((s, i) => {
            const open = active === i;
            const P = s.Panel;
            return (
              <div key={s.name} className={`rounded-[24px] border transition-colors duration-300 ${open ? "border-transparent bg-ink-2" : "border-line bg-white hover:border-gold/50"}`}>
                <h3>
                  <button
                    type="button"
                    id={`stage-btn-${i}`}
                    aria-expanded={open}
                    aria-controls={`stage-body-${i}`}
                    onClick={() => setActive(i)}
                    className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                  >
                    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-300 ${open ? "brand-gradient text-white" : "bg-ink-3 text-gold"}`}>
                      <Icon name={s.icon} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-gold">{i + 1}. {s.name}</span>
                      <span className="display mt-1 block text-2xl sm:text-[1.75rem]">{s.title}</span>
                    </span>
                  </button>
                </h3>
                <div id={`stage-body-${i}`} role="region" aria-labelledby={`stage-btn-${i}`} hidden={!open} className="px-5 pb-6 sm:px-6 lg:pl-[5.5rem]">
                  <p className="max-w-xl leading-relaxed text-muted">{s.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li key={it} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm text-paper">{it}</li>
                    ))}
                  </ul>
                  <Link href={s.href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                    How {s.name.toLowerCase()} works
                  </Link>
                  <div className="mesh mt-5 rounded-[20px] p-3 sm:p-5 lg:hidden">
                    <P />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mesh relative hidden rounded-[28px] p-8 lg:flex lg:flex-col lg:justify-center xl:p-12">
          <p className="mb-4 text-sm font-semibold text-gold">Worked example: a paediatric clinic</p>
          <ActivePanel key={active} />
        </div>
      </div>
    </section>
  );
}
