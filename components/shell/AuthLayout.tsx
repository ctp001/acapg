"use client";

import type { ReactNode } from "react";
import { Opening } from "@/components/opening/Opening";
import { AuthCard } from "./AuthCard";

export { AuthCard, AuthSubmit, Field, FormError, GoogleButton, OrDivider } from "./AuthCard";

/* Log in, sign up and password reset all open over the study-room scene of the opening page. */
export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return <Opening panel={<AuthCard title={title} subtitle={subtitle} footer={footer}>{children}</AuthCard>} />;
}
