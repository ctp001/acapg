"use client";

import type { Attempt, Profile, VocabStatus } from "../types";
import { supabase } from "./supabase";

/**
 * Data access. With Supabase configured every call goes to Postgres
 * (protected by row-level security); otherwise data stays in this browser.
 */
export interface Repo {
  listAttempts(userId: string): Promise<Attempt[]>;
  saveAttempt(a: Attempt): Promise<void>;
  listSaved(userId: string): Promise<string[]>;
  setSaved(userId: string, questionId: string, saved: boolean): Promise<void>;
  listVocab(userId: string): Promise<Record<string, VocabStatus>>;
  setVocab(userId: string, word: string, status: VocabStatus): Promise<void>;
  updateProfile(p: Profile): Promise<void>;
}

/* ───────── Local (demo) ───────── */

const read = <T,>(k: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage full or blocked */
  }
};

export const localRepo: Repo = {
  async listAttempts(uid) {
    return read<Attempt[]>(`sp.attempts.${uid}`, []);
  },
  async saveAttempt(a) {
    const all = read<Attempt[]>(`sp.attempts.${a.userId}`, []);
    write(`sp.attempts.${a.userId}`, [...all.filter((x) => x.id !== a.id), a]);
  },
  async listSaved(uid) {
    return read<string[]>(`sp.saved.${uid}`, []);
  },
  async setSaved(uid, qid, saved) {
    const s = new Set(read<string[]>(`sp.saved.${uid}`, []));
    if (saved) s.add(qid);
    else s.delete(qid);
    write(`sp.saved.${uid}`, [...s]);
  },
  async listVocab(uid) {
    return read<Record<string, VocabStatus>>(`sp.vocab.${uid}`, {});
  },
  async setVocab(uid, word, status) {
    write(`sp.vocab.${uid}`, { ...read<Record<string, VocabStatus>>(`sp.vocab.${uid}`, {}), [word]: status });
  },
  async updateProfile(p) {
    const users = read<Record<string, { profile: Profile; password: string }>>("sp.demo.users", {});
    const key = p.email.toLowerCase();
    if (users[key]) {
      users[key].profile = p;
      write("sp.demo.users", users);
    }
  },
};

/* ───────── Supabase ───────── */

type AttemptRow = {
  id: string; user_id: string; kind: Attempt["kind"]; ref_id: string; title: string;
  started_at: string; completed_at: string; answers: Attempt["answers"]; times: Attempt["times"];
  modules: Attempt["modules"]; question_ids: string[]; correct: number; total: number;
  rw_score: number | null; math_score: number | null; total_score: number | null;
};

const toRow = (a: Attempt): AttemptRow => ({
  id: a.id, user_id: a.userId, kind: a.kind, ref_id: a.refId, title: a.title,
  started_at: a.startedAt, completed_at: a.completedAt, answers: a.answers, times: a.times,
  modules: a.modules, question_ids: a.questionIds, correct: a.correct, total: a.total,
  rw_score: a.rwScore, math_score: a.mathScore, total_score: a.totalScore,
});
const fromRow = (r: AttemptRow): Attempt => ({
  id: r.id, userId: r.user_id, kind: r.kind, refId: r.ref_id, title: r.title,
  startedAt: r.started_at, completedAt: r.completed_at, answers: r.answers ?? {}, times: r.times ?? {},
  modules: r.modules ?? [], questionIds: r.question_ids ?? Object.keys(r.answers ?? {}), correct: r.correct, total: r.total,
  rwScore: r.rw_score, mathScore: r.math_score, totalScore: r.total_score,
});

function must<T>(res: { data: T; error: { message: string } | null }): T {
  if (res.error) throw new Error(res.error.message);
  return res.data;
}

export const supabaseRepo: Repo = {
  async listAttempts(uid) {
    const data = must(await supabase!.from("attempts").select("*").eq("user_id", uid).order("completed_at"));
    return (data as AttemptRow[]).map(fromRow);
  },
  async saveAttempt(a) {
    must(await supabase!.from("attempts").upsert(toRow(a)));
  },
  async listSaved(uid) {
    const data = must(await supabase!.from("saved_questions").select("question_id").eq("user_id", uid));
    return (data as { question_id: string }[]).map((r) => r.question_id);
  },
  async setSaved(uid, qid, saved) {
    if (saved) must(await supabase!.from("saved_questions").upsert({ user_id: uid, question_id: qid }));
    else must(await supabase!.from("saved_questions").delete().eq("user_id", uid).eq("question_id", qid));
  },
  async listVocab(uid) {
    const data = must(await supabase!.from("vocab_progress").select("word,status").eq("user_id", uid));
    return Object.fromEntries((data as { word: string; status: VocabStatus }[]).map((r) => [r.word, r.status]));
  },
  async setVocab(uid, word, status) {
    must(await supabase!.from("vocab_progress").upsert({ user_id: uid, word, status, updated_at: new Date().toISOString() }));
  },
  async updateProfile(p) {
    must(await supabase!.from("profiles").upsert({ id: p.id, full_name: p.fullName, target_score: p.targetScore, test_date: p.testDate }));
  },
};

export const repo: Repo = supabase ? supabaseRepo : localRepo;
