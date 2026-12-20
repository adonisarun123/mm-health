"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { SITE } from "@/lib/site";

type State = "idle" | "sending" | "sent" | "error";
/** One form component; the heading, fields and action change with the reason for the visit. */
export type Intent = "audit" | "contact" | "reference";

/** Kept in sync with the enum in app/api/leads/route.ts. */
const SECTORS = [
  ["ecommerce", "E-commerce or D2C"],
  ["saas", "SaaS or technology"],
  ["healthcare", "Healthcare"],
  ["hospitality", "Hospitality or travel"],
  ["real-estate", "Real estate"],
  ["education", "Education"],
  ["financial", "Financial services"],
  ["professional-services", "Professional services"],
  ["manufacturing", "Manufacturing or B2B"],
  ["nonprofit", "Nonprofit"],
  ["other", "Something else"],
] as const;

/** Pre-select the sector from the page the form sits on; everywhere else, ask. */
function sectorFor(source: string) {
  if (/^\/(healthcare-marketing|custom-tools|platform|revenue-leak-estimator)/.test(source) || source === "home") return "healthcare";
  const m = source.match(/^\/industries\/([\w-]+)/);
  return m && SECTORS.some(([v]) => v === m[1]) ? m[1] : "";
}

const COPY: Record<Intent, { button: string; sending: string; done: string; doneBody: string; note: string }> = {
  audit: {
    button: "Get my free audit",
    sending: "Sending…",
    done: "Request received.",
    doneBody: "A strategist will review your business and reply within one working day to confirm what the audit will cover. Your written findings follow within a week.",
    note: "Written findings in one week. Yours to keep.",
  },
  contact: {
    button: "Send enquiry",
    sending: "Sending…",
    done: "Enquiry sent.",
    doneBody: "We reply within one working day, by email or phone, whichever you gave us.",
    note: "We reply within one working day.",
  },
  reference: {
    button: "Request a reference",
    sending: "Sending…",
    done: "Reference request received.",
    doneBody: "We reply within one working day to arrange a call with a client in a comparable situation.",
    note: "Reply in one working day.",
  },
};

const PATIENT_WARNING = "Please leave out patient names and medical details.";
const PHONE = /^\+?[\d\s().-]{7,20}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"name" | "phone" | "email" | "contact" | "practice" | "message", string>>;

function validate(intent: Intent, d: Record<string, string>): Errors {
  const e: Errors = {};
  if ((d.name || "").trim().length < 2) e.name = "Add your name.";
  const phone = (d.phone || "").trim();
  const email = (d.email || "").trim();
  if (phone && !PHONE.test(phone)) e.phone = "Use digits, with a + and country code for numbers outside India.";
  if (email && !EMAIL.test(email)) e.email = "Check the email address, for example name@clinic.com.";
  if (intent === "audit") {
    if (!phone) e.phone = "Add a phone or WhatsApp number so we can send the audit.";
    if ((d.practice || "").trim().length < 2) e.practice = "Add your practice or business name, or its website.";
  }
  if (intent === "contact" && !phone && !email) e.email = "Add an email address or a phone number.";
  if (intent === "contact" && (d.message || "").trim().length < 2) e.message = "Tell us briefly what you would like to discuss.";
  if (intent === "reference") {
    const c = (d.contact || "").trim();
    if (!c) e.contact = "Add a work email or a phone number.";
    else if (c.includes("@") ? !EMAIL.test(c) : !PHONE.test(c)) e.contact = "Enter a valid email address or phone number.";
  }
  return e;
}

