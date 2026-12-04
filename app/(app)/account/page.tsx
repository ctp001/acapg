"use client";

import { CircleUserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { Button, Card, PageTitle } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

export default function AccountPage() {
  const { profile, updateProfile, demo } = useAuth();
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [date, setDate] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    if (!profile) return;
    setName(profile.fullName);
    setTarget(profile.targetScore ? String(profile.targetScore) : "");
    setDate(profile.testDate ?? "");
  }, [profile]);

  const input = "h-11 w-full rounded-xl border border-line px-3 text-[15px] outline-none focus:border-navy/50";
  return (
    <div className="max-w-2xl">
      <PageTitle title={t("Account")} subtitle={profile?.email} icon={<CircleUserRound size={22} />} />
      <Card className="p-6">
        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            setMsg(null);
            const ts = target ? Number(target) : null;
            if (ts !== null && (!Number.isFinite(ts) || ts < 400 || ts > 1600)) {
              setMsg(t("Target score must be between 400 and 1600."));
              return;
            }
            try {
              await updateProfile({ fullName: name.trim(), targetScore: ts, testDate: date || null });
              setMsg(t("Saved."));
            } catch (err) {
              setMsg(err instanceof Error ? err.message : "Could not save.");
            }
          }}
        >
          <label className="block"><span className="mb-1 block text-[14px] font-semibold text-ink-2">{t("Full name")}</span><input className={input} value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label className="block"><span className="mb-1 block text-[14px] font-semibold text-ink-2">{t("Target score")}</span><input className={input} inputMode="numeric" placeholder={t("e.g. 1400")} value={target} onChange={(e) => setTarget(e.target.value)} /></label>
          <label className="block"><span className="mb-1 block text-[14px] font-semibold text-ink-2">{t("Test date")}</span><input className={input} type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
          <div className="flex items-center gap-3"><Button type="submit">{t("Save changes")}</Button>{msg && <span className="text-[14px] text-muted">{msg}</span>}</div>
        </form>
      </Card>
      <Card className="mt-4 p-6 text-[14px] text-muted">
        {t(demo ? "Demo mode: your account and progress are stored only in this browser." : "Your progress is stored securely in your account and syncs across devices.")}
      </Card>
    </div>
  );
}
