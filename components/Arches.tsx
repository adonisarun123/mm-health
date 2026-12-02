import { useId } from "react";

/**
 * The two arches from the business card, rebuilt as vector so they stay sharp at any size.
 * Each arch is two concentric strokes (the lit front face and the darker inner wall) over
 * vertical gradients sampled from the print artwork. The viewBox is cropped as on the card:
 * the larger arch runs off the right edge. Decorative, so hidden from assistive tech.
 *
 * `draw` plays the one page-load moment (the arches draw up from the floor); without it the
 * artwork is static. Reduced-motion users get the finished state from the global rule.
 * Gradient ids are generated per instance, so several can share a page.
 */
const L_FACE = "M69 968V605a289 289 0 0 1 578 0V968";
const L_WALL = "M188.5 968V605a169.5 169.5 0 0 1 339 0V968";
const R_FACE = "M430.5 968V560a463.5 463.5 0 0 1 927 0";
const R_WALL = "M584 968V560a310 310 0 0 1 620 0";

export function Arches({ draw = false, className = "" }: { draw?: boolean; className?: string }) {
  const p = `arch${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const stroke = draw ? "arch-stroke" : undefined;
  const late = draw ? "arch-late" : undefined;
  const delay = (ms: number) => (draw ? { animationDelay: `${ms}ms` } : undefined);
  return (
    <svg viewBox="0 0 860 968" fill="none" aria-hidden="true" focusable="false" preserveAspectRatio="xMaxYMax meet" className={className}>
      <defs>
        <linearGradient id={`${p}-lf`} gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2="968">
          <stop offset="0" stopColor="#8f1b8e" /><stop offset=".32" stopColor="#7a1c7c" /><stop offset=".55" stopColor="#5a1a62" /><stop offset=".85" stopColor="#2a1538" /><stop offset="1" stopColor="#1c1030" />
        </linearGradient>
        <radialGradient id={`${p}-lglow`} gradientUnits="userSpaceOnUse" cx="262" cy="372" r="250">
          <stop offset="0" stopColor="#f3058f" /><stop offset=".45" stopColor="#e3058e" stopOpacity=".75" /><stop offset="1" stopColor="#e3058e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-lw`} gradientUnits="userSpaceOnUse" x1="0" y1="380" x2="0" y2="968">
          <stop offset="0" stopColor="#4b0c36" /><stop offset=".3" stopColor="#5e1244" /><stop offset=".6" stopColor="#47113a" /><stop offset="1" stopColor="#1b0e26" />
        </linearGradient>
        <linearGradient id={`${p}-rf`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="968">
          <stop offset="0" stopColor="#f25a28" /><stop offset=".16" stopColor="#f03a22" /><stop offset=".3" stopColor="#ee1c3f" /><stop offset=".42" stopColor="#ec0b64" /><stop offset=".62" stopColor="#9f1677" /><stop offset=".83" stopColor="#50237e" /><stop offset="1" stopColor="#3b2882" />
        </linearGradient>
        <radialGradient id={`${p}-rglow`} gradientUnits="userSpaceOnUse" cx="610" cy="120" r="210">
          <stop offset="0" stopColor="#f9a25c" stopOpacity=".95" /><stop offset=".5" stopColor="#f6894c" stopOpacity=".45" /><stop offset="1" stopColor="#f6894c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-rw`} gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="968">
          <stop offset="0" stopColor="#c62c20" /><stop offset=".25" stopColor="#a81a3c" /><stop offset=".4" stopColor="#8e1451" /><stop offset=".72" stopColor="#45196a" /><stop offset="1" stopColor="#2e2170" />
        </linearGradient>
        <linearGradient id={`${p}-hl-r`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="968">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" /><stop offset=".55" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-hl-l`} gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2="968">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".5" stopColor="#fff" stopOpacity=".1" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id={`${p}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16" /></filter>
        <filter id={`${p}-edge`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
        {/* The smaller arch sits behind the larger one, so only its left side is ever seen. */}
        <clipPath id={`${p}-lclip`}><rect x="0" y="0" width="600" height="968" /></clipPath>
        <mask id={`${p}-lmask`} maskUnits="userSpaceOnUse" x="0" y="0" width="860" height="968">
          <g clipPath={`url(#${p}-lclip)`}>
            <path d={L_FACE} stroke="#fff" strokeWidth="130" />
            <path d={L_WALL} stroke="#fff" strokeWidth="109" />
          </g>
        </mask>
      </defs>

      {/* Smaller arch, purple to magenta */}
      <g clipPath={`url(#${p}-lclip)`}>
        <path d={L_WALL} pathLength={1} className={stroke} stroke={`url(#${p}-lw)`} strokeWidth="110" />
        <path d={L_FACE} pathLength={1} className={stroke} stroke={`url(#${p}-lf)`} strokeWidth="130" />
        <path d={L_FACE} pathLength={1} className={stroke} stroke={`url(#${p}-lglow)`} strokeWidth="130" />
        <g className={late} style={delay(900)}>
          <path d="M136 968V605a222 222 0 0 1 444 0V968" stroke="#1a0820" strokeOpacity=".35" strokeWidth="6" filter={`url(#${p}-edge)`} />
          <path d="M6 968V605a352 352 0 0 1 704 0V968" stroke={`url(#${p}-hl-l)`} strokeWidth="2.5" />
        </g>
      </g>

      {/* Shadow the larger arch drops on the smaller one */}
      <g mask={`url(#${p}-lmask)`} className={late} style={delay(1100)}>
        <path d="M410 968V560a463.5 463.5 0 0 1 927 0" stroke="#14061c" strokeOpacity=".55" strokeWidth="195" filter={`url(#${p}-soft)`} />
      </g>

      {/* Larger arch, indigo through magenta to orange */}
      <path d={R_WALL} pathLength={1} className={stroke} style={delay(180)} stroke={`url(#${p}-rw)`} strokeWidth="113" />
      <path d={R_FACE} pathLength={1} className={stroke} style={delay(180)} stroke={`url(#${p}-rf)`} strokeWidth="195" />
      <path d={R_FACE} pathLength={1} className={stroke} style={delay(180)} stroke={`url(#${p}-rglow)`} strokeWidth="195" />
      <g className={late} style={delay(1100)}>
        <path d="M530 968V560a364 364 0 0 1 728 0" stroke="#2a0614" strokeOpacity=".35" strokeWidth="7" filter={`url(#${p}-edge)`} />
        <path d="M334.5 968V560a559.5 559.5 0 0 1 1119 0" stroke={`url(#${p}-hl-r)`} strokeWidth="3" />
      </g>
    </svg>
  );
}
