"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { AuthSubmit, Field, FormError, GoogleButton, OrDivider } from "./AuthCard";
import { t } from "@/lib/i18n";
import { DauSon, useVaoThuPhong } from "./VaoThuPhong";

export const LOGIN_TITLE = "Welcome back";

/** Error that Supabase/Google sends back in the URL after a failed sign-in (…#error_description=…). */
export function authErrorFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.replace(/^#/, ""));
  const msg = h.get("error_description") || q.get("error_description") || h.get("error") || q.get("error");
  return msg ? msg.replace(/\+/g, " ") : null;
}
export const LOGIN_SUBTITLE = "Log in to continue your SAT prep.";

/** Email/Google sign-in; goes to `next` as soon as a profile exists. */
export function LoginForm({ next }: { next: string }) {
  const { signIn, signInWithGoogle, demo } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { const e = authErrorFromUrl(); if (e) setError(e); }, []);
  const { justIn, formRef, stamped } = useVaoThuPhong(next);

  return (
    <>
    {stamped && <DauSon />}
    <form
      ref={formRef}
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        try {
          justIn.current = true;
          await signIn(email.trim(), password);
        } catch (err) {
          justIn.current = false;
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
    </>
  );
}

export function LoginFooter() {
  return <>{t("New here?")} <Link href="/signup/" className="font-bold text-navy hover:underline">{t("Create an account")}</Link></>;
}
