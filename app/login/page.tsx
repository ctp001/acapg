"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { AuthLayout, Field, FormError, GoogleButton } from "@/components/shell/AuthLayout";
import { Button } from "@/components/ui/ui";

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
      title="Welcome back"
      subtitle="Log in to continue your SAT prep."
      footer={<>New here? <Link href="/signup/" className="font-semibold text-navy hover:underline">Create an account</Link></>}
    >
      <form
        className="space-y-4"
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
            <div className="flex items-center gap-3 text-[12px] font-semibold text-faint"><span className="h-px flex-1 bg-line" />OR<span className="h-px flex-1 bg-line" /></div>
          </>
        )}
        <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="current-password" />
        <div className="flex justify-end">
          <Link href="/forgot/" className="text-[13px] font-semibold text-navy hover:underline">Forgot password?</Link>
        </div>
        <FormError message={error} />
        <Button type="submit" disabled={busy} className="h-12 w-full text-[15px]">{busy ? "Logging in…" : "Log in"}</Button>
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
