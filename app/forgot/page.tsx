"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { AuthLayout, Field, FormError } from "@/components/shell/AuthLayout";
import { Button } from "@/components/ui/ui";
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
      footer={<Link href="/login/" className="font-semibold text-navy hover:underline">{t("Back to log in")}</Link>}
    >
      {!done && (
        <form
          className="space-y-4"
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
          <Button type="submit" disabled={busy} className="h-12 w-full text-[15px]">{busy ? t("Sending…") : t("Send reset link")}</Button>
        </form>
      )}
    </AuthLayout>
  );
}
