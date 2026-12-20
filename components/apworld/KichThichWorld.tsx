"use client";

import { t } from "@/lib/i18n";
import { VanTo } from "@/components/apbio/PhieuBio";
import type { KichThich } from "@/lib/apworld/types";

type Doan = [number, number];

/** Sơ đồ cách điệu các tuyến biển Ấn Độ Dương và hai mùa gió (không theo tỷ lệ). */
function BanDoAnDoDuong() {
  const cang: [string, number, number][] = [["Kilwa", 92, 238], ["Aden", 156, 120], ["Hormuz", 214, 66], ["Calicut", 272, 168], ["Malacca", 392, 212], ["Quanzhou", 466, 70]];
  return (
    <svg viewBox="0 0 520 300" role="img" aria-label={t("Schematic map of Indian Ocean sea lanes linking East Africa, Arabia, India, Southeast Asia and China")}>
      <rect className="aw-bd-bien" x="0" y="0" width="520" height="300" rx="4" />
      <path className="aw-bd-dat" d="M0 0 H150 L162 96 L140 130 L118 180 L104 240 L84 300 H0 Z" />
      <path className="aw-bd-dat" d="M150 0 H250 L236 60 L200 96 L168 118 L162 96 Z" />
      <path className="aw-bd-dat" d="M250 0 H340 L320 90 L290 150 L272 190 L258 150 L246 90 L236 60 Z" />
      <path className="aw-bd-dat" d="M340 0 H520 V40 L480 90 L446 120 L420 150 L400 196 L388 214 L378 180 L370 140 L350 110 L330 90 Z" />
      <path className="aw-bd-dat" d="M380 236 C400 232 430 238 450 248 C430 256 398 254 380 236 Z" />
      <path className="aw-bd-tuyen" d="M92 238 C120 190 140 150 156 120 C190 100 205 80 214 66" />
      <path className="aw-bd-tuyen" d="M156 120 C200 140 240 156 272 168 C320 190 360 206 392 212 C420 170 446 120 466 70" />
      <path className="aw-bd-gio" d="M150 270 L250 214" />
      <path className="aw-bd-gio-dau" d="M250 214 L238 214 L244 224 Z" />
      <text className="aw-bd-gio-nhan" x="140" y="288">{t("Summer monsoon, from the southwest")}</text>
      <path className="aw-bd-gio" d="M470 160 L372 120" />
      <path className="aw-bd-gio-dau" d="M372 120 L384 118 L380 128 Z" />
      <text className="aw-bd-gio-nhan" x="350" y="104">{t("Winter monsoon, from the northeast")}</text>
      {cang.map(([ten, x, y]) => (
        <g key={ten}>
          <circle className="aw-bd-cang" cx={x} cy={y} r="5" />
          <text className="aw-bd-nhan" x={x + 8} y={y - 6}>{ten}</text>
        </g>
      ))}
    </svg>
  );
}

/** Kích thích của câu hỏi: sử liệu sơ cấp (có bút tô), bảng, hoặc sơ đồ. */
export function KichThichWorld({ k, to, doiTo }: { k: KichThich; to?: Doan[]; doiTo?: (d: Doan[]) => void }) {
  if (k.loai === "van") {
    return (
      <figure className="aw-kt" lang="en">
        <blockquote><VanTo van={k.trich} to={to} doiTo={doiTo} /></blockquote>
        <figcaption>
          <b>{k.tacGia}</b>, <i>{k.tieuDe}</i>, {k.nam}.
          <span className="mt-2 block italic">{k.hoanCanh}</span>
          <span className="mt-2 block">{t("Text")}: <a href={k.luuTru.url} target="_blank" rel="noreferrer">{k.luuTru.ten}</a></span>
        </figcaption>
      </figure>
    );
  }
  if (k.loai === "bang") {
    return (
      <figure className="aw-kt" lang="en">
        <h4>{k.tieuDe}</h4>
        <table>
          <thead><tr>{k.cot.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{k.hang.map((h, i) => <tr key={i}>{h.map((o, j) => <td key={j} className={j < 2 ? "may" : undefined}>{o}</td>)}</tr>)}</tbody>
        </table>
        <figcaption className="mt-3">{k.chuThich}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="aw-kt" lang="en">
      <h4>{k.tieuDe}</h4>
      <BanDoAnDoDuong />
      <figcaption className="mt-3">{k.chuThich}</figcaption>
    </figure>
  );
}
