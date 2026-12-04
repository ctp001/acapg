import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// ACAPG's own Supabase project. The anon key is meant to be public: it ships in
// the browser bundle anyway, and row-level security limits every signed-in user
// to their own rows (anonymous visitors can read nothing).
const ACAPG_URL = "https://sojhwnyccdjobmfkmgme.supabase.co";
const ACAPG_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNvamh3bnljY2Rqb2JtZmttZ21lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzNjYxNTIsImV4cCI6MjExMTk0MjE1Mn0.V-sgN9M9HCIBuadNlLIBb76ul9pG2hffZtkmwRLt8GI";

// Set NEXT_PUBLIC_DEMO_MODE=1 to run without Supabase (accounts kept in this browser only).
const forceDemo = process.env.NEXT_PUBLIC_DEMO_MODE === "1";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || ACAPG_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ACAPG_ANON_KEY;

/** Null in demo mode — the app then keeps accounts and progress in localStorage. */
export const supabase: SupabaseClient | null =
  !forceDemo && url && anon
    ? createClient(url, anon, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
    : null;

export const isDemoMode = supabase === null;
