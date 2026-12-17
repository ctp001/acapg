"use client";

import { BarChart3 } from "lucide-react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useUserData } from "@/lib/data/store";
import { domainStats, missedQuestions } from "@/lib/stats";
import { QUESTION_MAP } from "@/lib/content";
import { Card, EmptyState, LinkButton, PageTitle, Pill } from "@/components/ui/ui";
import { t, tTitle } from "@/lib/i18n";

export default function AnalyticsPage() {
  const { attempts } = useUserData();
  const stats = domainStats(attempts);
  const answered = stats.reduce((s, d) => s + d.total, 0);
  const missed = missedQuestions(attempts);
  const sorted = [...attempts].sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  const avgTime = (section: "rw" | "math") => {
    const t: number[] = [];
    for (const a of attempts) for (const [qid, s] of Object.entries(a.times)) if (QUESTION_MAP.get(qid)?.section === section) t.push(s);
    return t.length ? Math.round(t.reduce((x, y) => x + y, 0) / t.length) : null;
  };
  const data = stats.map((d) => ({ name: d.label.replace("Standard English ", "").replace("Problem-Solving and ", ""), pct: d.total ? Math.round((d.correct / d.total) * 100) : 0, n: d.total, section: d.section }));

  return (
    <div className="space-y-6">
      <PageTitle title={t("Analytics")} subtitle={t("Accuracy by domain, pacing, and every attempt you’ve made.")} icon={<BarChart3 size={22} />} />
      {answered === 0 ? (
        <EmptyState icon={<BarChart3 size={28} />} title={t("No data yet")} body={t("Complete a test, module or problem set to see your strengths and weaknesses.")} action={<LinkButton href="/sat/practice-tests/">{t("Start practicing")}</LinkButton>} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-5"><div className="text-[14px] text-muted">{t("Questions answered")}</div><div className="mt-1 text-[30px] font-bold">{answered}</div></Card>
            <Card className="p-5"><div className="text-[14px] text-muted">{t("Avg. time · Reading & Writing")}</div><div className="mt-1 text-[30px] font-bold">{avgTime("rw") ?? "—"}<span className="text-[15px] text-muted"> {t("s/question")}</span></div><div className="text-[12px] text-faint">{t("Test-day pace ≈ 71 s")}</div></Card>
            <Card className="p-5"><div className="text-[14px] text-muted">{t("Avg. time · Math")}</div><div className="mt-1 text-[30px] font-bold">{avgTime("math") ?? "—"}<span className="text-[15px] text-muted"> {t("s/question")}</span></div><div className="text-[12px] text-faint">{t("Test-day pace ≈ 95 s")}</div></Card>
          </div>
          <Card className="p-6">
            <h2 className="text-[19px] font-bold">{t("Accuracy by domain")}</h2>
            <p className="text-[14px] text-muted">{t("Percent correct across all attempts (hover for question counts).")}</p>
            <div className="mt-4 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 8, right: 8, bottom: 40, left: 0 }}>
                  <CartesianGrid stroke="#efe0c4" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "#86684a", fontSize: 11 }} interval={0} angle={-20} textAnchor="end" tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#86684a", fontSize: 12 }} tickFormatter={(v) => `${v}%`} tickLine={false} axisLine={false} width={44} />
                  <Tooltip formatter={(v, _n, p) => [`${v}% (${t("{n} questions", { n: (p.payload as { n: number }).n })})`, t("Accuracy")]} contentStyle={{ borderRadius: 12, border: "1px solid #e4d5b8", fontSize: 13 }} />
                  <Bar dataKey="pct" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                    {data.map((d) => <Cell key={d.name} fill={d.section === "rw" ? "#a82a22" : "#3f6b4f"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
          {missed.length > 0 && (
            <Card className="flex flex-wrap items-center gap-4 p-6">
              <div><div className="text-[17px] font-bold">{t("{n} questions to revisit", { n: missed.length })}</div><div className="text-[14px] text-muted">{t("Your most recent answer to these was incorrect.")}</div></div>
              <LinkButton className="ml-auto" href="/test/?missed=1">{t("Practice missed questions")}</LinkButton>
            </Card>
          )}
          <Card className="overflow-hidden">
            <div className="border-b border-line px-6 py-4 text-[19px] font-bold">{t("All attempts")}</div>
            <div className="divide-y divide-line">
              {sorted.map((a) => (
                <Link key={a.id} href={`/results/?id=${a.id}`} className="flex flex-wrap items-center gap-3 px-6 py-3 hover:bg-soft">
                  <span className="min-w-0 flex-1 truncate font-semibold">{tTitle(a.title)}</span>
                  <Pill>{a.kind}</Pill>
                  <span className="w-28 text-[14px] text-ink-2">{a.totalScore !== null ? t("{n} est.", { n: a.totalScore }) : t("{c}/{t} correct", { c: a.correct, t: a.total })}</span>
                  <span className="w-32 text-right text-[13px] text-muted">{new Date(a.completedAt).toLocaleDateString()}</span>
                </Link>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
