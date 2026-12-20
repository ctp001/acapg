"use client";

import { useMemo, useState } from "react";
import { t } from "@/lib/i18n";
import { rubricCua } from "@/lib/apush/rubric";
import type { CauDanhDau, KetQuaCham } from "@/lib/apush/types";

const LOAI: Record<CauDanhDau["loai"], string> = {
  thesis: "Thesis", context: "Contextualization", evidence: "Evidence", sourcing: "Sourcing",
  reasoning: "Reasoning", complexity: "Complexity", narration: "Narration only", weak: "Needs work",
};
const MAU: Record<CauDanhDau["loai"], string> = {
  thesis: "var(--ap-to-thesis)", context: "var(--ap-to-context)", evidence: "var(--ap-to-evidence)", sourcing: "var(--ap-to-sourcing)",
  reasoning: "var(--ap-to-reasoning)", complexity: "var(--ap-to-reasoning)", narration: "var(--ap-giay-2)", weak: "var(--ap-son-nhat)",
};

/** Chia bài viết thành các đoạn thường và các câu đã được máy chấm đánh dấu. */
function chiaDoan(ban: string, cau: CauDanhDau[]) {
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
  for (const v of vi) {
    if (v.a > i) out.push({ s: ban.slice(i, v.a) });
    out.push({ s: ban.slice(v.a, v.b), k: v.k });
    i = v.b;
  }
  if (i < ban.length) out.push({ s: ban.slice(i) });
  return out;
}

export function KetQuaLuan({ kq, ban, loai }: { kq: KetQuaCham; ban: string; loai: "DBQ" | "LEQ" }) {
  const [chon, setChon] = useState<number | null>(null);
  const doan = useMemo(() => chiaDoan(ban, kq.cau), [ban, kq.cau]);
  const rb = rubricCua(loai);
  const c = chon !== null ? kq.cau[chon] : null;
  const nn = kq.ngonNgu ?? "en";

  return (
    <section aria-labelledby="ap-kq-ten" className="mt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="ap-mo">{kq.cach === "ai" ? t("Scored by the archive's AI reader") : t("Self-scored with the rubric")}</p>
          <h2 id="ap-kq-ten" className="sr-only">{t("Score")}</h2>
          <div className="ap-diem-tong"><b>{kq.tong}</b><span>/ {kq.toiDa}</span></div>
        </div>
        {kq.cach === "ai" && <p className="max-w-[46ch] text-[13.5px] text-[var(--ap-muc-3)]">{t("A practice estimate on the College Board rubric. Real AP readers may score differently.")}</p>}
      </div>

      <div className="ap-tc">
        {kq.tieuChi.map((tc) => (
          <div key={tc.ma}>
            <h4><span>{rb.find((r) => r.ma === tc.ma)?.ten ?? tc.ma}</span><span>{tc.diem}/{tc.toiDa}</span></h4>
            {tc.nhanXet && <p lang={nn}>{tc.nhanXet}</p>}
          </div>
        ))}
      </div>

      {kq.cau.length > 0 && (
        <>
          <h3 className="mt-10 text-[24px]">{t("Your essay, sentence by sentence")}</h3>
          <div className="ap-chu-giai mt-3" aria-label={t("Legend")}>
            {(Object.keys(LOAI) as CauDanhDau["loai"][]).filter((l) => l !== "complexity" && kq.cau.some((x) => x.loai === l || (l === "reasoning" && x.loai === "complexity"))).map((l) => (
              <span key={l}><i style={{ background: MAU[l] }} />{t(LOAI[l])}</span>
            ))}
          </div>
          <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="ap-bai-to whitespace-pre-wrap" lang="en">
              {doan.map((d, i) =>
                d.k === undefined ? <span key={i}>{d.s}</span> : (
                  <mark
                    key={i}
                    data-loai={kq.cau[d.k].loai}
                    role="button"
                    tabIndex={0}
                    aria-pressed={chon === d.k}
                    onClick={() => setChon(d.k!)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setChon(d.k!); } }}
                  >
                    {d.s}
                  </mark>
                ),
              )}
            </div>
            <aside className="lg:sticky lg:top-24 lg:self-start" aria-live="polite">
              {c ? (
                <div className="ap-the-nho">
                  <p className="text-[13.5px] font-bold text-[var(--ap-dong)]">{t(LOAI[c.loai])}</p>
                  <p className="mt-1 text-[15px]" lang={nn}>{c.ghiChu}</p>
                  {c.vietLai && (
                    <div className="ap-sua">
                      <span className="font-bold text-[var(--ap-dong)]">{t("Try rewriting it")}</span>
                      <p className="mt-1" lang="en">{c.vietLai}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="ap-bao">{t("Click a highlighted sentence to see why it earned or missed a point, and how to rewrite it.")}</p>
              )}
            </aside>
          </div>
        </>
      )}

      {kq.loiKhuyen.length > 0 && (
        <div className="ap-the-nho mt-8">
          <h3 className="text-[22px]">{t("Next time")}</h3>
          <ul className="mt-2 list-disc pl-5 text-[15.5px]" lang={nn}>
            {kq.loiKhuyen.map((l, i) => <li key={i} className="mt-1">{l}</li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
