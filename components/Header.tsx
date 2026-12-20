"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AUDIT_LABEL, NAV, SITE } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    // Escape closes the menu from anywhere inside it and hands focus back to the toggle.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={`mx-auto max-w-[1320px] rounded-[22px] border bg-white/80 backdrop-blur-md transition-[box-shadow,border-color,background-color] duration-300 ${
          scrolled || open ? "border-line bg-white/95 shadow-[0_18px_44px_-28px_rgba(72,0,114,.45)]" : "border-white/70"
        }`}
      >
      <div className="flex h-14 items-center justify-between pl-4 pr-2.5 sm:pl-5 lg:h-16 lg:pl-7 lg:pr-3">
        <Link href="/" aria-label="Monk Mantra home" className="shrink-0 py-1.5" onClick={() => setOpen(false)}>
          {/* Intrinsic size matches the rendered size (~36px tall) so next/image serves a ~240px file, not the 1645px master. */}
          <Image src="/logo.png" alt="Monk Mantra" width={120} height={36} sizes="120px" priority className="h-8 w-auto lg:h-9" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[15px] text-muted transition-colors hover:text-gold">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/get-started"
            className="btn-primary hidden px-5 text-sm sm:inline-flex lg:min-h-10"
          >
            {AUDIT_LABEL}
          </Link>
          <button
            ref={trigger}
            type="button"
            className="grid size-11 place-items-center rounded-full border border-field bg-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-0.5 w-4 bg-paper transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-4 bg-paper transition-transform ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line px-4 pb-6 pt-4 sm:px-5 lg:hidden">
          <ul className="space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="display block py-3 text-3xl">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/get-started" onClick={() => setOpen(false)} className="btn-primary px-6 py-3">
              {AUDIT_LABEL}
            </Link>
            <a href={SITE.phoneHref} className="inline-flex min-h-11 items-center justify-center rounded-full border border-paper px-6 py-3 font-semibold text-paper">
              Call {SITE.phone}
            </a>
            <a href={SITE.whatsapp} className="inline-flex min-h-11 items-center justify-center rounded-full border border-field px-6 py-3 text-paper">
              WhatsApp us
            </a>
          </div>
        </nav>
      )}
      </div>
    </header>
  );
}
