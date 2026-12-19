"use client";

import { useState } from "react";
import { t } from "@/lib/i18n";
import { rubricCua, toiDaCua } from "@/lib/apush/rubric";
import type { DiemTieuChi, KetQuaCham } from "@/lib/apush/types";

/** Bảng tự chấm: học sinh đối chiếu bài mình với từng dòng rubric. */
export function TuCham({ loai, onXong }: { loai: "DBQ" | "LEQ"; onXong: (kq: KetQuaCham) => void }) {
  const rb = rubricCua(loai);
  // mỗi dòng rubric: danh sách mục đã đánh dấu
  const [dau, setDau] = useState<Record<string, boolean>>({});
  const bat = (k: string) => setDau((d) => ({ ...d, [k]: !d[k] }));

  const diemDong = (ma: string, n: number) => {
    const dong = rb.find((r) => r.ma === ma)!;
    let s = 0;
    dong.muc.forEach((m, j) => {
      if (!dau[`${ma}-${j}`]) return;
      if (m.diem.startsWith("+")) s += 1;
      else s = Math.max(s, Number(m.diem));
    });
    return Math.min(s, n);
  };

  const xong = () => {
    const tieuChi: DiemTieuChi[] = rb.map((r) => ({ ma: r.ma, diem: diemDong(r.ma, r.toiDa), toiDa: r.toiDa, nhanXet: "" }));
    onXong({ tong: tieuChi.reduce((a, b) => a + b.diem, 0), toiDa: toiDaCua(loai), tieuChi, cau: [], loiKhuyen: [], cach: "tu-cham" });
  };

  return (
    <div className="ap-the-nho mt-6">
      <h3 className="text-[22px]">{t("Score it yourself")}</h3>
      <p className="mt-1 text-[14.5px] text-[var(--ap-muc-2)]">{t("Tick only what your essay clearly does. When a row has two levels, the higher one replaces the lower.")}</p>
      <div className="mt-4 flex flex-col gap-5">
        {rb.map((r) => (
          <fieldset key={r.ma}>
            <legend className="font-bold">{r.ten} <span className="may text-[var(--ap-cham)]">(0–{r.toiDa})</span></legend>
            <div className="mt-2 flex flex-col gap-2">
              {r.muc.map((m, j) => (
                <label key={j} className="flex cursor-pointer items-start gap-3 text-[15px]" lang="en">
                  <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--ap-cham)]" checked={!!dau[`${r.ma}-${j}`]} onChange={() => bat(`${r.ma}-${j}`)} />
                  <span><b className="may">{m.diem}</b> {m.yeuCau}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <button type="button" className="ap-nut mt-5" onClick={xong}>{t("Total my score")}</button>
    </div>
  );
}
