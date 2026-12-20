import Link from "next/link";
import { AUDIT_LABEL, SITE } from "@/lib/site";

/**
 * Mid-page call to action. Same three routes everywhere: the written audit, a phone call and WhatsApp.
 * `dark` sits on the aubergine panel; `inline` is a single quiet row for use under pricing or a list.
 */
export function CtaBand({
  title = "Want to know where you are losing enquiries?",
  body = "Send your name and practice or business. You get written findings in one week, yours to keep.",
  variant = "light",
  audit = AUDIT_LABEL,
}: {
  title?: string;
  body?: string;
  variant?: "light" | "dark" | "inline";
  audit?: string;
}) {
  const auditHref = "/get-started#audit-form";

  if (variant === "inline") {
    return (
      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-ink-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <p className="text-paper"><span className="font-semibold">{title}</span> <span className="text-muted">{body}</span></p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href={auditHref} className="btn-primary px-6 py-2.5">{audit}</Link>
          <a href={SITE.whatsapp} className="inline-flex min-h-11 items-center rounded-full border border-field px-5 text-paper hover:border-paper">WhatsApp us</a>
        </div>
      </div>
    );
  }

  const dark = variant === "dark";
  return (
    <section aria-label="Get in touch" className="px-3 py-6 sm:px-4">
      <div className={`mx-auto flex max-w-[1296px] flex-col gap-6 rounded-[24px] px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-12 ${dark ? "panel-dark" : "border border-line bg-ink-2"}`}>
        <div className="max-w-2xl">
          <p className={`display text-3xl sm:text-4xl ${dark ? "text-white" : "text-paper"}`}>{title}</p>
          <p className={`mt-3 text-lg ${dark ? "text-white/75" : "text-muted"}`}>{body}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
          <Link href={auditHref} className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 font-semibold transition-colors ${dark ? "bg-white text-paper hover:bg-white/90" : "btn-primary"}`}>{audit}</Link>
          <a href={SITE.phoneHref} className={`inline-flex min-h-12 items-center justify-center rounded-full border px-6 font-semibold ${dark ? "border-white/40 text-white hover:border-white" : "border-field text-paper hover:border-paper"}`}>Call {SITE.phone}</a>
          <a href={SITE.whatsapp} className={`inline-flex min-h-12 items-center justify-center rounded-full border px-6 ${dark ? "border-white/40 text-white hover:border-white" : "border-field text-paper hover:border-paper"}`}>WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
