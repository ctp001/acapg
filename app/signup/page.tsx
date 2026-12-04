"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MailCheck } from "lucide-react";
import { useAuth } from "@/lib/data/auth";
import { AuthLayout, Field, FormError, GoogleButton } from "@/components/shell/AuthLayout";
import { Button } from "@/components/ui/ui";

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
      <AuthLayout title="Check your email" subtitle={`We sent a confirmation link to ${email}.`} footer={<Link href="/login/" className="font-semibold text-navy hover:underline">Back to log in</Link>}>
        <div className="flex items-center gap-3 rounded-xl bg-soft p-4 text-[14px] text-ink-2"><MailCheck className="text-navy" /> Open the link in that email to activate your account, then log in.</div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Free practice tests, problem sets and progress tracking."
      footer={<>Already have an account? <Link href="/login/" className="font-semibold text-navy hover:underline">Log in</Link></>}
    >
      <form
        className="space-y-4"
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
            <div className="flex items-center gap-3 text-[12px] font-semibold text-faint"><span className="h-px flex-1 bg-line" />OR<span className="h-px flex-1 bg-line" /></div>
          </>
        )}
        <Field label="Full name" value={name} onChange={setName} autoComplete="name" />
        <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="new-password" placeholder="At least 8 characters" />
        <FormError message={error} />
        <Button type="submit" disabled={busy} className="h-12 w-full text-[15px]">{busy ? "Creating account…" : "Create account"}</Button>
      </form>
    </AuthLayout>
  );
}
