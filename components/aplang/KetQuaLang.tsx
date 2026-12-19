"use client";

import { useMemo, useState } from "react";
import { t } from "@/lib/i18n";
import { rubricLang, type LoaiLuan } from "@/lib/aplang/rubric";
import type { KetQuaCham } from "@/lib/apush/types";

type LoaiCau = "thesis" | "summary" | "commentary" | "evidence" | "sophistication" | "weak";
export const LOAI_CAU: Record<LoaiCau, { ten: string; mau: string }> = {
  thesis: { ten: "Thesis", mau: "var(--al-to-thesis)" },
  commentary: { ten: "Commentary", mau: "var(--al-to-commentary)" },
  evidence: { ten: "Evidence", mau: "var(--al-to-evidence)" },
  sophistication: { ten: "Sophistication", mau: "var(--al-to-sophistication)" },
  summary: { ten: "Summary", mau: "var(--al-to-summary)" },
  weak: { ten: "Needs revision", mau: "var(--al-son-nhat)" },
};

/** Chia bài thành đoạn thường và các câu máy chấm đã gắn nhãn (mỗi câu một lần, không chồng lấn). */
function chiaDoan(ban: string, cau: { cau: string }[]) {
  const vi: { a: number; b: number; k: number }[] = [];
  cau.forEach((c, k) => {
    const s = c.cau.trim();
    if (!s) return;
    let tu = 0;
    while (tu < ban.length) {
      const a = ban.indexOf(s, tu);
      if (a < 0) break;
      const b = a + s.length;
      if (!vi.some((v) => a < v.b && b > v.a)) { vi.push({ a, b, k }); break; }
      tu = a + 1;
    }
  });
  vi.sort((x, y) => x.a - y.a);
  const out: { s: string; k?: number }[] = [];
  let i = 0;
  for (const v of vi) { if (v.a > i) out.push({ s: ban.slice(i, v.a) }); out.push({ s: ban.slice(v.a, v.b), k: v.k }); i = v.b; }
  if (i < ban.length) out.push({ s: ban.slice(i) });
  return out;
}

