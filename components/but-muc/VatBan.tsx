import type { ComponentType, ReactNode } from "react";
import { DAT_LIEN } from "./dat-lien";

// Vật phẩm trên bàn của trang chủ, vẽ chính diện: mọi vật có chân nằm đúng y = 206 trong khung 220 x 220
// nên đứng vững trên mặt bàn. Ánh sáng từ trên bên trái, bóng chân vật đổ nhẹ sang phải.
// Màu lấy từ token --bm-* trong but-muc.css. Đường dẫn và tên môn vẫn lấy từ studyRoomRegistry.ts.

const V = (n: string) => `var(--bm-${n})`;
type Moc = [number, string, number?][];
const Doc = ({ id, m, ngang }: { id: string; m: Moc; ngang?: boolean }) => (
  <linearGradient id={id} x1="0" y1="0" x2={ngang ? "1" : "0"} y2={ngang ? "0" : "1"}>
    {m.map(([o, c, a]) => <stop key={o} offset={o} stopColor={V(c)} stopOpacity={a} />)}
  </linearGradient>
);

/** Các dải màu dùng chung, đặt một lần trong trang. */
export function DinhNghia() {
  return (
    <svg width="0" height="0" aria-hidden focusable="false" className="bm-defs">
      <defs>
        <radialGradient id="bm-bong"><stop offset="0" stopColor={V("bong")} stopOpacity="0.5" /><stop offset="0.6" stopColor={V("bong")} stopOpacity="0.18" /><stop offset="1" stopColor={V("bong")} stopOpacity="0" /></radialGradient>
        <Doc id="bm-navy" ngang m={[[0, "navy-3"], [0.08, "navy-2"], [0.3, "navy-1"], [1, "navy-2"]]} />
        <Doc id="bm-giay" m={[[0, "to-1"], [1, "to-2"]]} />
        <Doc id="bm-manila" m={[[0, "manila-1"], [1, "manila-2"]]} />
        <Doc id="bm-dong" ngang m={[[0, "dong-3"], [0.25, "dong-1"], [0.55, "dong-2"], [1, "dong-3"]]} />
        <Doc id="bm-dong-doc" m={[[0, "dong-1"], [0.5, "dong-2"], [1, "dong-3"]]} />
        <Doc id="bm-go" m={[[0, "go-1"], [1, "go-2"]]} />
        <Doc id="bm-go-dam" m={[[0, "go-2"], [1, "go-3"]]} />
        <Doc id="bm-hat" m={[[0, "hat-1"], [0.35, "hat-2"], [1, "hat-3"]]} />
        <Doc id="bm-gom" ngang m={[[0, "gom-2"], [0.28, "gom-1"], [0.62, "gom-1"], [1, "gom-3"]]} />
        <Doc id="bm-cuon" m={[[0, "to-2"], [0.3, "to-1"], [1, "to-3"]]} />
        <radialGradient id="bm-cau" cx="0.36" cy="0.32" r="0.72"><stop offset="0" stopColor={V("cau-1")} /><stop offset="0.6" stopColor={V("cau-2")} /><stop offset="1" stopColor={V("cau-3")} /></radialGradient>
        <radialGradient id="bm-khoi" cx="0.36" cy="0.32" r="0.72"><stop offset="0.45" stopColor={V("cau-3")} stopOpacity="0" /><stop offset="1" stopColor={V("cau-4")} stopOpacity="0.6" /></radialGradient>
        <radialGradient id="bm-kinh" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor={V("to-1")} stopOpacity="0.85" /><stop offset="1" stopColor={V("gom-3")} stopOpacity="0.35" /></radialGradient>
        <Doc id="bm-thuy" ngang m={[[0, "thuy-2"], [0.12, "thuy-1"], [0.5, "thuy-3"], [0.9, "thuy-1"], [1, "thuy-2"]]} />
      </defs>
    </svg>
  );
}

