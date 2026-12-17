"use client";

import { Clock, Layers, Play } from "lucide-react";
import Link from "next/link";
import { LISTED_MODULES } from "@/lib/content";
import { useUserData } from "@/lib/data/store";
import { LinkButton, PageTitle } from "@/components/ui/ui";
import { t, tTitle } from "@/lib/i18n";
import "@/components/thu-phong/thu-phong.css";

export default function ModulesPage() {
  const { attempts } = useUserData();
  return (
    <div>
      <PageTitle title={t("Practice modules")} subtitle={t("Take a single timed module when you don’t have time for a full test.")} icon={<Layers size={22} />} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {LISTED_MODULES.map((m) => {
          const mine = attempts.filter((a) => a.kind === "module" && a.refId === m.id);
          const last = mine.at(-1);
          return (
            <div key={m.id} className="tpa-quyen tpa-quyen--lon" data-mon={m.section}>
              <span className="tpa-quyen-mon">{t(m.section === "rw" ? "Reading & Writing" : "Math")}</span>
              <h2 className="tpa-quyen-ten">{tTitle(m.testTitle)}, {t(m.title.split(" · ")[1])}</h2>
              <span className="tpa-quyen-phu flex items-center gap-1.5"><Clock size={14} /> {t("{m} min · {n} questions", { m: m.minutes, n: m.questionIds.length })}</span>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <LinkButton href={`/test/?module=${m.id}`}><Play size={14} fill="currentColor" /> {t(last ? "Retake" : "Start")}</LinkButton>
                {last && <Link href={`/results/?id=${last.id}`} className="text-[14px] font-semibold text-navy hover:underline">{t("Last: {c}/{t} correct", { c: last.correct, t: last.total })}</Link>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
