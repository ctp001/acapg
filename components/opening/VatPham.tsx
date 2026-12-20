// Năm vật phẩm vẽ tay đặt trên án thư, mỗi vật dẫn vào một phòng học. Hình vẽ bằng SVG, màu lấy từ
// token trong opening.css qua class (không màu chữ cứng). Toạ độ và nhãn nằm trong studyRoomRegistry.ts.

/** SAT: chồng hai cuốn sách bìa xanh navy, chữ nhũ vàng trên gáy. */
export function SachSat() {
  return (
    <svg viewBox="0 0 144 70" aria-hidden>
      <ellipse className="vp-bong" cx="76" cy="58" rx="66" ry="8" />
      <path className="vp-navy-2" d="M6 34 L28 52 L28 59 L6 41 Z" />
      <path className="vp-giay" d="M28 52 L140 40 L140 47 L28 59 Z" />
      <path className="vp-ke" d="M30 55 L138 43.5" />
      <path className="vp-navy" d="M6 34 L118 24 L140 40 L28 52 Z" />
      <path className="vp-nhu" d="M40 44 L114 37.5 L118 40.5 L44 47 Z" />
      <path className="vp-navy-2" d="M18 22 L36 36 L36 42 L18 28 Z" />
      <path className="vp-giay" d="M36 36 L126 26 L126 32 L36 42 Z" />
      <path className="vp-navy" d="M18 22 L108 13 L126 26 L36 36 Z" />
      <path className="vp-nhu-net" d="M48 26.5 L94 21.8 M52 30 L84 26.8" />
      <path className="vp-nhu" d="M22 25.5 L32 33.5 L32 35 L22 27 Z" />
    </svg>
  );
}

/** APUSH: tập hồ sơ giấy manila buộc dây đỏ và một cuộn bản đồ cổ nằm chéo phía trên. */
export function HoSoApush() {
  return (
    <svg viewBox="0 0 270 96" aria-hidden>
      <ellipse className="vp-bong" cx="132" cy="80" rx="122" ry="10" />
      <path className="vp-ho-so-2" d="M52 82 L232 60 L232 66 L52 88 Z" />
      <path className="vp-giay" d="M16 37 L190 17 L200 24 L26 44 Z" />
      <path className="vp-ho-so" d="M10 40 L190 22 L232 60 L52 82 Z" />
      <path className="vp-ho-so-2" d="M118 30 L156 26 L160 21 L124 24.5 Z" />
      <path className="vp-day-do" d="M128 74 L106 35" />
      <circle className="vp-day-do-nut" cx="120" cy="60" r="3.2" />
      <g transform="rotate(-9 180 58)">
        <rect className="vp-ban-do" x="118" y="48" width="138" height="17" rx="8.5" />
        <path className="vp-ban-do-net" d="M132 53 L170 53 M178 59 L226 59 M140 61 L160 61" />
        <rect className="vp-day-do-bang" x="178" y="47.5" width="7" height="18" rx="1.5" />
        <ellipse className="vp-ban-do-dau" cx="254" cy="56.5" rx="4.6" ry="8.5" />
        <path className="vp-ban-do-xoan" d="M254 52 C257 53 257 60 254 61 C252 60 252 55 254 55" />
      </g>
    </svg>
  );
}

