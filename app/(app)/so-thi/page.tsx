"use client";

import { ScrollText } from "lucide-react";
import { PageTitle } from "@/components/ui/ui";
import { useUserData } from "@/lib/data/store";
import { t, tTitle, useLang } from "@/lib/i18n";
import { SEAL } from "@/lib/nom";
import { soThi } from "@/lib/khoa-cu";
import "@/components/thu-phong/thu-phong.css";

/** Sổ thi: các danh hiệu trên đường khoa cử, ngày đỗ và câu răn mở được. */
export default function SoThiPage() {
  const { attempts } = useUserData();
  const lang = useLang((s) => s.lang);
  const dong = soThi(attempts);
  const ngay = (iso: string) => new Date(iso).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div>
      <PageTitle title="Exam record" subtitle="Every title you reach on the exam ladder, and when you reached it. Titles follow your best full-test score." icon={<ScrollText size={22} />} />
      <ol className="tpa-st">
        {dong.map(({ d, luc, diem, tenDe }, i) => {
          const do_ = i === 0 || luc !== null;
          return (
            <li key={d.id} className={do_ ? "tpa-st-dong tpa-st-dong--do" : "tpa-st-dong"}>
              <span className={do_ ? "tpa-dau-nho" : "tpa-dau-trong"} lang="vi-Hani" aria-hidden>{do_ ? SEAL.chu : ""}</span>
              <div className="min-w-0">
                <div className="tpa-st-ten">{lang === "vi" ? d.ten : d.tenEn}</div>
                <div className="tpa-st-phu">
                  {d.tu > 0 ? t("From {n} points", { n: d.tu }) : t("From the day you entered the study")}
                  {d.tu > 0 && (luc && diem !== null ? <>. {t("Reached {date} with {n} points", { date: ngay(luc), n: diem })}{tenDe ? `, ${tTitle(tenDe)}` : ""}</> : <>. {t("Not reached yet")}</>)}
                </div>
                {do_ && <blockquote className="tpa-bv-cau" lang="vi">{d.cau}<cite>{d.nguon}</cite></blockquote>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
