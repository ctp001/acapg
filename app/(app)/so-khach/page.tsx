"use client";

import { NotebookPen } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, PageTitle, Segmented } from "@/components/ui/ui";
import { t, useLang } from "@/lib/i18n";
import { laQuanTri, xemSoKhach, type SoKhach } from "@/lib/data/luot";
import "@/components/thu-phong/thu-phong.css";

/** Sổ khách: lượt ghé thư phòng theo ngày. Chỉ quản trị xem được (Supabase kiểm tra, không phải trình duyệt). */
export default function SoKhachPage() {
  const lang = useLang((s) => s.lang);
  const [quyen, setQuyen] = useState<boolean | null>(null);
  const [soNgay, setSoNgay] = useState<"30" | "90">("30");
  const [so, setSo] = useState<SoKhach | null>(null);
  const [loi, setLoi] = useState(false);

  useEffect(() => { void laQuanTri().then(setQuyen); }, []);
  useEffect(() => {
    if (!quyen) return;
    setLoi(false);
    void xemSoKhach(Number(soNgay)).then((d) => (d ? setSo(d) : setLoi(true)));
  }, [quyen, soNgay]);

  const fmt = (n: number) => n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
  const ngayNgan = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", { day: "numeric", month: "numeric" });
  const ngayDai = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", { weekday: "long", day: "numeric", month: "long" });

  if (quyen === null) return <div className="h-40 animate-pulse rounded-2xl bg-soft" />;
  if (!quyen) {
    return (
      <>
        <PageTitle title="Visitor log" icon={<NotebookPen size={22} />} />
        <p className="text-[15px] text-muted">{t("Only the site administrator can open the visitor log.")}</p>
      </>
    );
  }

  const max = so ? Math.max(1, ...so.cacNgay.map((d) => d.soLuot)) : 1;
  const tongKy = so ? so.cacNgay.reduce((a, d) => a + d.soLuot, 0) : 0;

  return (
    <div className="space-y-6">
      <PageTitle
        title="Visitor log"
        subtitle="Each browser counts once a day (Vietnam time). Only you can see this page."
        icon={<NotebookPen size={22} />}
        actions={<Segmented value={soNgay} onChange={setSoNgay} options={[{ value: "30", label: "30 days" }, { value: "90", label: "90 days" }]} />}
      />
      {loi && <p className="text-[15px] text-bad">{t("Could not load the visitor log. Try again later.")}</p>}
      {so && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-6"><div className="text-[15px] text-muted">{t("All time")}</div><div className="mt-2 font-[family-name:var(--font-display)] text-[44px] leading-none tabular">{fmt(so.tong)}</div></Card>
            <Card className="p-6"><div className="text-[15px] text-muted">{t("Today")}</div><div className="mt-2 font-[family-name:var(--font-display)] text-[44px] leading-none tabular">{fmt(so.homNay)}</div></Card>
            <Card className="p-6"><div className="text-[15px] text-muted">{t("Last {n} days", { n: soNgay })}</div><div className="mt-2 font-[family-name:var(--font-display)] text-[44px] leading-none tabular">{fmt(tongKy)}</div></Card>
          </div>

          <Card className="p-6">
            <h2 className="text-[19px] font-bold">{t("Visits per day")}</h2>
            <div className="tpa-sk" role="img" aria-label={t("Visits per day, last {n} days", { n: soNgay })}>
              <div className="tpa-sk-truc"><span className="tabular">{fmt(max)}</span><span className="tabular">0</span></div>
              <div className="tpa-sk-cot-wrap" style={{ gridTemplateColumns: `repeat(${so.cacNgay.length}, minmax(0, 1fr))` }}>
                {so.cacNgay.map((d) => (
                  <div key={d.ngay} className="tpa-sk-o" tabIndex={0}>
                    <div className="tpa-sk-cot" style={{ transform: `scaleY(${d.soLuot / max})` }} />
                    <div className="tpa-sk-goi" role="tooltip"><b className="tabular">{fmt(d.soLuot)}</b> {t("visits")}<br />{ngayDai(d.ngay)}</div>
                  </div>
                ))}
              </div>
              <div className="tpa-sk-ngay"><span>{ngayNgan(so.cacNgay[0].ngay)}</span><span>{ngayNgan(so.cacNgay[so.cacNgay.length - 1].ngay)}</span></div>
            </div>
            <details className="mt-4 text-[14px]">
              <summary className="cursor-pointer text-muted">{t("Show as table")}</summary>
              <table className="mt-3 w-full max-w-sm text-left">
                <thead><tr className="text-muted"><th className="py-1 font-normal">{t("Day")}</th><th className="py-1 text-right font-normal">{t("Visits")}</th></tr></thead>
                <tbody>
                  {[...so.cacNgay].reverse().map((d) => (
                    <tr key={d.ngay} className="border-t border-line"><td className="py-1">{ngayDai(d.ngay)}</td><td className="py-1 text-right tabular">{fmt(d.soLuot)}</td></tr>
                  ))}
                </tbody>
              </table>
            </details>
          </Card>
        </>
      )}
    </div>
  );
}
