"use client";

import { ArrowRight, ClipboardCheck, Infinity as InfinityIcon, ListChecks } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/data/auth";
import { useUserData } from "@/lib/data/store";
import { fullTests, weeklyPlan } from "@/lib/stats";
import { Card, ProgressBar } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

export default function HomePage() {
  const { profile } = useAuth();
  const { attempts, vocab } = useUserData();
  const plan = weeklyPlan(attempts, vocab);
  const latest = fullTests(attempts).at(-1);
  const nextStep = plan.find((s) => !s.done);
  return (
    <div className="space-y-6">
      <h1 className="text-[30px] font-bold tracking-tight">{t("Hi {name} 👋", { name: profile?.fullName.split(" ")[0] || "" })}</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6 md:col-span-2">
          <div className="text-[14px] font-semibold text-muted">{t("This week")}</div>
          <div className="mt-1 text-[22px] font-bold">{t("{n} of 5 study-plan steps done", { n: plan.filter((s) => s.done).length })}</div>
          <div className="mt-3"><ProgressBar value={plan.filter((s) => s.done).length / 5} /></div>
          {nextStep && (
            <Link href={nextStep.href} className="mt-5 flex items-center justify-between rounded-xl bg-soft px-4 py-3 hover:bg-[#f7e6e7]">
              <div><div className="text-[13px] text-muted">{t("Up next")}</div><div className="font-semibold">{t(nextStep.title)}</div></div>
              <ArrowRight size={18} />
            </Link>
          )}
        </Card>
        <Card className="border-navy !bg-navy p-6 text-white">
          <div className="text-[14px] font-semibold text-white/80">{t("Latest estimated score")}</div>
          <div className="mt-3 text-[44px] font-bold">{latest?.totalScore ?? "—"}</div>
          <div className="text-[14px] text-white/70">{latest ? latest.title : t("Take a full test to see your score")}</div>
          {profile?.targetScore && <div className="mt-3 text-[14px] text-white/85">{t("Target: {n}", { n: profile.targetScore })}</div>}
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { href: "/sat/practice-tests/", icon: ClipboardCheck, t: "Full practice test", d: "Timed, 98 questions" },
          { href: "/sat/problem-sets/", icon: ListChecks, t: "Problem sets", d: "Targeted by domain" },
          { href: "/sat/continuous-practice/", icon: InfinityIcon, t: "Continuous practice", d: "Mixed, one at a time" },
        ].map(({ href, icon: Icon, t: title, d }) => (
          <Link key={href} href={href}><Card className="h-full p-5 hover:bg-soft"><Icon className="text-navy" size={22} /><div className="mt-3 font-bold">{t(title)}</div><div className="text-[14px] text-muted">{t(d)}</div></Card></Link>
        ))}
      </div>
    </div>
  );
}
