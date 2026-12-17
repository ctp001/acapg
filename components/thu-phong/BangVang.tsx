"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { t, useLang } from "@/lib/i18n";
import { SEAL } from "@/lib/nom";
import { DANH_HIEU, danhHieuCua, danhHieuKe, diemCaoNhat, type DanhHieu } from "@/lib/khoa-cu";
import type { Attempt } from "@/lib/types";
import { ProgressBar } from "@/components/ui/ui";
import { anh } from "./anh";
import "./thu-phong.css";

const ten = (d: DanhHieu, lang: string) => (lang === "vi" ? d.ten : d.tenEn);

/** Bảng vàng ở trang chủ: danh hiệu hiện tại, mốc kế tiếp, câu răn; lên mốc mới thì có lễ xướng danh. */
export function BangVang({ attempts, userId }: { attempts: Attempt[]; userId: string }) {
  const lang = useLang((s) => s.lang);
  const diem = diemCaoNhat(attempts);
  const d = danhHieuCua(diem);
  const ke = danhHieuKe(d);
  const [xuong, setXuong] = useState<DanhHieu | null>(null);

  // so với danh hiệu đã thấy lần trước: cao hơn thì xướng danh một lần
  useEffect(() => {
    const khoa = `tpa.danh-hieu.${userId}`;
    try {
      const cu = localStorage.getItem(khoa);
      const iCu = DANH_HIEU.findIndex((x) => x.id === cu);
      const iMoi = DANH_HIEU.indexOf(d);
      if (cu !== null && iMoi > iCu) setXuong(d);
      localStorage.setItem(khoa, d.id);
    } catch { /* không lưu được thì bỏ qua lễ xướng danh */ }
  }, [d, userId]);

  return (
    <>
      <section className="tpa-bv" aria-label={t("Exam ladder")}>
        <div className="tpa-bv-dau">
          <span className="tpa-bv-nhan">{t("Your title")}</span>
          <span className="tpa-bv-ten">{ten(d, lang)}</span>
        </div>
        <div className="tpa-bv-giua">
          {ke ? (
            <>
              <div className="tpa-bv-ke">
                {t("Next: {title} at {n}", { title: ten(ke, lang), n: ke.tu })}
                <span className="tabular">{diem ?? 0} / {ke.tu}</span>
              </div>
              <ProgressBar value={(diem ?? 0) / ke.tu} />
            </>
          ) : (
            <div className="tpa-bv-ke">{t("The highest title on the ladder.")}</div>
          )}
          <blockquote className="tpa-bv-cau" lang="vi">{d.cau}<cite>{d.nguon}</cite></blockquote>
        </div>
        <Link href="/so-thi/" className="tpa-bv-lien">{t("Open the exam record")}</Link>
      </section>

      {xuong && (
        <div className="tpa-xd" role="dialog" aria-modal="true" aria-labelledby="tpa-xd-ten" onKeyDown={(e) => { if (e.key === "Escape") setXuong(null); }}>
          <div className="tpa-xd-to">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={anh("quan-van.webp")} alt="" className="tpa-xd-quan" />
            <div className="tpa-xd-nhan">{t("The name is called")}</div>
            <div id="tpa-xd-ten" className="tpa-xd-ten">{ten(xuong, lang)}</div>
            <blockquote className="tpa-bv-cau" lang="vi">{xuong.cau}<cite>{xuong.nguon}</cite></blockquote>
            <span className="tpa-xd-an" lang="vi-Hani" aria-hidden>{SEAL.chu}</span>
            <button type="button" className="tpa-xd-nut" onClick={() => setXuong(null)} autoFocus>{t("Receive the golden board")}</button>
          </div>
        </div>
      )}
    </>
  );
}

/** Năm ô dấu cho năm bước kế hoạch tuần: bước nào xong thì ô đó đóng ấn son. */
export function DauTuan({ xong, tong = 5 }: { xong: number; tong?: number }) {
  return (
    <div className="tpa-dau-tuan" role="img" aria-label={t("{n} of {t} seals this week", { n: xong, t: tong })}>
      {Array.from({ length: tong }, (_, i) =>
        i < xong
          ? <span key={i} className="tpa-dau-nho tpa-dau-tuan-o" lang="vi-Hani" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>{SEAL.chu}</span>
          : <span key={i} className="tpa-dau-trong tpa-dau-tuan-o" />,
      )}
    </div>
  );
}
