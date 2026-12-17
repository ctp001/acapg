"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Profile } from "../types";
import { isDemoMode, supabase } from "./supabase";
import { repo } from "./repo";

interface AuthState {
  loading: boolean;
  profile: Profile | null;
  demo: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (fullName: string, email: string, password: string) => Promise<{ needsConfirmation: boolean }>;
  signInWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (patch: Partial<Omit<Profile, "id" | "email">>) => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);
const siteUrl = (path: string) => `${location.origin}${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

/* Demo accounts live only in this browser; passwords are hashed so they are not stored in plain text. */
async function hash(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`scorepath:${s}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
type DemoUsers = Record<string, { profile: Profile; password: string }>;
const demoUsers = (): DemoUsers => {
  try {
    return JSON.parse(localStorage.getItem("sp.demo.users") ?? "{}") as DemoUsers;
  } catch {
    return {};
  }
};

async function loadSupabaseProfile(userId: string, email: string, fallbackName: string): Promise<Profile> {
  const { data } = await supabase!.from("profiles").select("full_name,target_score,test_date").eq("id", userId).maybeSingle();
  return {
    id: userId,
    email,
    fullName: (data?.full_name as string | undefined) ?? fallbackName,
    targetScore: (data?.target_score as number | null | undefined) ?? null,
    testDate: (data?.test_date as string | null | undefined) ?? null,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    if (isDemoMode) {
      const email = localStorage.getItem("sp.demo.session");
      setProfile(email ? demoUsers()[email]?.profile ?? null : null);
      setLoading(false);
      return;
    }
    const sync = async (user: { id: string; email?: string; user_metadata?: Record<string, unknown> } | null) => {
      if (!user) {
        setProfile(null);
      } else {
        const name = (user.user_metadata?.full_name as string) || (user.user_metadata?.name as string) || user.email?.split("@")[0] || "Student";
        setProfile(await loadSupabaseProfile(user.id, user.email ?? "", name));
      }
      setLoading(false);
    };
    void supabase!.auth.getSession().then(({ data }) => sync(data.session?.user ?? null));
    const { data: sub } = supabase!.auth.onAuthStateChange((_e, session) => void sync(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (isDemoMode) {
      const u = demoUsers()[email.toLowerCase()];
      if (!u || u.password !== (await hash(password))) throw new Error("Incorrect email or password.");
      localStorage.setItem("sp.demo.session", email.toLowerCase());
      setProfile(u.profile);
      return;
    }
    const { error } = await supabase!.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message === "Invalid login credentials" ? "Incorrect email or password." : error.message);
  }, []);

  const signUp = useCallback(async (fullName: string, email: string, password: string) => {
    if (password.length < 8) throw new Error("Password must be at least 8 characters.");
    if (isDemoMode) {
      const users = demoUsers();
      const key = email.toLowerCase();
      if (users[key]) throw new Error("An account with this email already exists.");
      const p: Profile = { id: `demo_${crypto.randomUUID()}`, email: key, fullName, targetScore: null, testDate: null };
      users[key] = { profile: p, password: await hash(password) };
      localStorage.setItem("sp.demo.users", JSON.stringify(users));
      localStorage.setItem("sp.demo.session", key);
      setProfile(p);
      return { needsConfirmation: false };
    }
    const { data, error } = await supabase!.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName }, emailRedirectTo: siteUrl("/home/") },
    });
    if (error) throw new Error(error.message);
    return { needsConfirmation: !data.session };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (isDemoMode) throw new Error("Google sign-in needs Supabase to be configured (see README).");
    // đánh dấu để khi Google trả về, thư phòng rút mực như lúc đăng nhập bằng email
    try { sessionStorage.setItem("tpa.muc-ve", "1"); } catch {}
    const { error } = await supabase!.auth.signInWithOAuth({ provider: "google", options: { redirectTo: siteUrl("/home/") } });
    if (error) {
      try { sessionStorage.removeItem("tpa.muc-ve"); } catch {}
      throw new Error(error.message);
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    if (isDemoMode) throw new Error("Password reset emails need Supabase to be configured.");
    const { error } = await supabase!.auth.resetPasswordForEmail(email, { redirectTo: siteUrl("/account/") });
    if (error) throw new Error(error.message);
  }, []);

  const signOut = useCallback(async () => {
    if (isDemoMode) localStorage.removeItem("sp.demo.session");
    else await supabase!.auth.signOut();
    setProfile(null);
  }, []);

  const updateProfile = useCallback(
    async (patch: Partial<Omit<Profile, "id" | "email">>) => {
      if (!profile) return;
      const next = { ...profile, ...patch };
      await repo.updateProfile(next);
      setProfile(next);
    },
    [profile],
  );

  const value = useMemo(
    () => ({ loading, profile, demo: isDemoMode, signIn, signUp, signInWithGoogle, resetPassword, signOut, updateProfile }),
    [loading, profile, signIn, signUp, signInWithGoogle, resetPassword, signOut, updateProfile],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
