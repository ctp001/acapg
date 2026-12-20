"use client";

import { Calculator, Lightbulb, PencilOff } from "lucide-react";
import type { ReactNode } from "react";
import { t } from "@/lib/i18n";
import { KY_NANG_CALC, type CauCalc } from "@/lib/apcalc/types";
import { MathText } from "./Tex";

const CHU = ["A", "B", "C", "D"];

export function BangCalc({ bang }: { bang: NonNullable<CauCalc["bang"]> }) {
  return (
    <div className="overflow-x-auto">
      <table className="ac-bang" lang="en">
        <tbody>
          <tr>{bang.cot.map((c, i) => <th key={i} scope="col"><MathText van={c} /></th>)}</tr>
          {bang.hang.map((h, i) => <tr key={i}>{h.map((o, j) => (j === 0 ? <th key={j} scope="row"><MathText van={o} /></th> : <td key={j}><MathText van={o} /></td>))}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export const NhanCheDo = ({ cheDo }: { cheDo: CauCalc["cheDo"] }) => (
  <span className="ac-phan-thi" data-may={cheDo}>
    {cheDo === "calc" ? <Calculator size={15} aria-hidden /> : <PencilOff size={15} aria-hidden />}
    {cheDo === "calc" ? t("Calculator active") : t("No calculator")}
  </span>
);

/** Phiếu một câu trắc nghiệm: đề, lựa chọn; khi được phép thì gợi ý và lời giải từng bước. */
export function PhieuCalc({ cau, so, chon, onChon, hienGiai, goiY, onGoiY, dauTrang, chan }: {
  cau: CauCalc; so?: number; chon: number | null; onChon: (i: number) => void; hienGiai: boolean;
  goiY?: boolean; onGoiY?: () => void; dauTrang?: ReactNode; chan?: ReactNode;
}) {
  const dung = chon === cau.dung;
  return (
    <div className="ac-phieu">
      <div className="mb-3 flex flex-wrap items-center gap-3 text-[13.5px] text-[var(--ap-muc-3)]">
        {so !== undefined && <span className="font-bold text-[var(--ap-muc)]">{t("Question {n}", { n: so })}</span>}
        <NhanCheDo cheDo={cau.cheDo} />
        <span>Unit {cau.donVi}</span>
        <span>{t(KY_NANG_CALC[cau.kyNang])}</span>
        {dauTrang}
      </div>
      <p className="ac-hoi" lang="en"><MathText van={cau.hoi} /></p>
      {cau.bang && <BangCalc bang={cau.bang} />}
      <div className="ac-chon" role="radiogroup" aria-label={t("Answer choices")}>
        {cau.luaChon.map((l, i) => {
          const kq = hienGiai ? (i === cau.dung ? "dung" : i === chon ? "sai" : undefined) : undefined;
          return (
            <button key={i} type="button" role="radio" aria-checked={chon === i} data-kq={kq} disabled={hienGiai} onClick={() => onChon(i)} lang="en">
              <span aria-hidden>{CHU[i]}</span>
              <span><MathText van={l} /></span>
            </button>
          );
        })}
      </div>
      {onGoiY && !hienGiai && (
        goiY ? <p className="ac-goi-y" lang="en"><b className="mr-2">{t("Hint")}.</b><MathText van={cau.goiY} /></p>
          : <button type="button" className="ap-nut ap-nut--phu mt-4 !min-h-10" onClick={onGoiY}><Lightbulb size={16} aria-hidden /> {t("Show a hint")}</button>
      )}
      {hienGiai && (
        <>
          {chon !== null && <p className="ac-ket" data-kq={dung ? "dung" : "sai"} role="status">{dung ? t("Correct.") : t("Not this one. The answer is {c}.", { c: CHU[cau.dung] })}</p>}
          <ol className="ac-loi-giai" lang="en" aria-label={t("Step-by-step solution")}>
            {cau.loiGiai.map((b, i) => <li key={i}><span><MathText van={b} /></span></li>)}
          </ol>
        </>
      )}
      {chan}
    </div>
  );
}
