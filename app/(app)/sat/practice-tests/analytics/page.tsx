"use client";

import { BarChart3 } from "lucide-react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useUserData } from "@/lib/data/store";
import { domainStats, missedQuestions } from "@/lib/stats";
import { QUESTION_MAP } from "@/lib/content";
import { Card, EmptyState, LinkButton, PageTitle, Pill } from "@/components/ui/ui";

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
      <PageTitle title="Analytics" subtitle="Accuracy by domain, pacing, and every attempt you’ve made." icon={<BarChart3 size={22} />} />
      {answered === 0 ? (
        <EmptyState icon={<BarChart3 size={28} />} title="No data yet" body="Complete a test, module or problem set to see your strengths and weaknesses." action={<LinkButton href="/sat/practice-tests/">Start practicing</LinkButton>} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-5"><div className="text-[14px] text-muted">Questions answered</div><div className="mt-1 text-[30px] font-bold">{answered}</div></Card>
            <Card className="p-5"><div className="text-[14px] text-muted">Avg. time · Reading &amp; Writing</div><div className="mt-1 text-[30px] font-bold">{avgTime("rw") ?? "—"}<span className="text-[15px] text-muted"> s/question</span></div><div className="text-[12px] text-faint">Test-day pace ≈ 71 s</div></Card>
            <Card className="p-5"><div className="text-[14px] text-muted">Avg. time · Math</div><div className="mt-1 text-[30px] font-bold">{avgTime("math") ?? "—"}<span className="text-[15px] text-muted"> s/question</span></div><div className="text-[12px] text-faint">Test-day pace ≈ 95 s</div></Card>
          </div>
          <Card className="p-6">
            <h2 className="text-[19px] font-bold">Accuracy by domain</h2>
            <p className="text-[14px] text-muted">Percent correct across all attempts (hover for question counts).</p>
            <div className="mt-4 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 8, right: 8, bottom: 40, left: 0 }}>
                  <CartesianGrid stroke="#eeedf4" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "#6f6d88", fontSize: 11 }} interval={0} angle={-20} textAnchor="end" tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#6f6d88", fontSize: 12 }} tickFormatter={(v) => `${v}%`} tickLine={false} axisLine={false} width={44} />
                  <Tooltip formatter={(v, _n, p) => [`${v}% (${(p.payload as { n: number }).n} questions)`, "Accuracy"]} contentStyle={{ borderRadius: 12, border: "1px solid #e9e7f1", fontSize: 13 }} />
                  <Bar dataKey="pct" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                    {data.map((d) => <Cell key={d.name} fill={d.section === "rw" ? "#3d64e3" : "#7c45e6"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
          {missed.length > 0 && (
            <Card className="flex flex-wrap items-center gap-4 p-6">
              <div><div className="text-[17px] font-bold">{missed.length} questions to revisit</div><div className="text-[14px] text-muted">Your most recent answer to these was incorrect.</div></div>
              <LinkButton className="ml-auto" href="/test/?missed=1">Practice missed questions</LinkButton>
            </Card>
          )}
          <Card className="overflow-hidden">
            <div className="border-b border-line px-6 py-4 text-[19px] font-bold">All attempts</div>
            <div className="divide-y divide-line">
              {sorted.map((a) => (
                <Link key={a.id} href={`/results/?id=${a.id}`} className="flex flex-wrap items-center gap-3 px-6 py-3 hover:bg-soft">
                  <span className="min-w-0 flex-1 truncate font-semibold">{a.title}</span>
                  <Pill>{a.kind}</Pill>
                  <span className="w-28 text-[14px] text-ink-2">{a.totalScore !== null ? `${a.totalScore} est.` : `${a.correct}/${a.total} correct`}</span>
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