const Khung = ({ children, bx = 110, rx = 88 }: { children: ReactNode; bx?: number; rx?: number }) => (
  <svg viewBox="0 0 220 220" aria-hidden focusable="false">
    <ellipse cx={bx + 8} cy="207" rx={rx} ry="8" fill="url(#bm-bong)" />
    {children}
  </svg>
);

/** SAT: sách bìa vải navy đứng, tờ đề kẹp phía sau, bút chì nằm trước. */
function Sat() {
  return (
    <Khung rx={84}>
      <path d="M66 34L170 22L178 200L74 204Z" fill="url(#bm-giay)" stroke={V("to-3")} strokeWidth="0.8" />
      <path d="M150 40l14-1.600M150.500 50l14-1.600M151 60l14-1.600M152 82l14-1.500M152.500 92l14-1.500" stroke={V("to-3")} strokeWidth="2" strokeLinecap="round" />
      <path d="M150 44L160 47V206H150Z" fill="url(#bm-giay)" />
      <path d="M152.500 46V206M155 47V206M157.500 47.500V206" stroke={V("to-3")} strokeWidth="0.7" />
      <rect x="42" y="40" width="110" height="166" rx="3" fill="url(#bm-navy)" />
      <path d="M54.500 40V206" stroke={V("navy-3")} strokeWidth="1.600" />
      <path d="M57 40V206" stroke={V("navy-1")} strokeWidth="1" />
      <rect x="64" y="51" width="78" height="144" rx="2" fill="none" stroke={V("dong-2")} strokeWidth="1.400" />
      <rect x="68" y="55" width="70" height="136" rx="1" fill="none" stroke={V("dong-2")} strokeWidth="0.700" />
      <text x="103" y="113" textAnchor="middle" className="bm-chu-bia" fill={V("dong-1")}>SAT</text>
      <path d="M84 126H122M103 122l4 4-4 4-4-4Z" stroke={V("dong-2")} strokeWidth="1" fill={V("dong-1")} />
      <path d="M126 191V213l5-5 5 5V191Z" fill={V("son")} />
      <path d="M44 42H150" stroke={V("to-1")} strokeOpacity="0.25" strokeWidth="1.200" />
      <g transform="rotate(-3 60 202)">
        <path d="M20 199H92V207H20Z" fill={V("dong-1")} /><path d="M20 201.700H92M20 204.400H92" stroke={V("dong-2")} strokeWidth="0.800" />
        <path d="M92 199L106 203L92 207Z" fill={V("to-2")} /><path d="M101.500 201.700L106 203L101.500 204.300Z" fill={V("than")} />
        <path d="M14 199H20V207H14Z" fill={V("son")} /><path d="M19 199H23V207H19Z" fill={V("gom-3")} />
      </g>
    </Khung>
  );
}