/** AP World: quả địa cầu đồng thau trên chân đế, vòng kinh tuyến nghiêng theo trục Trái Đất. */
export function DiaCau() {
  return (
    <svg viewBox="0 0 180 290" aria-hidden>
      <ellipse className="vp-bong" cx="92" cy="279" rx="58" ry="9" />
      <ellipse className="vp-dong" cx="90" cy="272" rx="44" ry="9" />
      <path className="vp-dong-2" d="M46 272 L46 266 Q90 254 134 266 L134 272 Z" />
      <path className="vp-dong" d="M82 262 L84 214 L96 214 L98 262 Z" />
      <ellipse className="vp-dong-2" cx="90" cy="214" rx="20" ry="5" />
      <path className="vp-dong" d="M90 212 L90 198" />
      <g transform="rotate(-23 90 120)">
        <circle className="vp-bien" cx="90" cy="120" r="66" />
        <path className="vp-dat" d="M60 72 C74 64 92 70 96 82 C99 92 88 98 90 110 C92 122 80 132 70 126 C60 120 64 106 56 98 C48 90 50 78 60 72 Z" />
        <path className="vp-dat" d="M104 96 C118 92 132 102 130 116 C128 128 136 138 128 150 C120 162 108 160 104 148 C100 136 108 126 102 116 C98 108 96 100 104 96 Z" />
        <path className="vp-dat" d="M64 150 C72 146 82 152 80 162 C78 170 70 176 64 170 C58 164 58 154 64 150 Z" />
        <ellipse className="vp-vi-tuyen" cx="90" cy="120" rx="66" ry="18" />
        <ellipse className="vp-vi-tuyen" cx="90" cy="92" rx="58" ry="13" />
        <ellipse className="vp-vi-tuyen" cx="90" cy="150" rx="58" ry="13" />
        <ellipse className="vp-vi-tuyen" cx="90" cy="120" rx="26" ry="66" />
        <ellipse className="vp-anh-sang" cx="66" cy="92" rx="22" ry="30" />
        <path className="vp-vong" d="M90 46 A74 74 0 0 1 90 194" />
        <circle className="vp-dong-2" cx="90" cy="46" r="3.5" />
        <circle className="vp-dong-2" cx="90" cy="194" r="3.5" />
      </g>
    </svg>
  );
}

