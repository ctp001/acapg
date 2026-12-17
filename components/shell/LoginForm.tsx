"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { AuthSubmit, Field, FormError, GoogleButton, OrDivider } from "./AuthCard";
import { t } from "@/lib/i18n";

export const LOGIN_TITLE = "Welcome back";
export const LOGIN_SUBTITLE = "Log in to continue your SAT prep.";

/** Email/Google sign-in; goes to `next` as soon as a profile exists. */
export function LoginForm({ next }: { next: string }) {
  const { signIn, signInWithGoogle, profile, loading, demo } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && profile) router.replace(next);
  }, [loading, profile, next, router]);

  return (
    <form
      className="space-y-3"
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
        <Link href="/forgot/" className="text-[14px] font-bold text-navy hover:underline">{t("Forgot password?")}</Link>
      </div>
      <FormError message={error} />
      <AuthSubmit busy={busy}>{busy ? t("Logging in…") : t("Log in")}</AuthSubmit>
    </form>
  );
}

export function LoginFooter() {
  return <>{t("New here?")} <Link href="/signup/" className="font-bold text-navy hover:underline">{t("Create an account")}</Link></>;
}
