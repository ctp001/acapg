"use client";

import { Landmark } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, PageTitle, cn } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

const STEPS = [
  { id: "list", group: "Research", text: "Build a balanced list of reach, target and likely colleges" },
  { id: "ranges", group: "Research", text: "Look up each college’s published middle-50% SAT range on its admissions website" },
  { id: "policy", group: "Research", text: "Check each college’s testing policy (required, optional, or test-blind)" },
  { id: "register", group: "Testing", text: "Register for an SAT date at least 5 weeks in advance" },
  { id: "send", group: "Testing", text: "Decide which scores to send and to which colleges" },
  { id: "essay", group: "Application", text: "Draft your personal essay" },
  { id: "recs", group: "Application", text: "Ask two teachers for recommendation letters" },
  { id: "activities", group: "Application", text: "Write your activities list" },
  { id: "aid", group: "Financial aid", text: "Complete financial aid forms required by your colleges" },
  { id: "deadlines", group: "Financial aid", text: "Put every application and aid deadline on a calendar" },
];

export default function CollegePage() {
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => {
    try { setDone(new Set(JSON.parse(localStorage.getItem("sp.college") ?? "[]") as string[])); } catch { /* ignore */ }
  }, []);
  const toggle = (id: string) => {
    const n = new Set(done);
    if (n.has(id)) n.delete(id); else n.add(id);
    setDone(n);
    try { localStorage.setItem("sp.college", JSON.stringify([...n])); } catch { /* ignore */ }
  };
  const groups = [...new Set(STEPS.map((s) => s.group))];
  return (
    <div>
      <PageTitle title={t("College admissions")} subtitle={t("A checklist to keep your applications on track.")} icon={<Landmark size={22} />} />
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((g) => (
          <Card key={g} className="p-5">
            <div className="mb-3 text-[17px] font-bold">{t(g)}</div>
            {STEPS.filter((s) => s.group === g).map((s) => (
              <label key={s.id} className="flex cursor-pointer items-start gap-3 py-2">
                <input type="checkbox" checked={done.has(s.id)} onChange={() => toggle(s.id)} className="mt-1 h-4 w-4 accent-[#b91c2c]" />
                <span className={cn("text-[15px]", done.has(s.id) && "text-muted line-through")}>{t(s.text)}</span>
              </label>
            ))}
          </Card>
        ))}
      </div>
    </div>
  );
}
