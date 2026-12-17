"use client";

import { useEffect, useState } from "react";
import { t } from "@/lib/i18n";
import { SEAL } from "@/lib/nom";
import { anh } from "./anh";
import "./thu-phong.css";

/** Đếm số từ 0 lên giá trị thật; ai đã tắt chuyển động thì thấy ngay số cuối. */
function useDem(den: number, ms = 1300) {
  const [v, setV] = useState(den);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(den); return; }
    let raf = 0;
    const t0 = performance.now();
    const buoc = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      setV(Math.round(den * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(buoc);
    };
    setV(0);
    raf = requestAnimationFrame(buoc);
    return () => cancelAnimationFrame(raf);
  }, [den, ms]);
  return v;
}

function NetDiem({ ten, diem, tran, tone }: { ten: string; diem: number; tran: number; tone: "rw" | "math" }) {
  return (
    <div className={`tpa-bd-phan tpa-bd-phan--${tone}`}>
      <div className="tpa-bd-phan-dong">
        <span>{ten}</span>
        <span className="tabular"><b>{diem}</b> / {tran}</span>
      </div>
      <div className="tpa-net"><div className="tpa-net-muc tpa-bd-net" style={{ ["--k" as string]: String(diem / tran) }} /></div>
    </div>
  );
}

/** Bảng điểm: quan văn đọc điểm, số đếm lên, rồi đóng ấn son. */
export function BangDiem(props: { total: number; rw: number; math: number } | { percent: number; correct: number; outOf: number }) {
  const full = "total" in props;
  const so = useDem(full ? props.total : props.percent);
  return (
    <section className="tpa-bd" aria-label={t(full ? "Estimated total score" : "Accuracy")}>
      <div className="tpa-bd-quan" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={anh("quan-van.webp")} alt="" />
      </div>
      <div className="tpa-bd-giua">
        <div className="tpa-bd-nhan">{t(full ? "Estimated total score" : "Accuracy")}</div>
        <div className="tpa-bd-so tabular">
          {so}
          {full ? <span className="tpa-bd-tran"> / 1600</span> : <span className="tpa-bd-tran">%</span>}
          <span className="tpa-bd-an" lang="vi-Hani" aria-hidden>{SEAL.chu}</span>
        </div>
        {full ? (
          <div className="tpa-bd-cac-phan">
            <NetDiem ten={t("Reading & Writing")} diem={props.rw} tran={800} tone="rw" />
            <NetDiem ten={t("Math")} diem={props.math} tran={800} tone="math" />
          </div>
        ) : (
          <div className="tpa-bd-phu">{t("{c} of {t} correct", { c: props.correct, t: props.outOf })}</div>
        )}
      </div>
    </section>
  );
}
