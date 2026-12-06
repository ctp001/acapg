/* Original illustration for the auth screens, with a Vietnamese setting: Fansipan with a
   snowy cap and rice terraces on its slopes, Ha Long–style limestone karsts behind,
   a conical hat (nón lá) resting near the top and a red "1600" pennant with a gold star. */

const INK = "#1d1b3a";
const STAR = "0,-9 2.2,-3.1 8.6,-2.8 3.6,1.2 5.3,7.3 0,3.8 -5.3,7.3 -3.6,1.2 -8.6,-2.8 -2.2,-3.1";
const MOUNTAIN = "M66 640 L262 214 Q310 128 358 214 L554 640 Z";

export function SummitArt({ className }: { className?: string }) {
  const terraces = [482, 512, 542, 572, 602, 632];
  return (
    <svg viewBox="0 0 620 640" className={className} role="img" aria-label="Fansipan with rice terraces, limestone karsts behind, a conical hat and a 1600 flag on the summit">
      <defs>
        <clipPath id="summit-clip"><path d={MOUNTAIN} /></clipPath>
      </defs>

      {/* limestone karsts in the distance */}
      <g fill="#ece6ee" stroke="#ddd4e0" strokeWidth="4" strokeLinejoin="round">
        <path d="M4 640 C0 520 18 430 44 410 C68 392 86 430 92 470 C98 430 116 400 136 414 C156 428 158 520 160 640 Z" />
        <path d="M470 640 C468 560 476 470 500 452 C522 436 540 470 544 506 C552 476 572 462 588 476 C606 492 612 560 616 640 Z" />
      </g>

      {/* clouds */}
      <g fill="#ffffff" stroke="#e7e1d6" strokeWidth="5" strokeLinejoin="round">
        <path d="M52 168c0-20 16-34 36-34 8-18 26-28 46-24 14-16 44-14 54 6 22-2 38 14 38 34 0 4-1 8-2 12H56c-3-4-4-8-4-12z" className="summit-cloud" />
        <path d="M462 92c0-16 13-28 29-28 7-15 22-22 38-19 12-13 36-11 44 5 18-2 31 11 31 28 0 3 0 6-2 9H465c-2-4-3-7-3-10z" className="summit-cloud summit-cloud--slow" />
      </g>

      {/* mountain body */}
      <path d={MOUNTAIN} fill="#cfd6de" />
      <g clipPath="url(#summit-clip)">
        {/* rice terraces: stacked curved paddies following the contour */}
        {terraces.map((y, i) => (
          <g key={y}>
            <path d={`M40 ${y + 30} Q310 ${y - 46} 580 ${y + 30} L580 ${y + 64} Q310 ${y - 12} 40 ${y + 64} Z`} fill={i % 2 ? "#cfe0a6" : "#dcead0"} />
            <path d={`M40 ${y + 30} Q310 ${y - 46} 580 ${y + 30}`} fill="none" stroke="#9fb86f" strokeWidth="3" />
          </g>
        ))}
      </g>

      {/* snow cap with a wavy edge */}
      <path d="M206 336 L262 214 Q310 128 358 214 L414 336 Q396 322 378 350 Q356 392 330 360 Q310 334 290 362 Q264 398 240 352 Q224 326 206 336 Z" fill="#ffffff" />

      {/* outline */}
      <path d="M66 640 L262 214 Q310 128 358 214 L554 640" fill="none" stroke={INK} strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" />

      {/* conical hat resting on the slope */}
      <g transform="translate(284 246) rotate(-14) scale(1.15)">
        <path d="M-30 6 L0 -34 L30 6 Q0 16 -30 6 Z" fill="#f3d58f" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M-15 -14 Q0 -10 15 -14 M-22 -4 Q0 2 22 -4" fill="none" stroke="#c99a3c" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* flag */}
      <g className="summit-flag">
        <ellipse cx="318" cy="168" rx="34" ry="9" fill="#e6edf4" />
        <rect x="309" y="44" width="16" height="128" rx="8" fill="#d9dde2" stroke={INK} strokeWidth="7" />
        <circle cx="317" cy="40" r="13" fill="#d9dde2" stroke={INK} strokeWidth="7" />
        <path d="M326 56 L462 98 Q480 105 466 115 L326 136 Z" fill="#e2263a" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <polygon points={STAR} transform="translate(352 96) rotate(4) scale(1.25)" fill="#ffd23f" />
        <text x="410" y="113" textAnchor="middle" transform="rotate(4 410 104)" fill="#ffffff" fontFamily="'Baloo 2', sans-serif" fontWeight="800" fontSize="36" letterSpacing="-1">1600</text>
      </g>

      {/* signpost at the foot */}
      <g transform="translate(574 572) scale(0.85)">
        <rect x="-5" y="0" width="10" height="74" rx="4" fill="#b98a5a" stroke={INK} strokeWidth="5" />
        <path d="M-50 -2 H40 L52 12 L40 26 H-50 Z" fill="#d9a873" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <text x="-4" y="19" textAnchor="middle" fill={INK} fontFamily="'Baloo 2', sans-serif" fontWeight="800" fontSize="17">Fansipan</text>
      </g>
    </svg>
  );
}

/** Wavy paddy-green band along the bottom of the page. */
export function SnowBand({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M0 52 C 180 20, 360 30, 560 46 S 900 70, 1100 44 S 1340 24, 1440 40 L1440 120 L0 120 Z" fill="#e9f1df" />
    </svg>
  );
}
