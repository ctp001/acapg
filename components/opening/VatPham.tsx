// Vật phẩm vẽ tay đặt trên án thư, mỗi vật dẫn vào một phòng học. Hình vẽ bằng SVG, màu lấy từ token
// trong opening.css qua class (không màu chữ cứng). Toạ độ và nhãn nằm trong studyRoomRegistry.ts.
// Bóng đổ: một nguồn sáng ấm duy nhất là cửa sổ tròn phía sau, nên mọi bóng là một vệt mờ mềm nằm ngay
// dưới chân vật, lệch nhẹ về phía người xem, cùng một gradient `#vp-bong-mem` (khai báo một lần ở BongMem).

/** Gradient bóng mềm dùng chung, vẽ một lần cho cả trang. */
export function BongMem() {
  return (
    <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
      <defs>
        <radialGradient id="vp-bong-mem">
          <stop offset="0" className="vp-bong-0" />
          <stop offset="0.55" className="vp-bong-1" />
          <stop offset="1" className="vp-bong-2" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** APUSH: tập hồ sơ giấy manila buộc dây đỏ, một tờ bản đồ gấp thò ra và cuộn bản đồ cổ nằm chéo phía trên. */
export function HoSoApush() {
  return (
    <svg viewBox="0 0 270 96" aria-hidden>
      <ellipse className="vp-bong" cx="134" cy="82" rx="128" ry="12" />
      <path className="vp-ho-so-2" d="M52 82 L232 60 L232 65 L52 87 Z" />
      <path className="vp-ban-do" d="M18 38 L120 26 L128 33 L26 45 Z" />
      <path className="vp-ban-do-net" d="M30 40 C46 35 58 39 72 34 C84 30 96 33 112 29" />
      <path className="vp-giay" d="M120 27 L190 19 L198 26 L128 34 Z" />
      <path className="vp-ho-so" d="M10 40 L190 22 L232 60 L52 82 Z" />
      <path className="vp-ho-so-net" d="M24 43 L188 26.5" />
      <path className="vp-ho-so-2" d="M118 30 L156 26 L160 21 L124 24.5 Z" />
      <path className="vp-day-do" d="M128 74 L106 35" />
      <circle className="vp-day-do-nut" cx="120" cy="60" r="3" />
      <g transform="rotate(-9 180 58)">
        <rect className="vp-ban-do" x="118" y="48" width="138" height="17" rx="8.5" />
        <path className="vp-ban-do-net" d="M132 53 L170 53 M178 59 L226 59 M140 61 L160 61" />
        <rect className="vp-day-do-bang" x="178" y="47.5" width="6" height="18" rx="1.5" />
        <ellipse className="vp-ban-do-dau" cx="254" cy="56.5" rx="4.6" ry="8.5" />
        <path className="vp-ban-do-xoan" d="M254 52 C257 53 257 60 254 61 C252 60 252 55 254 55" />
      </g>
    </svg>
  );
}

/** AP World: quả địa cầu nhỏ, kinh tuyến và chân đế đồng thau, mặt cầu giấy ngà đã ngả màu. */
export function DiaCau() {
  return (
    <svg viewBox="0 0 150 230" aria-hidden>
      <ellipse className="vp-bong" cx="76" cy="222" rx="54" ry="9" />
      <ellipse className="vp-dong-2" cx="75" cy="215" rx="34" ry="6.5" />
      <path className="vp-dong" d="M41 215 L41 210 Q75 201 109 210 L109 215 Z" />
      <path className="vp-dong-than" d="M70 207 C70 196 66 190 66 184 L84 184 C84 190 80 196 80 207 Z" />
      <ellipse className="vp-dong-2" cx="75" cy="184" rx="13" ry="3.4" />
      <path className="vp-dong-net" d="M75 182 L75 170" />
      <g transform="rotate(-23 75 98)">
        <circle className="vp-cau" cx="75" cy="98" r="54" />
        <path className="vp-cau-dat" d="M50 60 C62 53 76 58 79 68 C81 76 72 81 74 90 C76 100 66 108 58 103 C50 98 53 87 47 80 C41 73 42 64 50 60 Z" />
        <path className="vp-cau-dat" d="M86 78 C98 75 109 83 107 95 C106 105 112 113 106 123 C99 133 89 131 86 121 C83 111 90 103 84 95 C81 88 79 81 86 78 Z" />
        <path className="vp-cau-dat" d="M54 122 C61 119 69 124 67 132 C66 139 59 143 54 138 C49 133 49 125 54 122 Z" />
        <ellipse className="vp-cau-luoi" cx="75" cy="98" rx="54" ry="15" />
        <ellipse className="vp-cau-luoi" cx="75" cy="98" rx="22" ry="54" />
        <path className="vp-cau-luoi" d="M27 72 C50 80 100 80 123 72 M27 124 C50 116 100 116 123 124" />
        <path className="vp-anh-sang-net" d="M44 70 C50 58 60 50 72 47" />
        <path className="vp-vong" d="M75 37 A61 61 0 0 1 75 159" />
        <circle className="vp-dong-2" cx="75" cy="37" r="3" />
        <circle className="vp-dong-2" cx="75" cy="159" r="3" />
      </g>
    </svg>
  );
}

/** AP Biology: bình gốm men rạn cắm cành lá ép làm tiêu bản, kính lúp đồng tựa bên cạnh. */
export function BinhTieuBan() {
  return (
    <svg viewBox="0 0 134 180" aria-hidden>
      <ellipse className="vp-bong" cx="66" cy="174" rx="60" ry="7" />
      <path className="vp-cong" d="M48 72 C42 50 30 30 16 12" />
      <path className="vp-cong" d="M48 72 C52 48 60 26 74 6" />
      <path className="vp-cong" d="M48 72 C62 56 80 44 100 34" />
      {[[22, 20, -40], [30, 34, -50], [38, 48, -30], [66, 14, 40], [60, 30, 30], [56, 46, 50], [86, 40, 20], [72, 50, 30], [96, 36, -20], [16, 12, -60], [74, 6, 60]].map(([x, y, r], i) => (
        <ellipse key={i} className={i % 3 === 0 ? "vp-la-2" : "vp-la"} cx={x} cy={y} rx="8" ry="3.4" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <path className="vp-gom" d="M42 72 C42 82 40 86 34 94 C20 110 20 140 34 158 C38 164 40 168 40 172 L56 172 C56 168 58 164 62 158 C76 140 76 110 62 94 C56 86 54 82 54 72 Z" />
      <ellipse className="vp-gom-2" cx="48" cy="72" rx="7" ry="2.4" />
      <path className="vp-men-ran" d="M30 112 L38 118 L36 128 L44 134 M50 104 L56 114 L66 116 M58 126 L52 136 L60 146 L68 142 M28 138 L36 144 L34 152 M44 146 L48 156" />
      <path className="vp-men-lam-net" d="M36 98 L60 98 M38 162 L58 162" />
      <path className="vp-dong-can" d="M106 158 L124 176" />
      <circle className="vp-kinh" cx="96" cy="146" r="16" />
      <circle className="vp-vong-kinh" cx="96" cy="146" r="16" />
      <path className="vp-anh-sang-net" d="M88 140 C90 136 94 134 98 134" />
    </svg>
  );
}

/** AP Lang: tập giấy dó, hộp bút gỗ viền nhũ có bút máy ngòi vàng trên nắp, nghiên mực đá bên cạnh. */
export function HopButLang() {
  return (
    <svg viewBox="0 0 250 82" aria-hidden>
      <ellipse className="vp-bong" cx="126" cy="70" rx="122" ry="11" />
      <path className="vp-giay-do" d="M4 40 L170 24 L212 54 L46 72 Z" />
      <path className="vp-giay-do" d="M8 37 L172 21.5 L176 24 L12 39.6 Z" />
      <path className="vp-giay-do-soi" d="M24 46 L176 31 M34 54 L188 38 M44 62 L198 46" />
      <path className="vp-nghien" d="M14 46 L52 42 L60 50 L22 54 Z" />
      <path className="vp-nghien-2" d="M22 54 L60 50 L60 54 L22 58 Z" />
      <ellipse className="vp-muc" cx="38" cy="47.5" rx="11" ry="2.6" transform="rotate(-6 38 47.5)" />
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

/** AP Calculus: bàn tính gảy khung gỗ, mười cọc tre, mỗi cọc hai hạt trên và năm hạt dưới xà ngang.
 *  Đặt nằm nghiêng theo mặt bàn; hai hạt có class vp-hat-truot trượt nhẹ khi rê chuột. */
export function BanTinhGay() {
  const coc = Array.from({ length: 10 }, (_, i) => i);
  // khung là hình bình hành: góc trên trái (20,14), trên phải (226,4), dưới trái (34,70), dưới phải (240,60)
  const X = (t: number, s: number) => 20 + 206 * t + 14 * s;
  const Y = (t: number, s: number) => 14 - 10 * t + 56 * s;
  const XA = 0.3; // vị trí xà ngang theo chiều sâu
  return (
    <svg viewBox="0 0 260 84" aria-hidden>
      <ellipse className="vp-bong" cx="132" cy="72" rx="124" ry="11" />
      <path className="vp-go-2" d={`M${X(0, 1)} ${Y(0, 1)} L${X(1, 1)} ${Y(1, 1)} L${X(1, 1)} ${Y(1, 1) + 6} L${X(0, 1)} ${Y(0, 1) + 6} Z`} />
      <path className="vp-khung-trong" d={`M${X(0, 0)} ${Y(0, 0)} L${X(1, 0)} ${Y(1, 0)} L${X(1, 1)} ${Y(1, 1)} L${X(0, 1)} ${Y(0, 1)} Z`} />
      {coc.map((i) => {
        const t = (i + 0.5) / 10;
        return <path key={i} className="vp-coc" d={`M${X(t, 0)} ${Y(t, 0)} L${X(t, 1)} ${Y(t, 1)}`} />;
      })}
      {coc.map((i) => {
        const t = (i + 0.5) / 10;
        const hat: number[] = [0.07, 0.17, 0.58, 0.68, 0.78, 0.88, 0.97].map((s, j) => (i % 3 === 1 && j === 2 ? 0.4 : i % 4 === 2 && j === 1 ? 0.25 : s));
        return hat.map((s, j) => {
          const truot = (i === 3 && j === 1) || (i === 6 && j === 2) || (i === 8 && j === 2);
          return (
            <ellipse
              key={`${i}-${j}`}
              className={`${j < 2 ? "vp-hat-tren" : "vp-hat"}${truot ? " vp-hat-truot" : ""}`}
              data-chieu={truot ? (j < 2 ? "xuong" : "len") : undefined}
              cx={X(t, s)}
              cy={Y(t, s)}
              rx="7.4"
              ry="3.4"
              transform={`rotate(-3 ${X(t, s)} ${Y(t, s)})`}
            />
          );
        });
      })}
      <path className="vp-xa" d={`M${X(0, XA)} ${Y(0, XA)} L${X(1, XA)} ${Y(1, XA)}`} />
      <path className="vp-go" d={`M${X(0, 0) - 4} ${Y(0, 0) - 2} L${X(1, 0) + 4} ${Y(1, 0) - 2} L${X(1, 0) + 4} ${Y(1, 0) + 3} L${X(0, 0) - 4} ${Y(0, 0) + 3} Z`} />
      <path className="vp-go" d={`M${X(0, 1) - 4} ${Y(0, 1) - 3} L${X(1, 1) + 4} ${Y(1, 1) - 3} L${X(1, 1) + 4} ${Y(1, 1) + 3} L${X(0, 1) - 4} ${Y(0, 1) + 3} Z`} />
      <path className="vp-go" d={`M${X(0, 0) - 4} ${Y(0, 0) - 2} L${X(0, 1) - 4} ${Y(0, 1) - 3} L${X(0, 1) + 1} ${Y(0, 1) - 3} L${X(0, 0) + 1} ${Y(0, 0) - 2} Z`} />
      <path className="vp-go" d={`M${X(1, 0) - 1} ${Y(1, 0) - 2} L${X(1, 1) - 1} ${Y(1, 1) - 3} L${X(1, 1) + 4} ${Y(1, 1) - 3} L${X(1, 0) + 4} ${Y(1, 0) - 2} Z`} />
      <path className="vp-nhu-net" d={`M${X(0, 0)} ${Y(0, 0) + 0.5} L${X(1, 0)} ${Y(1, 0) + 0.5}`} />
    </svg>
  );
}