export function KetQuaLang({ kq, ban, loai }: { kq: KetQuaCham; ban: string; loai: LoaiLuan }) {
  const [chon, setChon] = useState<number | null>(null);
  const cau = kq.cau as unknown as { cau: string; loai: LoaiCau; ghiChu: string; vietLai?: string }[];
  const doan = useMemo(() => chiaDoan(ban, cau), [ban, cau]);
  const rb = rubricLang(loai);
  const c = chon !== null ? cau[chon] : null;
  const nn = kq.ngonNgu ?? "en";
  const tom = cau.filter((x) => x.loai === "summary").length;
  const binh = cau.filter((x) => x.loai === "commentary" || x.loai === "sophistication").length;

  return (
    <section aria-labelledby="al-kq-ten" className="mt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="ap-mo">{kq.cach === "ai" ? t("Scored by the editing room's AI reader") : t("Self-scored with the rubric")}</p>
          <h2 id="al-kq-ten" className="sr-only">{t("Score")}</h2>
          <div className="ap-diem-tong"><b>{kq.tong}</b><span>/ {kq.toiDa}</span></div>
        </div>
        {kq.cach === "ai" && <p className="max-w-[46ch] text-[13.5px] text-[var(--ap-muc-3)]">{t("A practice estimate on the College Board rubric. Real AP readers may score differently.")}</p>}
      </div>

      <div className="ap-tc">
        {kq.tieuChi.map((tc) => {
          const dong = rb.find((r) => r.ma === (tc.ma as string));
          return (
            <div key={tc.ma}>
              <h4><span>{dong?.ten ?? tc.ma}</span><span>{tc.diem}/{tc.toiDa}</span></h4>
              {tc.nhanXet && <p lang={nn}>{tc.nhanXet}</p>}
            </div>
          );
        })}
      </div>

      {cau.length > 0 && (
        <>
          <h3 className="mt-10 text-[24px]">{t("Your essay, sentence by sentence")}</h3>
          {(tom > 0 || binh > 0) && (
            <div className="mt-3 max-w-[520px]">
              <p className="mb-2 text-[14px] text-[var(--ap-muc-2)]">{t("Summary {a}, commentary {b}. Commentary is what moves Row B.", { a: tom, b: binh })}</p>
              <div className="al-ty-le" role="img" aria-label={t("Summary {a}, commentary {b}. Commentary is what moves Row B.", { a: tom, b: binh })}>
                <i style={{ width: `${(binh / (tom + binh)) * 100}%`, background: "var(--al-xanh-muc)" }} />
                <i style={{ width: `${(tom / (tom + binh)) * 100}%`, background: "var(--al-muc-3)" }} />
              </div>
            </div>
          )}
          <div className="ap-chu-giai mt-4" aria-label={t("Legend")}>
            {(Object.keys(LOAI_CAU) as LoaiCau[]).filter((l) => cau.some((x) => x.loai === l)).map((l) => (
              <span key={l}><i style={{ background: LOAI_CAU[l].mau }} />{t(LOAI_CAU[l].ten)}</span>
            ))}
          </div>
          <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="ap-bai-to whitespace-pre-wrap" lang="en">
              {doan.map((d, i) => d.k === undefined ? <span key={i}>{d.s}</span> : (
                <mark key={i} data-loai={cau[d.k].loai} role="button" tabIndex={0} aria-pressed={chon === d.k} onClick={() => setChon(d.k!)}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setChon(d.k!); } }}>{d.s}</mark>
              ))}
            </div>
            <aside className="lg:sticky lg:top-24 lg:self-start" aria-live="polite">
              {c ? (
                <div className="ap-the-nho">
                  <p className="text-[13.5px] font-bold text-[var(--ap-dong)]">{t(LOAI_CAU[c.loai]?.ten ?? c.loai)}</p>
                  <p className="mt-1 text-[15px]" lang={nn}>{c.ghiChu}</p>
                  {c.vietLai && (
                    <div className="ap-sua">
                      <span className="font-bold text-[var(--ap-dong)]">{t("A rewrite aimed at Sophistication")}</span>
                      <p className="mt-1 font-[family-name:var(--al-chu-trich)] text-[16.5px]" lang="en">{c.vietLai}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="ap-bao">{t("Click a highlighted sentence to see whether it summarizes or comments, and how to rewrite it.")}</p>
              )}
            </aside>
          </div>
        </>
      )}

      {kq.loiKhuyen.length > 0 && (
        <div className="ap-the-nho mt-8">
          <h3 className="text-[22px]">{t("Next time")}</h3>
          <ul className="mt-2 list-disc pl-5 text-[15.5px]" lang={nn}>{kq.loiKhuyen.map((l, i) => <li key={i} className="mt-1">{l}</li>)}</ul>
        </div>
      )}
    </section>
  );
}

/** Tự chấm: chọn mức cho từng hàng của rubric. */
export function TuChamLang({ loai, onXong }: { loai: LoaiLuan; onXong: (k: KetQuaCham) => void }) {
  const rb = rubricLang(loai);
  const [diem, setDiem] = useState<Record<string, number>>({ A: 0, B: 0, C: 0 });
  const xong = () => {
    const tieuChi = rb.map((r) => ({ ma: r.ma as never, diem: diem[r.ma] ?? 0, toiDa: r.toiDa, nhanXet: "" }));
    onXong({ tong: tieuChi.reduce((a, b) => a + b.diem, 0), toiDa: 6, tieuChi, cau: [], loiKhuyen: [], cach: "tu-cham" });
  };
  return (
    <div className="ap-the-nho mt-6">
      <h3 className="text-[22px]">{t("Score it yourself")}</h3>
      <p className="mt-1 text-[14.5px] text-[var(--ap-muc-2)]">{t("Pick the one level in each row that best fits the whole essay.")}</p>
      <div className="mt-4 flex flex-col gap-6">
        {rb.map((r) => (
          <fieldset key={r.ma}>
            <legend className="font-bold">{r.ten} <span className="may text-[var(--ap-cham)]">(0–{r.toiDa})</span></legend>
            {r.muc.map((m) => (
              <label key={m.diem} className="mt-2 flex cursor-pointer items-start gap-3 text-[15px]" lang="en">
                <input type="radio" name={`al-tc-${r.ma}`} className="mt-1 h-4 w-4 accent-[var(--ap-cham)]" checked={diem[r.ma] === Number(m.diem)} onChange={() => setDiem((d) => ({ ...d, [r.ma]: Number(m.diem) }))} />
                <span><b className="may">{m.diem}</b> {m.yeuCau}</span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <button type="button" className="ap-nut mt-5" onClick={xong}>{t("Total my score")}</button>
    </div>
  );
}