/** APUSH: bìa hồ sơ manila đứng, giấy bên trong, dây đỏ quấn cúc, cuộn bản đồ dựa bên trái. */
function Apush() {
  return (
    <Khung rx={92}>
      <path d="M58 58H186V200H58Z" fill={V("manila-2")} />
      <path d="M64 50L176 45L180 190H64Z" fill="url(#bm-giay)" stroke={V("to-3")} strokeWidth="0.700" />
      <path d="M66 58L184 54V190H66Z" fill={V("to-1")} stroke={V("to-3")} strokeWidth="0.700" />
      <path d="M54 76H98L106 66H150Q154 66 154 70V76H190Q194 76 194 80V202Q194 206 190 206H54Q50 206 50 202V80Q50 76 54 76Z" fill="url(#bm-manila)" />
      <path d="M52 78H98.500L106.500 68H150" fill="none" stroke={V("to-1")} strokeOpacity="0.6" strokeWidth="1.200" />
      <rect x="92" y="94" width="84" height="40" rx="1.500" fill={V("to-1")} stroke={V("manila-3")} strokeWidth="0.800" />
      <text x="134" y="114" textAnchor="middle" className="bm-chu-the" fill={V("navy-2")}>U.S. History</text>
      <path d="M102 123H166" stroke={V("son")} strokeWidth="1" />
      <path d="M50 158C90 150 150 166 194 156" fill="none" stroke={V("son")} strokeWidth="2.200" />
      <path d="M124 159C118 172 122 184 128 190M124 159C132 170 136 180 134 188" fill="none" stroke={V("son")} strokeWidth="1.600" strokeLinecap="round" />
      <circle cx="124" cy="158" r="6.500" fill={V("son")} /><circle cx="124" cy="158" r="2.200" fill={V("son-2")} />
      <g transform="translate(24 206) rotate(12)">
        <rect x="-3" y="-170" width="25" height="166" rx="3" fill={V("to-2")} />
        <path d="M-3 -168H5V-6H-3Z" fill={V("to-3")} opacity="0.7" /><path d="M9 -168H14V-6H9Z" fill={V("to-1")} opacity="0.9" />
        <path d="M0 -146C6 -140 4 -128 12 -124C18 -120 14 -108 20 -104M2 -70C10 -66 6 -54 14 -50C19 -47 17 -38 21 -34M4 -30C9 -28 12 -24 18 -25" fill="none" stroke={V("dong-3")} strokeWidth="1" opacity="0.8" />
        <rect x="-4" y="-96" width="27" height="7" fill={V("son")} /><rect x="-4" y="-94" width="27" height="1.200" fill={V("son-2")} />
        <ellipse cx="9.500" cy="-170" rx="12.500" ry="4" fill={V("to-1")} stroke={V("to-3")} strokeWidth="0.800" />
        <path d="M3 -170a6.500 2 0 1 0 13 0a4 1.200 0 1 0 -8 0" fill="none" stroke={V("dong-3")} strokeWidth="0.900" />
      </g>
    </Khung>
  );
}

/** AP Calculus: bàn tính gảy đứng, khung gỗ, xà ngang, hai hạt trên và năm hạt dưới; hai hạt trượt khi rê chuột. */
function BanTinh() {
  const coc = Array.from({ length: 9 }, (_, i) => 32 + i * 19.5);
  const len: Record<number, number> = { 1: 2, 3: 1, 4: 3, 6: 2, 7: 1 };
  return (
    <Khung rx={104}>
      <rect x="16" y="70" width="188" height="128" fill={V("go-3")} opacity="0.14" />
      {coc.map((x, i) => {
        const n = len[i] ?? 0;
        return (
          <g key={x}>
            <path d={`M${x} 70V196`} stroke="url(#bm-dong)" strokeWidth="2.400" /><path d={`M${x} 70V196`} stroke={V("dong-2")} strokeWidth="1.800" />
            {[0, 1].map((j) => <ellipse key={`t${j}`} cx={x} cy={i % 3 === 0 && j === 1 ? 99 : 81 + j * 11} rx="9" ry="5.200" fill="url(#bm-hat)" className={i === 5 && j === 1 ? "bm-truot-xuong" : undefined} />)}
            {[0, 1, 2, 3, 4].map((j) => <ellipse key={`d${j}`} cx={x} cy={j < n ? 120 + j * 11 : 185 - (4 - j) * 11} rx="9" ry="5.200" fill="url(#bm-hat)" className={(i === 2 || i === 5) && j === 0 ? "bm-truot-len" : undefined} />)}
          </g>
        );
      })}
      <rect x="14" y="104.500" width="192" height="8" fill="url(#bm-go)" /><path d="M14 105.500H206" stroke={V("go-sang")} strokeWidth="1" />
      {coc.map((x, i) => i % 3 === 1 && <circle key={x} cx={x} cy="108.500" r="1.500" fill={V("to-1")} />)}
      <path d="M6 62H214V76H6Z" fill="url(#bm-go)" /><path d="M6 63H214" stroke={V("go-sang")} strokeWidth="1.400" />
      <path d="M4 192H216V206H4Z" fill="url(#bm-go)" /><path d="M4 193H216" stroke={V("go-sang")} strokeWidth="1.400" />
      <path d="M6 62H20V206H6Z" fill="url(#bm-go)" /><path d="M200 62H214V206H200Z" fill="url(#bm-go-dam)" />
      <path d="M7 63V205M201 63V205" stroke={V("go-sang")} strokeWidth="1.200" />
      {[[6, 62], [200, 62], [6, 192], [200, 192]].map(([x, y]) => <g key={`${x}${y}`}><path d={`M${x} ${y}h14v14h-14Z`} fill="url(#bm-dong-doc)" /><circle cx={x + 7} cy={y + 7} r="1.600" fill={V("dong-3")} /></g>)}
    </Khung>
  );
}

