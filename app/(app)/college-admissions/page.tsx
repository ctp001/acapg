"use client";

import { ExternalLink, Landmark } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, PageTitle, cn } from "@/components/ui/ui";
import { REGIONS, type L } from "@/lib/content/admissions";
import { t, useLang } from "@/lib/i18n";

const KEY_REGION = "acapg.college.region";
const KEY_DONE = "acapg.college.done";

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}

export default function CollegePage() {
  const lang = useLang((s) => s.lang);
  const tx = (l: L) => (lang === "vi" ? l.vi : l.en);
  const [regionId, setRegionId] = useState("us");
  const [done, setDone] = useState<Set<string>>(new Set());

  useEffect(() => {
    setRegionId(load(KEY_REGION, "us"));
    setDone(new Set(load<string[]>(KEY_DONE, [])));
  }, []);

  const region = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];
  const pick = (id: string) => { setRegionId(id); save(KEY_REGION, id); };
  const toggle = (id: string) => {
    const n = new Set(done);
    if (n.has(id)) n.delete(id); else n.add(id);
    setDone(n);
    save(KEY_DONE, [...n]);
  };
  const all = region.groups.flatMap((g) => g.steps.map((s) => `${region.id}:${s.id}`));
  const finished = all.filter((k) => done.has(k)).length;

  return (
    <div>
      <PageTitle title={t("College admissions")} subtitle={t("Choose where you are applying to get the matching checklist.")} icon={<Landmark size={22} />} />

      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {REGIONS.map((r) => (
          <button
            key={r.id}
            role="tab"
            aria-selected={r.id === region.id}
            onClick={() => pick(r.id)}
            className={cn(
              "flex items-center gap-2 rounded-full border px-4 py-2 text-[15px] font-semibold transition-colors",
              r.id === region.id ? "border-navy bg-navy text-white" : "border-line bg-white hover:bg-soft",
            )}
          >
            <span aria-hidden>{r.flag}</span>
            {tx(r.name)}
          </button>
        ))}
      </div>

      <Card className="mb-4 p-5">
        <div className="flex flex-wrap items-start gap-4">
          <p className="min-w-0 flex-1 text-[15px] leading-relaxed text-ink-2">{tx(region.intro)}</p>
          <div className="text-right">
            <div className="text-[22px] font-bold">{finished}/{all.length}</div>
            <div className="text-[13px] text-muted">{t("steps done")}</div>
          </div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-soft">
          <div className="h-full rounded-full bg-navy transition-all" style={{ width: `${all.length ? (finished / all.length) * 100 : 0}%` }} />
        </div>
      </Card>

      {region.dates && (
        <Card className="mb-4 p-5">
          <div className="mb-3 text-[17px] font-bold">{t("Key dates for autumn 2027 entry")}</div>
          <div className="grid gap-2 sm:grid-cols-2">
            {region.dates.map((d, i) => (
              <div key={i} className="flex gap-3 rounded-xl bg-soft px-3.5 py-2.5">
                <div className="w-[130px] shrink-0 text-[14px] font-semibold text-navy">{tx(d.when)}</div>
                <div className="text-[14px] text-ink-2">{tx(d.what)}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] text-muted">{t("Each university can set its own dates. Always confirm on its admissions website.")}</p>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {region.groups.map((g) => (
          <Card key={g.title.en} className="p-5">
            <div className="mb-3 text-[17px] font-bold">{tx(g.title)}</div>
            {g.steps.map((s) => {
              const k = `${region.id}:${s.id}`;
              return (
                <label key={k} className="flex cursor-pointer items-start gap-3 py-2">
                  <input type="checkbox" checked={done.has(k)} onChange={() => toggle(k)} className="mt-1 h-4 w-4 shrink-0 accent-[#b91c2c]" />
                  <span>
                    <span className={cn("text-[15px]", done.has(k) && "text-muted line-through")}>{tx(s.text)}</span>
                    {s.note && <span className="mt-0.5 block text-[13px] text-muted">{tx(s.note)}</span>}
                  </span>
                </label>
              );
            })}
          </Card>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-[14px]">
        <span className="text-muted">{t("Official websites:")}</span>
        {region.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-navy hover:underline">
            {l.label} <ExternalLink size={13} />
          </a>
        ))}
      </div>
    </div>
  );
}
