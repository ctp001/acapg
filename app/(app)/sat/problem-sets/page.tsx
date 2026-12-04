"use client";

import { ListChecks } from "lucide-react";
import Link from "next/link";
import { DOMAINS } from "@/lib/content";
import { SET_LEVEL_LABEL, setQuestions, type SetLevel } from "@/lib/session";
import { useUserData } from "@/lib/data/store";
import { Card, PageTitle, ProgressBar } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

const LEVELS: SetLevel[] = ["foundation", "challenge", "mixed"];

export default function ProblemSetsPage() {
  const { attempts } = useUserData();
  const bestFor = (ref: string) => {
    const a = attempts.filter((x) => x.refId === ref);
    return a.length ? Math.max(...a.map((x) => x.correct / x.total)) : null;
  };
  return (
    <div>
      <PageTitle title={t("Problem sets")} subtitle={t("Untimed practice by domain with instant explanations.")} icon={<ListChecks size={22} />} />
      {(["rw", "math"] as const).map((section) => (
        <div key={section} className="mb-8">
          <h2 className={`mb-3 text-[18px] font-bold ${section === "rw" ? "text-rw" : "text-math"}`}>{t(section === "rw" ? "Reading & Writing" : "Math")}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {DOMAINS.filter((d) => d.section === section).map((d) => (
              <Card key={d.id} className="p-5">
                <div className="text-[17px] font-bold">{d.label}</div>
                <div className="mt-0.5 text-[13px] text-muted">{t(d.description)}</div>
                <div className="mt-4 space-y-2">
                  {LEVELS.map((lvl) => {
                    const ref = `set:${d.id}:${lvl}`;
                    const b = bestFor(ref);
                    return (
                      <Link key={lvl} href={`/test/?set=${d.id}:${lvl}`} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5 hover:bg-soft">
                        <div className="w-28 text-[14px] font-semibold">{t(SET_LEVEL_LABEL[lvl])}</div>
                        <div className="text-[13px] text-muted">{t("{n} questions", { n: setQuestions(d.id, lvl).length })}</div>
                        <div className="ml-auto w-28">{b === null ? <span className="text-[13px] text-faint">{t("Not started")}</span> : <><ProgressBar value={b} tone={section} /><div className="mt-1 text-right text-[12px] text-muted">{t("Best {n}%", { n: Math.round(b * 100) })}</div></>}</div>
                      </Link>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