export function LeadForm({
  source = "website",
  example = "e.g. Sunrise Interiors, or yourbrand.in",
  intent = "audit",
  summary,
}: {
  source?: string;
  example?: string;
  intent?: Intent;
  /** Editable context carried from another page, e.g. the estimator's inputs. Attached only if the visitor opts in. */
  summary?: string;
}) {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const c = COPY[intent];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return; // no repeated submissions
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found = validate(intent, data);
    setErrors(found);
    if (Object.keys(found).length) {
      setState("idle");
      // Send focus to the first field that needs attention; entries stay as typed.
      const first = Object.keys(found)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    // Reference requests take one contact field; split it into email or phone for the inbox.
    if (intent === "reference") {
      const v = (data.contact || "").trim();
      if (v.includes("@")) data.email = v; else data.phone = v;
      delete data.contact;
    }
    if (data.attachSummary === "on" && data.summary) data.message = [data.message, `Estimator inputs: ${data.summary}`].filter(Boolean).join("\n\n");
    delete data.attachSummary;
    delete data.summary;

    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, intent, source }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || `We couldn't send that. Try again, or email ${SITE.email}.`);
      setState("sent");
      // The thank-you page records the GA4 conversion, once per reference.
      const q = new URLSearchParams({ ref: String(json.ref || ""), type: intent, from: source });
      router.push(`/thank-you?${q}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : `We couldn't send that. Try again, or email ${SITE.email}.`);
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-2xl border border-gold/50 bg-gold/10 p-8" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <p className="display text-2xl">{c.done}</p>
        <p className="mt-3 text-muted">{c.doneBody}</p>
      </div>
    );
  }

  const field = (bad?: string) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-base text-paper placeholder:text-muted focus:border-gold focus:outline-none ${bad ? "border-leak" : "border-field"}`;
  const Err = ({ k }: { k: keyof Errors }) => (errors[k] ? <span id={`${k}-err`} className="mt-1.5 block text-sm text-leak">{errors[k]}</span> : null);
  const aria = (k: keyof Errors) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `${k}-err` } : {});
  const label = "mb-1.5 block text-sm font-medium text-paper";

  const message = (labelText: string, required = false) => (
    <label className="block sm:col-span-2">
      <span className={label}>{labelText}{!required && <span className="font-normal text-muted"> (optional)</span>}</span>
      <textarea name="message" rows={3} className={field(errors.message)} aria-describedby={errors.message ? "message-err message-note" : "message-note"} aria-invalid={errors.message ? true : undefined} />
      <Err k="message" />
      <span id="message-note" className="mt-1.5 block text-sm text-muted">{PATIENT_WARNING}</span>
    </label>
  );

  return (
    <form ref={formRef} onSubmit={submit} data-lead-form data-intent={intent} className="grid gap-4 sm:grid-cols-2" noValidate>
      <label className="block">
        <span className={label}>Your name</span>
        <input name="name" autoComplete="name" className={field(errors.name)} {...aria("name")} />
        <Err k="name" />
      </label>

      {intent === "reference" ? (
        <label className="block">
          <span className={label}>Work email or phone</span>
          <input name="contact" autoComplete="email" className={field(errors.contact)} {...aria("contact")} />
          <Err k="contact" />
        </label>
      ) : intent === "contact" ? (
        <label className="block">
          <span className={label}>Email</span>
          <input name="email" type="email" autoComplete="email" className={field(errors.email)} {...aria("email")} />
          <Err k="email" />
        </label>
      ) : (
        <label className="block">
          <span className={label}>Phone or WhatsApp</span>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={field(errors.phone)} {...aria("phone")} />
          <Err k="phone" />
        </label>
      )}

      {intent === "audit" && (
        <label className="block sm:col-span-2">
          <span className={label}>Practice or business name, or website</span>
          <input name="practice" className={field(errors.practice)} placeholder={example} {...aria("practice")} />
          <Err k="practice" />
        </label>
      )}

      {intent === "contact" && (
        <>
          <label className="block">
            <span className={label}>Phone <span className="font-normal text-muted">(any country, with code)</span></span>
            <input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={field(errors.phone)} {...aria("phone")} />
            <Err k="phone" />
          </label>
          <label className="block">
            <span className={label}>Business or website <span className="font-normal text-muted">(optional)</span></span>
            <input name="practice" className={field()} />
          </label>
          {message("What would you like to discuss?", true)}
        </>
      )}

      {intent === "reference" && (
        <>
          <input type="hidden" name="practice" value="Client reference request" />
          {message("What kind of project are you considering?", false)}
        </>
      )}

      {intent === "audit" && summary && (
        <div className="rounded-xl border border-field bg-ink-2 p-4 sm:col-span-2">
          <label className="block">
            <span className={label}>Your estimator inputs <span className="font-normal text-muted">(edit if you like)</span></span>
            <textarea name="summary" rows={2} defaultValue={summary} className={field()} />
          </label>
          <label className="mt-3 flex min-h-11 items-center gap-3 text-sm text-paper">
            <input type="checkbox" name="attachSummary" className="size-5 accent-[var(--color-gold)]" />
            Attach these to my request
          </label>
        </div>
      )}

      {intent === "audit" && (
        <details className="group sm:col-span-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm text-paper [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="grid size-6 place-items-center rounded-full border border-field transition-transform group-open:rotate-45">+</span>
            Add email, sector or a note (optional)
          </summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={label}>Email</span>
              <input name="email" type="email" autoComplete="email" className={field(errors.email)} {...aria("email")} />
              <Err k="email" />
            </label>
            <label className="block">
              <span className={label}>Your sector</span>
              <select name="practiceType" className={field()} defaultValue={sectorFor(source)}>
                <option value="" disabled>Choose one</option>
                {SECTORS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
            {message("What would you like fixed first?")}
          </div>
        </details>
      )}

      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-2">
        <button type="submit" disabled={state === "sending"} aria-disabled={state === "sending"} className="btn-primary px-7 py-3">
          {state === "sending" ? c.sending : c.button}
        </button>
        <p className="text-sm text-muted">{c.note}</p>
      </div>
      <p className="text-sm text-muted sm:col-span-2">We use your details only to reply. See our <a href="/privacy-policy" className="inline-block py-2 underline underline-offset-2 hover:text-paper">privacy policy</a>.</p>
      {state === "error" && (
        <p className="text-sm text-leak sm:col-span-2" role="alert">
          {error} Your entries are still here. Or email <a href={`mailto:${SITE.email}`} className="underline underline-offset-2">{SITE.email}</a>.
        </p>
      )}
    </form>
  );
}