const La = ({ x, y, r, s = 1, m }: { x: number; y: number; r: number; s?: number; m: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C6 -9 18 -10 27 0C18 9 6 8 0 0Z" fill={V(m)} /><path d="M1 0H24" stroke={V("la-3")} strokeWidth="0.700" /></g>
);
/** AP Biology: bình gốm men rạn cắm cành lá ép, kính lúp đồng dựng cạnh. */
function Bio() {
  return (
    <Khung bx={106} rx={82}>
      <g fill="none" stroke={V("la-3")} strokeWidth="2" strokeLinecap="round"><path d="M84 92C80 64 64 38 42 18" /><path d="M86 92C88 60 98 30 118 6" /><path d="M88 92C100 70 124 56 150 50" /></g>
      <La x={76} y={64} r={200} m="la-1" /><La x={66} y={44} r={188} s={0.9} m="la-2" /><La x={72} y={54} r={-70} s={0.9} m="la-2" /><La x={57} y={33} r={-58} s={0.85} m="la-1" /><La x={42} y={18} r={226} s={0.85} m="la-1" />
      <La x={89} y={66} r={-28} m="la-2" /><La x={91} y={54} r={212} s={0.95} m="la-1" /><La x={98} y={36} r={-18} s={0.95} m="la-1" /><La x={103} y={27} r={220} s={0.85} m="la-2" /><La x={117} y={8} r={-50} s={0.8} m="la-2" />
      <La x={104} y={72} r={34} s={0.95} m="la-1" /><La x={114} y={64} r={-62} s={0.95} m="la-2" /><La x={130} y={56} r={36} s={0.85} m="la-2" /><La x={149} y={50} r={-14} s={0.85} m="la-1" />
      <path d="M72 88C74 100 70 106 62 114C42 134 42 170 58 192C63 199 64 202 64 206H108C108 202 109 199 114 192C130 170 130 134 110 114C102 106 98 100 100 88Z" fill="url(#bm-gom)" />
      <path d="M52 134C70 141 102 141 120 134M50 141C70 148.500 102 148.500 122 141" fill="none" stroke={V("lam")} strokeWidth="1.300" />
      <path d="M56 163c5-7 10-7 15 0s10 7 15 0 10-7 15 0 10 7 15 0" fill="none" stroke={V("lam")} strokeWidth="1.300" />
      <path d="M60 122l8 6-3 9M92 116l6 9 11 1M106 152l-7 8M58 178l10-4 8 8M96 184l9-7M78 152l5 7-6 7M88 126l-6 5" fill="none" stroke={V("gom-3")} strokeWidth="0.700" />
      <ellipse cx="86" cy="88" rx="14.500" ry="3.600" fill={V("gom-1")} stroke={V("gom-3")} strokeWidth="0.700" /><ellipse cx="86" cy="88.400" rx="11.500" ry="2.300" fill={V("la-3")} opacity="0.7" />
      <path d="M61 128C54 143 55 163 62 178" fill="none" stroke={V("gom-0")} strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <g transform="rotate(24 160 158)">
        <rect x="156" y="172" width="9" height="44" rx="4" fill="url(#bm-go)" /><rect x="155.500" y="166" width="10" height="9" fill="url(#bm-dong)" />
        <circle cx="160.500" cy="140" r="25" fill="url(#bm-kinh)" /><circle cx="160.500" cy="140" r="25" fill="none" stroke={V("dong-3")} strokeWidth="5.500" /><circle cx="160.500" cy="140" r="25" fill="none" stroke={V("dong-2")} strokeWidth="4" /><circle cx="160.500" cy="140" r="26" fill="none" stroke={V("dong-1")} strokeWidth="1" />
        <path d="M144 132C147 124 154 120 161 120" fill="none" stroke={V("gom-0")} strokeWidth="2.600" strokeLinecap="round" />
      </g>
    </Khung>
  );
}

/** AP Lang: hộp bút sơn son mở nắp, bút máy ngòi vàng cài trong nắp, kê trên tập giấy dó; nghiên mực bên cạnh. */
function Lang() {
  return (
    <Khung rx={98}>
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${22 + (i % 2) * 3} ${200 - i * 5}Q60 ${198.500 - i * 5} 110 ${200 - i * 5}T${196 - (i % 3) * 3} ${200 - i * 5}V${206 - i * 5}H${22 + (i % 2) * 3}Z`} fill={i % 2 ? V("to-2") : V("to-1")} stroke={V("to-3")} strokeWidth="0.700" />)}
      <path d="M34 86Q34 82 38 82H162Q166 82 166 86V148H34Z" fill="url(#bm-go-dam)" />
      <path d="M41 89H159V148H41Z" fill={V("son")} /><path d="M41 89H159V95H41Z" fill={V("son-2")} opacity="0.55" />
      <path d="M34.500 85Q35 82.500 38 82.500H162" fill="none" stroke={V("go-sang")} strokeWidth="1.200" />
      <g transform="rotate(-7 100 118)">
        <rect x="52" y="113" width="66" height="11" rx="5.500" fill={V("navy-2")} /><rect x="54" y="114.600" width="62" height="2.200" rx="1.100" fill={V("to-1")} opacity="0.5" />
        <rect x="76" y="112.500" width="3" height="12" fill={V("dong-1")} /><rect x="117" y="113.500" width="3.500" height="10" fill={V("dong-1")} />
        <path d="M120 114.500H131V122.500H120Z" fill={V("than")} /><path d="M131 113.500C139 114 145 116.500 150 118.500C145 120.500 139 123 131 123.500Z" fill="url(#bm-dong-doc)" /><path d="M137 118.500H149" stroke={V("dong-3")} strokeWidth="0.700" />
      </g>
      <path d="M66 104c0 14 0 20 0 24M108 98c0 14 0 20 0 24" stroke={V("dong-2")} strokeWidth="2.200" />
      <path d="M30 148H170V170Q170 172 168 172H32Q30 172 30 170Z" fill="url(#bm-go)" /><path d="M30 149H170" stroke={V("go-sang")} strokeWidth="1.400" /><path d="M37 155H163V166H37Z" fill="none" stroke={V("dong-2")} strokeWidth="0.900" />
      <rect x="92" y="146" width="16" height="12" rx="1.500" fill="url(#bm-dong-doc)" /><circle cx="100" cy="152" r="1.700" fill={V("dong-3")} />
      <path d="M164 192L169 184H208L213 192V203Q213 206 210 206H167Q164 206 164 203Z" fill={V("nghien")} /><ellipse cx="188.500" cy="188" rx="17" ry="3.200" fill={V("than")} /><path d="M176 187C181 185.800 188 185.500 194 186" stroke={V("gom-3")} strokeWidth="1" strokeLinecap="round" fill="none" /><path d="M165 193H212" stroke={V("gom-3")} strokeOpacity="0.35" />
    </Khung>
  );
}

/** AP World: quả địa cầu giấy cổ, lục địa thật nhìn từ Ấn Độ Dương, kinh tuyến và chân đế đồng. */
function World() {
  return (
    <Khung rx={62}>
      <path d="M72 200Q74 192 90 190H130Q146 192 148 200V206H72Z" fill="url(#bm-dong)" /><path d="M72 200.500H148" stroke={V("dong-1")} strokeWidth="1.200" />
      <path d="M104 190C104 180 98 176 98 168H122C122 176 116 180 116 190Z" fill="url(#bm-dong)" /><ellipse cx="110" cy="168" rx="16" ry="3.600" fill="url(#bm-dong)" /><path d="M106.500 168V152H113.500V168Z" fill="url(#bm-dong)" />
      <g transform="translate(110 88)">
        <path d="M-26.700 -62.800A68.200 68.200 0 1 1 -4 68" fill="none" stroke={V("dong-3")} strokeWidth="6.500" /><path d="M-26.700 -62.800A68.200 68.200 0 1 1 -4 68" fill="none" stroke={V("dong-2")} strokeWidth="5" /><path d="M-27.300 -64A69.600 69.600 0 1 1 -4 69.500" fill="none" stroke={V("dong-1")} strokeWidth="1" />
        <circle r="56" fill="url(#bm-cau)" />
        <g transform="rotate(23)">
          <g fill="none" stroke={V("cau-4")} strokeOpacity="0.28" strokeWidth="0.700"><ellipse rx="56" ry="17.300" /><ellipse rx="28" ry="56" /><path d="M0 -56V56M-48.500 -28Q0 -10 48.500 -28M-48.500 28Q0 44 48.500 28" /></g>
          <path d={DAT_LIEN} fill={V("dat")} stroke={V("dat-2")} strokeWidth="0.700" strokeLinejoin="round" />
        </g>
        <circle r="56" fill="url(#bm-khoi)" />
        <path d="M-42 -20C-37 -34 -27 -43 -13 -47" fill="none" stroke={V("to-1")} strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" />
        <circle cx="-24.500" cy="-57.800" r="4" fill={V("dong-1")} stroke={V("dong-3")} strokeWidth="0.800" /><circle cx="24.500" cy="57.800" r="4" fill={V("dong-1")} stroke={V("dong-3")} strokeWidth="0.800" />
      </g>
    </Khung>
  );
}

/** Lọ mực thuỷ tinh. Miệng lọ: tâm (110,122), bán trục 27 x 7 trong khung 220 x 220; bút nhúng vào đúng elip này. */
export const MIENG_LO = { x: 110, y: 122, rx: 27, ry: 7 };
export function LoMuc() {
  return (
    <Khung rx={60}>
      <path d="M62 150Q62 142 70 141L84 138V124H136V138L150 141Q158 142 158 150V198Q158 206 150 206H70Q62 206 62 198Z" fill="url(#bm-thuy)" opacity="0.75" />
      <path d="M68 156H152V196Q152 201 147 201H73Q68 201 68 196Z" className="bm-muc-lo" />
      <path d="M68 156Q110 160 152 156V162Q110 166 68 162Z" className="bm-muc-lo" opacity="0.7" />
      <path d="M70 146V198M150 146V198" stroke={V("gom-0")} strokeOpacity="0.55" strokeWidth="2" /><path d="M78 164V192" stroke={V("gom-0")} strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />
      <path d="M80 122H140V134Q140 137 137 137H83Q80 137 80 134Z" fill="url(#bm-thuy)" /><path d="M80 129H140" stroke={V("gom-0")} strokeOpacity="0.7" />
      <ellipse cx="110" cy="122" rx="30" ry="8.500" fill={V("thuy-3")} stroke={V("thuy-2")} strokeWidth="1" />
      <ellipse cx="110" cy="122.500" rx="27" ry="7" className="bm-muc-lo" /><path d="M90 120C96 117.500 106 116.500 116 117" stroke={V("gom-0")} strokeOpacity="0.5" strokeWidth="1.400" fill="none" strokeLinecap="round" />
      <ellipse cx="110" cy="122.500" rx="8" ry="2.200" fill="none" stroke={V("gom-0")} strokeWidth="1" className="bm-gon" />
    </Khung>
  );
}

export const VAT_BAN: Record<string, ComponentType> = { sat: Sat, apush: Apush, "ap-calc": BanTinh, "ap-bio": Bio, "ap-lang": Lang, "ap-world": World };