/** AP Biology: bình sứ men lam cắm cành lá ép làm tiêu bản, kính lúp đồng tựa bên cạnh. */
export function BinhTieuBan() {
  return (
    <svg viewBox="0 0 134 180" aria-hidden>
      <ellipse className="vp-bong" cx="62" cy="173" rx="52" ry="6" />
      <path className="vp-cong" d="M48 72 C42 50 30 30 16 12" />
      <path className="vp-cong" d="M48 72 C52 48 60 26 74 6" />
      <path className="vp-cong" d="M48 72 C62 56 80 44 100 34" />
      {[[22, 20, -40], [30, 34, -50], [38, 48, -30], [66, 14, 40], [60, 30, 30], [56, 46, 50], [86, 40, 20], [72, 50, 30], [96, 36, -20], [16, 12, -60], [74, 6, 60]].map(([x, y, r], i) => (
        <ellipse key={i} className={i % 3 === 0 ? "vp-la-2" : "vp-la"} cx={x} cy={y} rx="8" ry="3.4" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <path className="vp-gom" d="M42 72 C42 82 40 86 34 94 C20 110 20 140 34 158 C38 164 40 168 40 172 L56 172 C56 168 58 164 62 158 C76 140 76 110 62 94 C56 86 54 82 54 72 Z" />
      <ellipse className="vp-gom-2" cx="48" cy="72" rx="7" ry="2.4" />
      <path className="vp-men-lam" d="M26 118 C34 110 42 126 50 118 C58 110 66 126 72 118" />
      <path className="vp-men-lam" d="M30 140 C36 134 42 146 48 140 C54 134 60 146 66 140" />
      <path className="vp-men-lam-net" d="M36 98 L60 98 M38 162 L58 162" />
      <path className="vp-dong" d="M104 156 L124 176" />
      <circle className="vp-kinh" cx="96" cy="146" r="16" />
      <circle className="vp-vong-kinh" cx="96" cy="146" r="16" />
      <path className="vp-anh-sang-net" d="M88 140 C90 136 94 134 98 134" />
    </svg>
  );
}

/** AP Lang: hộp bút gỗ có viền nhũ, bút máy ngòi vàng nằm trên nắp, dưới là tờ giấy dó. */
export function HopButLang() {
  return (
    <svg viewBox="0 0 250 82" aria-hidden>
      <ellipse className="vp-bong" cx="124" cy="70" rx="116" ry="9" />
      <path className="vp-giay-do" d="M4 40 L170 24 L212 54 L46 72 Z" />
      <path className="vp-giay-do-soi" d="M24 46 L176 31 M34 54 L188 38 M44 62 L198 46" />
      <path className="vp-go-2" d="M60 30 L96 54 L96 64 L60 40 Z" />
      <path className="vp-go-2" d="M96 54 L236 38 L236 48 L96 64 Z" />
      <path className="vp-go" d="M60 30 L200 17 L236 38 L96 54 Z" />
      <path className="vp-nhu-net" d="M74 31.5 L196 20.2 L222 37 L100 49.5 Z" />
      <path className="vp-but" d="M98 41 L198 28.5 Q202 28.4 201.2 31 L100 44.2 Q96 44.6 98 41 Z" />
      <path className="vp-nhu" d="M200 28.6 L216 27.6 L201.2 31 Z" />
      <path className="vp-nhu" d="M130 37 L133.5 36.6 L134 39.8 L130.5 40.2 Z" />
      <path className="vp-nhu-net" d="M112 40.5 L150 36" />
    </svg>
  );
}

/** AP World: bản đồ cổ Á Âu và Ấn Độ Dương trong khung gỗ treo tường, có tuyến buôn đường bộ và đường biển. */
export function BanDoTuong() {
  return (
    <svg viewBox="0 0 330 270" aria-hidden>
      <path className="vp-day-treo" d="M40 6 L165 -34 L290 6" />
      <circle className="vp-dong-2" cx="165" cy="-34" r="4" />
      <rect className="vp-bong" x="8" y="10" width="330" height="270" rx="5" />
      <rect className="vp-go" x="0" y="0" width="330" height="270" rx="5" />
      <rect className="vp-go-2" x="11" y="11" width="308" height="248" rx="2" />
      <rect className="vp-ban-do" x="17" y="17" width="296" height="236" />
      <path className="vp-luoi-bd" d="M17 76h296M17 136h296M17 196h296M91 17v236M165 17v236M239 17v236" />
      <path className="vp-luc-dia" d="M40 42C70 30 112 34 132 46C122 60 102 62 94 74C82 70 64 77 52 70C43 62 37 52 40 42Z" />
      <path className="vp-luc-dia" d="M58 92C80 85 104 88 117 100C127 112 136 122 129 142C121 170 108 197 92 216C83 206 80 181 70 160C60 140 49 116 58 92Z" />
      <path className="vp-luc-dia" d="M134 44C182 30 252 30 300 46L302 120C287 125 272 118 264 132C254 147 251 162 240 157C232 141 226 129 213 127C205 143 197 161 187 177C179 161 173 141 169 125C160 121 150 119 142 108C136 96 130 80 127 70C129 60 131 50 134 44Z" />
      <ellipse className="vp-luc-dia" cx="250" cy="186" rx="14" ry="6" transform="rotate(-18 250 186)" />
      <ellipse className="vp-luc-dia" cx="276" cy="198" rx="11" ry="5" transform="rotate(12 276 198)" />
      <ellipse className="vp-luc-dia" cx="228" cy="200" rx="9" ry="4" />
      <ellipse className="vp-luc-dia" cx="196" cy="186" rx="5" ry="7" />
      <path className="vp-tuyen-bien" d="M108 96C124 128 150 152 186 184C211 193 238 188 262 162C273 147 283 133 294 121" />
      <path className="vp-tuyen-bo" d="M96 66C140 74 190 70 240 75C264 77 282 81 298 80" />
      <circle className="vp-cang" cx="108" cy="96" r="3" />
      <circle className="vp-cang" cx="186" cy="184" r="3" />
      <circle className="vp-cang" cx="262" cy="162" r="3" />
      <circle className="vp-cang" cx="294" cy="121" r="3" />
      <g transform="translate(150 222)">
        <circle className="vp-la-ban" r="15" />
        <path className="vp-sao" d="M0 -18L4 -4L18 0L4 4L0 18L-4 4L-18 0L-4 -4Z" />
        <path className="vp-sao-bac" d="M0 -18L4 -4L-4 -4Z" />
      </g>
      <rect className="vp-ho-so" x="118" y="24" width="94" height="17" rx="2" />
      <path className="vp-ban-do-net" d="M128 32.5h74" />
      <rect className="vp-anh-sang" x="17" y="17" width="296" height="40" opacity="0.35" />
    </svg>
  );
}
