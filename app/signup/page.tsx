"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MailCheck } from "lucide-react";
import { useAuth } from "@/lib/data/auth";
import { AuthLayout, AuthSubmit, Field, FormError, GoogleButton, OrDivider } from "@/components/shell/AuthLayout";
import { t } from "@/lib/i18n";

export default function SignupPage() {
  const { signUp, signInWithGoogle, profile, loading, demo } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!loading && profile) router.replace("/sat/");
  }, [loading, profile, router]);

  if (sent) {
    return (
      <AuthLayout title={t("Check your email")} subtitle={t("We sent a confirmation link to {email}.", { email })} footer={<Link href="/login/" className="font-medium text-[#e11d48] hover:underline">{t("Back to log in")}</Link>}>
        <div className="flex items-center gap-3 rounded-2xl bg-[#f5f5f7] p-4 text-[14px] text-[#424245]"><MailCheck className="shrink-0 text-[#e11d48]" /> {t("Open the link in that email to activate your account, then log in.")}</div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={t("Create your account")}
      subtitle={t("Free practice tests, problem sets and progress tracking.")}
      footer={<>{t("Already have an account?")} <Link href="/login/" className="font-medium text-[#e11d48] hover:underline">{t("Log in")}</Link></>}
    >
      <form
        className="space-y-3.5"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          try {
            const { needsConfirmation } = await signUp(name.trim(), email.trim(), password);
            if (needsConfirmation) setSent(true);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Could not create the account.");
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
        <Field label={t("Full name")} value={name} onChange={setName} autoComplete="name" />
        <Field label={t("Email")} type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Field label={t("Password")} type="password" value={password} onChange={setPassword} autoComplete="new-password" placeholder={t("At least 8 characters")} />
        <FormError message={error} />
        <AuthSubmit busy={busy}>{busy ? t("Creating account…") : t("Create account")}</AuthSubmit>
      </form>
    </AuthLayout>
  );
}
