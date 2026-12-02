import { Icon } from "./Icon";

/* A code-built picture of the MedDeskOS front desk. Sample data, labelled as such; not a screenshot. */
const ROWS = [
  { token: "A-14", name: "Priya S.", doctor: "Dr Rao", source: "Google profile", state: "In consult" },
  { token: "A-15", name: "Arjun M.", doctor: "Dr Rao", source: "WhatsApp", state: "Waiting" },
  { token: "A-16", name: "Meera K.", doctor: "Dr Iyer", source: "Website", state: "Waiting" },
  { token: "A-17", name: "Rahul D.", doctor: "Dr Iyer", source: "Referral", state: "Booked 11:45" },
] as const;

export function QueueMock() {
  return (
    <div aria-hidden="true" className="relative">
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <p className="flex items-center gap-2 text-sm font-semibold text-paper"><Icon name="queue" className="size-4 text-gold" />Live queue</p>
          <p className="text-xs text-muted">Sample data</p>
        </div>
        <ul className="divide-y divide-line">
          {ROWS.map((r, i) => (
            <li key={r.token} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-3.5">
              <span className={`grid h-10 w-14 place-items-center rounded-xl text-sm font-semibold tabular-nums ${i === 0 ? "brand-gradient text-white" : "bg-ink-3 text-paper"}`}>{r.token}</span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-paper">{r.name}<span className="hidden font-normal text-muted sm:inline"> with {r.doctor}</span></span>
                <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted"><Icon name="link" className="size-3.5" />{r.source}</span>
              </span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${i === 0 ? "bg-gold text-white" : "bg-ink-3 text-paper"}`}>{r.state}</span>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-3 gap-px border-t border-line bg-line text-center">
          {[["Seen today", "23"], ["Waiting", "2"], ["Billed", "₹18,400"]].map(([k, v]) => (
            <div key={k} className="bg-white px-3 py-3.5">
              <p className="display-condensed text-2xl text-paper">{v}</p>
              <p className="mt-1 text-xs text-muted">{k}</p>
            </div>
          ))}
        </div>
      </div>
      {/* The detail the marketing depends on: each booking keeps its source. */}
      <div className="float relative z-10 -mt-3 ml-5 hidden w-64 rounded-2xl border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(72,0,114,.5)] sm:block">
        <p className="flex items-center gap-2 text-xs font-semibold text-gold"><Icon name="check" className="size-4" />Booking received</p>
        <p className="mt-1.5 text-sm text-paper">Source kept with the record: <span className="font-semibold">Google profile</span></p>
      </div>
    </div>
  );
}
