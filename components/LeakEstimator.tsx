"use client";
import { useMemo, useState } from "react";

// Assumptions carried over from the old site and stated on the page.
const A = { unanswered: 0.25, bookRate: 0.5, noShow: 0.22, localGap: 0.2 };

const TYPES = {
  doctor: { label: "Individual doctor", enquiries: 90, value: 1500 },
  clinic: { label: "Clinic", enquiries: 180, value: 2500 },
  hospital: { label: "Hospital", enquiries: 900, value: 6000 },
} as const;
type T = keyof typeof TYPES;

const ENQ = { min: 20, max: 3000, step: 10 };
const VAL = { min: 300, max: 50000, step: 100 };

/** Rounded to the precision an estimate deserves: thousands below a lakh, one decimal above. */
const inr = (n: number) => {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(1)} crore`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} lakh`;
  if (n >= 1e4) return `₹${(Math.round(n / 1000) * 1000).toLocaleString("en-IN")}`;
  return `₹${(Math.round(n / 100) * 100).toLocaleString("en-IN")}`;
};

/** Share of the summed leaks treated as recoverable at the low end of the range. */
const LOW_SHARE = 0.6;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function NumberControl({
  label, value, onChange, range, prefix = "", id,
}: { label: string; value: number; onChange: (v: number) => void; range: typeof ENQ; prefix?: string; id: string }) {
  const set = (v: number) => onChange(clamp(Math.round(v / range.step) * range.step, range.min, range.max));
  const big = value >= 1000 ? 10 : 1;
  const btn = "grid size-11 shrink-0 place-items-center rounded-full border border-field text-lg text-paper transition-colors hover:border-paper disabled:opacity-40";
  return (
    <div className="mt-8">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm text-muted">{label}</label>
        <div className="flex items-center gap-2">
          <button type="button" className={btn} aria-label={`Decrease ${label.toLowerCase()}`} disabled={value <= range.min} onClick={() => set(value - range.step * big)}>−</button>
          <div className="flex h-11 items-center rounded-xl border border-field bg-ink px-3 focus-within:border-gold">
            {prefix && <span className="text-muted">{prefix}</span>}
            <input
              id={id}
              type="number"
              inputMode="numeric"
              min={range.min}
              max={range.max}
              step={range.step}
              value={value}
              onChange={(e) => onChange(clamp(+e.target.value || range.min, range.min, range.max))}
              onBlur={(e) => set(+e.target.value || range.min)}
              className="num h-full w-[5.5ch] bg-transparent text-right text-base text-paper tabular-nums focus:outline-none"
            />
          </div>
          <button type="button" className={btn} aria-label={`Increase ${label.toLowerCase()}`} disabled={value >= range.max} onClick={() => set(value + range.step * big)}>+</button>
        </div>
      </div>
      <input
        type="range"
        aria-label={label}
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="range mt-2"
      />
    </div>
  );
}

export function LeakEstimator() {
  const [type, setType] = useState<T>("clinic");
  const [enq, setEnq] = useState<number>(TYPES.clinic.enquiries);
  const [val, setVal] = useState<number>(TYPES.clinic.value);

  const r = useMemo(() => {
    const unanswered = enq * A.unanswered;
    const booked = (enq - unanswered) * A.bookRate;
    const noShow = booked * A.noShow;
    const local = enq * A.localGap * A.bookRate;
    // n is always patients (not enquiries), so n × treatment value = the rupee figure shown.
    const rows = [
      { k: "Enquiries never answered", n: unanswered * A.bookRate, note: `${Math.round(unanswered)} unanswered enquiries, about` },
      { k: "Booked but did not attend", n: noShow, note: "About" },
      { k: "Nearby demand not captured", n: local, note: "About" },
    ].map((x) => ({ ...x, v: x.n * val }));
    const total = rows.reduce((s, x) => s + x.v, 0);
    // The three amounts can overlap (an unanswered enquiry might also have been a no-show), and no
    // practice closes every leak. So the low end assumes 60% of the sum is recoverable, the high end all of it.
    return { rows, total, low: total * LOW_SHARE, high: total, max: Math.max(...rows.map((x) => x.v)) };
  }, [enq, val]);

  const pick = (t: T) => {
    setType(t);
    setEnq(TYPES[t].enquiries);
    setVal(TYPES[t].value);
  };

  return (
    <section id="estimator" aria-labelledby="est-h" className="mx-3 scroll-mt-24 overflow-hidden rounded-[28px] bg-ink-2 sm:mx-4">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10 lg:py-24">
        <div>
          <p className="text-sm font-semibold text-gold">India example, in rupees</p>
          <h2 id="est-h" className="display mt-3 text-4xl sm:text-5xl">What is your practice losing each month?</h2>
          <p className="mt-6 max-w-lg text-lg text-muted">Three inputs. No email required. An estimate, not a measurement; the free audit measures yours. Outside India? We scope your market on a call instead.</p>

          <fieldset className="mt-10">
            <legend className="text-sm text-muted">Practice type</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {(Object.keys(TYPES) as T[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={type === t}
                  onClick={() => pick(t)}
                  className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${type === t ? "border-paper bg-paper text-ink" : "border-line text-paper hover:border-muted"}`}
                >
                  {TYPES[t].label}
                </button>
              ))}
            </div>
          </fieldset>

          <NumberControl id="est-enq" label="Monthly enquiries" value={enq} onChange={setEnq} range={ENQ} />
          <NumberControl id="est-val" label="Average treatment value" value={val} onChange={setVal} range={VAL} prefix="₹" />
        </div>

        <div className="card p-6 sm:p-10" aria-live="polite">
          <p className="text-sm text-muted">Estimated recoverable revenue each month</p>
          <p className="display-condensed mt-3 text-[2.6rem] leading-[1.05] text-gold tabular-nums sm:text-6xl">
            <span className="whitespace-nowrap">{inr(r.low)}</span> to <span className="whitespace-nowrap">{inr(r.high)}</span>
          </p>
          <ul className="mt-10 space-y-6">
            {r.rows.map((x) => (
              <li key={x.k}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-paper">{x.k}</span>
                  <span className="whitespace-nowrap tabular-nums text-paper">{inr(x.v)}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-ink-3">
                  <div className="h-1.5 rounded-full bg-leak transition-[width] duration-500" style={{ width: `${(x.v / r.max) * 100}%` }} />
                </div>
                <p className="mt-1.5 text-sm text-muted">{x.note} {Math.round(x.n)} patients a month</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-xl bg-ink-2 p-4 text-sm leading-relaxed text-paper">
            <p className="font-semibold">How the range is worked out</p>
            <p className="mt-1.5 text-muted">
              The three amounts add up to <span className="whitespace-nowrap font-semibold text-paper">{inr(r.total)}</span>. That is the top of the range: every leak closed. They can overlap, because one patient may fall into two of them, and no practice closes every gap, so the bottom of the range counts {Math.round(LOW_SHARE * 100)}% of the total.
            </p>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Assumes a quarter of first contacts go unanswered, about half of answered enquiries book, a 22% no-show rate and a 20% local search gap, figures typical of Indian outpatient settings. Yours will differ.
          </p>
          <a href={`/get-started?type=${type}&enq=${enq}&val=${val}#audit-form`} className="btn-primary mt-8 px-6">
            Measure my real numbers
          </a>
          <p className="mt-3 text-sm text-muted">Your inputs come with you as an editable note. You choose whether to attach them.</p>
        </div>
      </div>
    </section>
  );
}
