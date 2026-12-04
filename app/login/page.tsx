"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { AuthLayout, AuthSubmit, Field, FormError, GoogleButton, OrDivider } from "@/components/shell/AuthLayout";
import { t } from "@/lib/i18n";

function LoginForm() {
  const { signIn, signInWithGoogle, profile, loading, demo } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/sat/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && profile) router.replace(next);
  }, [loading, profile, next, router]);

  return (
    <AuthLayout
      title={t("Welcome back")}
      subtitle={t("Log in to continue your SAT prep.")}
      footer={<>{t("New here?")} <Link href="/signup/" className="font-medium text-[#e11d48] hover:underline">{t("Create an account")}</Link></>}
    >
      <form
        className="space-y-3.5"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          try {
            await signIn(email.trim(), password);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Could not log in.");
          } finally {
            setBusy(false);
          }
        }}
      >
        {!demo && (
          <>
            <GoogleButton onClick={() => signInWithGoogle().catch((e: Error) => setError(e.message))} />
            <OrDivider />
          </>
        )}
        <Field label={t("Email")} type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Field label={t("Password")} type="password" value={password} onChange={setPassword} autoComplete="current-password" />
        <div className="flex justify-end">
          <Link href="/forgot/" className="text-[14px] text-[#e11d48] hover:underline">{t("Forgot password?")}</Link>
        </div>
        <FormError message={error} />
        <AuthSubmit busy={busy}>{busy ? t("Logging in…") : t("Log in")}</AuthSubmit>
      </form>
    </AuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
