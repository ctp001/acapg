"use client";

import type { DeLuan } from "@/lib/aplang/types";
import { t } from "@/lib/i18n";
import type { LoiCham } from "@/lib/apush/cham";

export const TEN_DANG: Record<DeLuan["loai"], string> = { Q1: "Q1 Synthesis", Q2: "Q2 Rhetorical Analysis", Q3: "Q3 Argument" };

export const BAO_LOI: Record<LoiCham, string> = {
  "demo": "AI scoring needs a signed-in account on the live site. You can score this essay yourself with the rubric below.",
  "chua-trien-khai": "The AI reader is not switched on yet. You can score this essay yourself with the rubric below.",
  "het-luot": "You have used today's AI scoring allowance. Try again tomorrow, or score it yourself below.",
  "qua-dai": "This essay is longer than the reader accepts. Trim it and try again.",
  "loi": "The AI reader could not finish this time. Try again in a moment, or score it yourself below.",
};


/** Khay đề: Q1 có khay nguồn A–F, Q2 có văn bản gốc, Q3 chỉ có đề. */
export function KhayDe({ de }: { de: DeLuan }) {
  return (
    <aside className="ap-khay" aria-label={t("Prompt and sources")}>
      <div className="ap-the-nho text-[15.5px]" lang="en">
        {de.de.map((p, i) => <p key={i} className={i ? "mt-3" : undefined}>{p}</p>)}
      </div>
      {de.vanBan && (
        <div className="ap-tu-lieu" lang="en">
          <p className="al-gioi-thieu !mb-3 ml-3">{de.vanBan.gioiThieu}</p>
          {de.vanBan.doan.map((d, i) => d === ". . ." ? <p key={i} className="ml-3 text-center text-[var(--ap-muc-3)]">. . .</p> : <blockquote key={i}>{d}</blockquote>)}
          <figcaption>{t("Text")}: <a href={de.vanBan.luuTru.url} target="_blank" rel="noreferrer">{de.vanBan.luuTru.ten}</a></figcaption>
        </div>
      )}
      {de.nguon?.map((n) => (
        <details key={n.nhan}>
          <summary><span>Source {n.nhan}</span><span lang="en">{n.tacGia}, {n.tieuDe} ({n.nam})</span></summary>
          <figure className="ap-tu-lieu" lang="en">
            <p className="al-gioi-thieu !mb-3 ml-3">{n.gioiThieu}</p>
            <blockquote>{n.trich}</blockquote>
            <figcaption>{t("Text")}: <a href={n.luuTru.url} target="_blank" rel="noreferrer">{n.luuTru.ten}</a></figcaption>
          </figure>
        </details>
      ))}
    </aside>
  );
}
