"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AuthLayout } from "@/components/shell/AuthLayout";
import { LOGIN_SUBTITLE, LOGIN_TITLE, LoginFooter, LoginForm } from "@/components/shell/LoginForm";
import { t } from "@/lib/i18n";

function LoginInner() {
  const params = useSearchParams();
  const next = params.get("next") || "/home/";
  return (
    <AuthLayout title={t(LOGIN_TITLE)} subtitle={t(LOGIN_SUBTITLE)} footer={<LoginFooter />}>
      <LoginForm next={next} />
    </AuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginInner />
    </Suspense>
  );
}
