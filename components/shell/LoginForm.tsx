"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { AuthSubmit, Field, FormError, GoogleButton, OrDivider } from "./AuthCard";
import { t } from "@/lib/i18n";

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
  const { signIn, signInWithGoogle, profile, loading, demo } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stamped, setStamped] = useState(false);
  useEffect(() => { const e = authErrorFromUrl(); if (e) setError(e); }, []);
  const justIn = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (loading || !profile) return;
    // vừa đăng nhập trong thẻ này: đóng ấn son, cuộn giấy lại rồi mới vào thư phòng
    if (justIn.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStamped(true);
      formRef.current?.closest(".au-khung")?.classList.add("au-mung");
      const roll = setTimeout(() => {
        const c = formRef.current?.closest<HTMLElement>(".au-cuon");
        if (c) { c.style.setProperty("--au-h", `${c.offsetHeight}px`); c.classList.add("au-cuon--lai"); }
      }, 1050);
      const go = setTimeout(() => router.replace(next), 1750);
      return () => { clearTimeout(roll); clearTimeout(go); };
    }
    router.replace(next);
  }, [loading, profile, next, router]);

  return (
    <>
    {stamped && (
      <div className="au-dong-an" aria-live="polite">
        <span className="au-dong-an-muc" aria-hidden />
        <span className="au-dong-an-dau" lang="vi-Hani">學</span>
        <span className="sr-only">{t("Logged in")}</span>
      </div>
    )}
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
