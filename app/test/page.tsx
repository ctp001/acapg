"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/data/auth";
import { useUserData } from "@/lib/data/store";
import { resolveSession } from "@/lib/session";
import { missedQuestions } from "@/lib/stats";
import { Runner } from "@/components/test/Runner";
import { t } from "@/lib/i18n";

function TestInner() {
  const params = useSearchParams();
  const router = useRouter();
  const { loading, profile } = useAuth();
  const { load, loaded, saved, attempts } = useUserData();

  useEffect(() => {
    if (!loading && !profile) router.replace(`/login/?next=${encodeURIComponent(`/test/?${params.toString()}`)}`);
    if (profile) void load(profile.id);
  }, [loading, profile, router, params, load]);

  const spec = useMemo(
    () => (loaded ? resolveSession(new URLSearchParams(params.toString()), [...saved], missedQuestions(attempts).map((q) => q.id)) : null),
    // Resolve once when data is loaded so the question list stays stable during the session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [loaded, params],
  );

  if (loading || !profile || !loaded) return <div className="flex h-dvh items-center justify-center text-muted"><Loader2 className="animate-spin" /></div>;
  if (!spec) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-3 text-center">
        <div className="text-[20px] font-bold">{t("Nothing to practice here")}</div>
        <p className="text-muted">{t("This session has no questions — for example, you have no saved or missed questions yet.")}</p>
        <Link href="/sat/" className="font-semibold text-navy underline">{t("Back to overview")}</Link>
      </div>
    );
  }
  return <Runner spec={spec} />;
}

export default function TestPage() {
  return (
    <Suspense>
      <TestInner />
    </Suspense>
  );
}
