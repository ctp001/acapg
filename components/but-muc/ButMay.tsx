/** Cây bút máy vẽ bằng SVG, khung 44 x 300, đầu ngòi đúng tại (22, 300). Động cơ đặt điểm này lên nét mực. */
const V = (n: string) => `var(--bm-${n})`;
const THAN = "M22 3C30 3 34.500 9 35 18L36 150C36 160 35 168 34 176L31.500 214C31 219 30 222 29.500 224C30 236 27 262 22 300C17 262 14 236 14.500 224C14 222 13 219 12.500 214L10 176C9 168 8 160 8 150L9 18C9.500 9 14 3 22 3Z";

export function BongBut() {
  return <svg viewBox="0 0 44 300" className="bm-but-bong" aria-hidden focusable="false"><path d={THAN} fill={V("bong")} /></svg>;
}

export function ButMay() {
  return (
    <svg viewBox="0 0 44 300" className="bm-but-than" aria-hidden focusable="false">
      <defs>
        <linearGradient id="but-son" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={V("navy-4")} /><stop offset="0.14" stopColor={V("navy-3")} /><stop offset="0.3" stopColor={V("navy-0")} /><stop offset="0.42" stopColor={V("navy-2")} /><stop offset="0.78" stopColor={V("navy-3")} /><stop offset="0.92" stopColor={V("navy-1")} /><stop offset="1" stopColor={V("navy-4")} />
        </linearGradient>
        <linearGradient id="but-vang" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={V("dong-4")} /><stop offset="0.16" stopColor={V("dong-2")} /><stop offset="0.32" stopColor={V("dong-0")} /><stop offset="0.5" stopColor={V("dong-2")} /><stop offset="0.82" stopColor={V("dong-3")} /><stop offset="0.93" stopColor={V("dong-1")} /><stop offset="1" stopColor={V("dong-4")} />
        </linearGradient>
        <linearGradient id="but-thep" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={V("thep-3")} /><stop offset="0.28" stopColor={V("thep-1")} /><stop offset="0.48" stopColor={V("thep-0")} /><stop offset="0.52" stopColor={V("thep-2")} /><stop offset="0.8" stopColor={V("thep-1")} /><stop offset="1" stopColor={V("thep-4")} />
        </linearGradient>
        <linearGradient id="but-toi" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={V("navy-4")} stopOpacity="0.55" /><stop offset="0.16" stopColor={V("navy-4")} stopOpacity="0" /><stop offset="0.85" stopColor={V("navy-4")} stopOpacity="0" /><stop offset="1" stopColor={V("navy-4")} stopOpacity="0.6" /></linearGradient>
      </defs>
      {/* nắp cắm ở đuôi bút */}
      <path d="M22 5C29 5 33 10 33.500 17H10.500C11 10 15 5 22 5Z" fill="url(#but-vang)" /><path d="M14 11C16 8 19 7 22 7" fill="none" stroke={V("gom-0")} strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" />
      <path d="M9 17H35L36.500 92H7.500Z" fill="url(#but-son)" /><path d="M9 17H35L36.500 92H7.500Z" fill="url(#but-toi)" />
      <path d="M7.400 84H36.600L36.800 95H7.200Z" fill="url(#but-vang)" /><path d="M7.300 86.500H36.700M7.200 92.500H36.800" stroke={V("dong-4")} strokeWidth="0.700" />
      {/* thân */}
      <path d="M9 95H35L34.500 150C34 160 33.500 168 32.500 176H11.500C10.500 168 10 160 9.500 150Z" fill="url(#but-son)" /><path d="M9 95H35V107H9Z" fill={V("navy-4")} opacity="0.35" />
      <path d="M15.200 22L14.600 80M15 108C14.800 130 15.200 150 16.400 170" stroke={V("gom-0")} strokeOpacity="0.7" strokeWidth="1.800" strokeLinecap="round" fill="none" />
      <path d="M32 24L33.200 80M31.600 108C31.800 130 31.200 150 30.200 170" stroke={V("gom-0")} strokeOpacity="0.2" strokeWidth="0.900" strokeLinecap="round" fill="none" />
      {/* cài */}
      <path d="M19.500 13H24.500L25.200 68Q25.200 72 22 72Q18.800 72 18.800 68Z" fill={V("navy-4")} opacity="0.45" transform="translate(1.800 1.500)" />
      <path d="M19.300 12Q22 10.500 24.700 12L25.200 66H18.800Z" fill="url(#but-vang)" /><circle cx="22" cy="69" r="4.200" fill="url(#but-vang)" /><circle cx="20.700" cy="67.500" r="1.200" fill={V("gom-0")} opacity="0.9" /><path d="M20.700 14V62" stroke={V("gom-0")} strokeOpacity="0.65" strokeWidth="0.800" />
      {/* vòng và cổ bút */}
      <path d="M11.400 175H32.600L32.200 183H11.800Z" fill="url(#but-vang)" /><path d="M11.500 177.500H32.500M11.700 180.700H32.300" stroke={V("dong-4")} strokeWidth="0.600" />
      <path d="M12.400 183H31.600C30.600 194 30.400 206 31 216H13C13.600 206 13.400 194 12.400 183Z" fill="url(#but-son)" /><path d="M17 186C17.400 196 17.300 206 17.200 213" stroke={V("gom-0")} strokeOpacity="0.55" strokeWidth="1.300" strokeLinecap="round" fill="none" />
      <path d="M12.800 215H31.200L30.400 221H13.600Z" fill="url(#but-vang)" />
      {/* lưỡi gà và ngòi */}
      <path d="M15.500 221H28.500L27 262L22 292L17 262Z" fill={V("navy-4")} />
      <path d="M14.200 221H29.800C31.200 236 30 247 27.200 259C25 270 23.400 284 22 300C20.600 284 19 270 16.800 259C14 247 12.800 236 14.200 221Z" fill="url(#but-thep)" />
      <path d="M16.600 224H27.400C28.300 235 27.300 244 25.300 252L22 246L18.700 252C16.700 244 15.700 235 16.600 224Z" fill="url(#but-vang)" /><path d="M18.500 228C18 236 18.600 241 19.600 245M25.500 228C26 236 25.400 241 24.400 245" stroke={V("dong-4")} strokeWidth="0.500" fill="none" />
      <circle cx="22" cy="249.500" r="1.900" fill={V("navy-4")} /><path d="M22 250V298" stroke={V("navy-4")} strokeWidth="0.700" />
      <path d="M15.400 232C15.400 244 17.600 256 19.400 268" stroke={V("gom-0")} strokeOpacity="0.85" strokeWidth="0.900" fill="none" strokeLinecap="round" />
    </svg>
  );
}
