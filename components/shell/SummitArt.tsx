/* Original illustration for the auth screens: a snowy peak with a red "1600" flag at the top,
   drawn in the same chunky outlined style as the rest of the UI. */

const INK = "#1d1b3a";

export function SummitArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 620 640" className={className} role="img" aria-label="A snowy mountain with a 1600 flag on the summit">
      {/* clouds */}
      <g fill="#ffffff" stroke="#e7e1d6" strokeWidth="5" strokeLinejoin="round">
        <path d="M52 168c0-20 16-34 36-34 8-18 26-28 46-24 14-16 44-14 54 6 22-2 38 14 38 34 0 4-1 8-2 12H56c-3-4-4-8-4-12z" className="summit-cloud" />
        <path d="M462 92c0-16 13-28 29-28 7-15 22-22 38-19 12-13 36-11 44 5 18-2 31 11 31 28 0 3 0 6-2 9H465c-2-4-3-7-3-10z" className="summit-cloud summit-cloud--slow" />
      </g>

      {/* mountain body */}
      <path d="M66 640 L262 214 Q310 128 358 214 L554 640 Z" fill="#cfd6de" />
      {/* shading bands */}
      <path d="M150 640 Q260 520 420 470 Q480 452 520 560 L554 640 Z" fill="#bcc6d0" />
      <path d="M100 640 Q190 560 300 600 Q380 628 470 640 Z" fill="#b2bdc8" />
      <circle cx="210" cy="520" r="22" fill="#bcc6d0" />
      <circle cx="232" cy="566" r="12" fill="#bcc6d0" />
      <circle cx="470" cy="470" r="15" fill="#c3ccd5" />

      {/* snow cap with a wavy edge */}
      <path d="M206 336 L262 214 Q310 128 358 214 L414 336 Q396 322 378 350 Q356 392 330 360 Q310 334 290 362 Q264 398 240 352 Q224 326 206 336 Z" fill="#ffffff" />

      {/* outline */}
      <path d="M66 640 L262 214 Q310 128 358 214 L554 640" fill="none" stroke={INK} strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" />

      {/* flag */}
      <g className="summit-flag">
        <ellipse cx="318" cy="168" rx="34" ry="9" fill="#e6edf4" />
        <rect x="309" y="44" width="16" height="128" rx="8" fill="#d9dde2" stroke={INK} strokeWidth="7" />
        <circle cx="317" cy="40" r="13" fill="#d9dde2" stroke={INK} strokeWidth="7" />
        <path d="M326 56 L452 96 Q470 103 456 113 L326 136 Z" fill="#e2263a" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <text x="384" y="112" textAnchor="middle" transform="rotate(4 384 104)" fill="#ffffff" fontFamily="'Baloo 2', sans-serif" fontWeight="800" fontSize="40" letterSpacing="-1">1600</text>
      </g>
    </svg>
  );
}

/** Wavy snow band along the bottom of the page. */
export function SnowBand({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M0 52 C 180 20, 360 30, 560 46 S 900 70, 1100 44 S 1340 24, 1440 40 L1440 120 L0 120 Z" fill="#eef2f7" />
    </svg>
  );
}
