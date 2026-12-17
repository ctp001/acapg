"use client";

import { ClipboardList, Clock, Play } from "lucide-react";
import Link from "next/link";
import { PRACTICE_TESTS } from "@/lib/content";
import { allModulesOf } from "@/lib/content/define";
import { useUserData } from "@/lib/data/store";
import { fullTests } from "@/lib/stats";
import { Card, LinkButton, PageTitle, Pill } from "@/components/ui/ui";
import { t, tTitle } from "@/lib/i18n";
import { bienAnh } from "@/components/thu-phong/anh";
import "@/components/thu-phong/thu-phong.css";

export default function PracticeTestsPage() {
  const { attempts } = useUserData();
  const done = fullTests(attempts);
  return (
    <div>
      <PageTitle title={t("Practice tests")} subtitle={t("Full-length, timed digital SAT practice with estimated scores.")} icon={<ClipboardList size={22} />} />
      <div className="space-y-4">
        {PRACTICE_TESTS.map((test) => {
          const mine = done.filter((a) => a.refId === test.id);
          const last = mine.at(-1);
          const adaptive = test.routing.threshold > 0;
          const taken = [test.sections.rw.m1, test.sections.rw.harder, test.sections.math.m1, test.sections.math.harder];
          const minutes = taken.reduce((s, m) => s + m.minutes, 0);
          const count = taken.reduce((s, m) => s + m.questionIds.length, 0);
          const modules = adaptive ? allModulesOf(test) : allModulesOf(test).filter((m) => m.stage !== "m2-easier");
          return (
            <div key={test.id} className="tpa-bang p-6" style={bienAnh({ "--tpa-anh-go": "go.webp" })}>
              <div className="flex flex-wrap items-start gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2"><h2 className="text-[20px] font-bold">{tTitle(test.title)}</h2>{last && <Pill tone="good">{t("Completed {n}×", { n: mine.length })}</Pill>}</div>
                  <p className="mt-1 text-[15px] text-muted">{t(test.description)}</p>
                  <div className="mt-3 flex items-center gap-1.5 text-[14px] text-ink-2"><Clock size={15} /> {t("{h} h {m} min · {n} questions", { h: Math.floor(minutes / 60), m: minutes % 60, n: count })}, {t(adaptive ? "adaptive Module 2" : "same Module 2 for everyone")}</div>
                  {adaptive && <p className="mt-2 max-w-2xl text-[13px] text-muted">{t("Answer at least {p}% of Module 1 correctly to get the harder Module 2, which can reach 800. The easier Module 2 tops out around {cap}, as on the real test.", { p: Math.round(test.routing.threshold * 100), cap: test.routing.easierCap })}</p>}
                </div>
                <div className="ml-auto flex gap-2">
                  {last && <LinkButton variant="secondary" href={`/results/?id=${last.id}`}>{t("Last result: {n}", { n: last.totalScore ?? "—" })}</LinkButton>}
                  <LinkButton href={`/test/?test=${test.id}`}><Play size={15} fill="currentColor" /> {t("Start test")}</LinkButton>
                </div>
              </div>
              <div className={`mt-5 grid gap-2 sm:grid-cols-2 ${adaptive ? "lg:grid-cols-3" : ""}`}>
                {modules.map((m) => (
                  <Link key={m.id} href={`/test/?module=${m.id}`} className="tpa-quyen" data-mon={m.section}>
                    <span className="tpa-quyen-mon">{t(m.section === "rw" ? "Reading & Writing" : "Math")}</span>
                    <span className="tpa-quyen-ten">{t(m.title.split(" · ")[1])}</span>
                    <span className="tpa-quyen-phu">{t("{m} min · {n} questions", { m: m.minutes, n: m.questionIds.length })}</span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
        <Card className="p-6">
          <div className="text-[15px] font-bold">{t("More tests coming")}</div>
          <p className="mt-1 text-[14px] text-muted">{t("New tests appear here automatically.")}</p>
        </Card>
      </div>
    </div>
  );
}
