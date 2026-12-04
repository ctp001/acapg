"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { AuthLayout, AuthSubmit, Field, FormError } from "@/components/shell/AuthLayout";
import { t } from "@/lib/i18n";

export default function ForgotPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  return (
    <AuthLayout
      title={t("Reset your password")}
      subtitle={done ? t("If an account exists for {email}, a reset link is on its way.", { email }) : "Enter your email and we’ll send you a reset link."}
      footer={<Link href="/login/" className="font-medium text-[#e11d48] hover:underline">{t("Back to log in")}</Link>}
    >
      {!done && (
        <form
          className="space-y-3.5"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError(null);
            try {
              await resetPassword(email.trim());
              setDone(true);
            } catch (err) {
              setError(err instanceof Error ? err.message : "Could not send the email.");
            } finally {
              setBusy(false);
            }
          }}
        >
          <Field label={t("Email")} type="email" value={email} onChange={setEmail} autoComplete="email" />
          <FormError message={error} />
          <AuthSubmit busy={busy}>{busy ? t("Sending…") : t("Send reset link")}</AuthSubmit>
        </form>
      )}
    </AuthLayout>
  );
}
