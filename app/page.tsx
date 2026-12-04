"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/data/auth";

export default function Index() {
  const { loading, profile } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!loading) router.replace(profile ? "/sat/" : "/login/");
  }, [loading, profile, router]);
  return <div className="flex h-dvh items-center justify-center text-muted"><Loader2 className="animate-spin" /></div>;
}
