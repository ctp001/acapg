"use client";

import { create } from "zustand";
import type { Attempt, VocabStatus } from "../types";
import { repo } from "./repo";

interface UserData {
  userId: string | null;
  loaded: boolean;
  error: string | null;
  attempts: Attempt[];
  saved: Set<string>;
  vocab: Record<string, VocabStatus>;
  load: (userId: string) => Promise<void>;
  reset: () => void;
  addAttempt: (a: Attempt) => Promise<void>;
  toggleSaved: (questionId: string) => Promise<void>;
  setVocab: (word: string, status: VocabStatus) => Promise<void>;
}

export const useUserData = create<UserData>((set, get) => ({
  userId: null,
  loaded: false,
  error: null,
  attempts: [],
  saved: new Set(),
  vocab: {},
  async load(userId) {
    if (get().userId === userId && get().loaded) return;
    set({ userId, loaded: false, error: null });
    try {
      const [attempts, saved, vocab] = await Promise.all([repo.listAttempts(userId), repo.listSaved(userId), repo.listVocab(userId)]);
      set({ attempts, saved: new Set(saved), vocab, loaded: true });
    } catch (e) {
      set({ loaded: true, error: e instanceof Error ? e.message : "Could not load your data." });
    }
  },
  reset() {
    set({ userId: null, loaded: false, attempts: [], saved: new Set(), vocab: {}, error: null });
  },
  async addAttempt(a) {
    set((s) => ({ attempts: [...s.attempts, a] }));
    await repo.saveAttempt(a);
  },
  async toggleSaved(qid) {
    const { userId, saved } = get();
    if (!userId) return;
    const next = new Set(saved);
    const on = !next.has(qid);
    if (on) next.add(qid);
    else next.delete(qid);
    set({ saved: next });
    await repo.setSaved(userId, qid, on);
  },
  async setVocab(word, status) {
    const { userId } = get();
    if (!userId) return;
    set((s) => ({ vocab: { ...s.vocab, [word]: status } }));
    await repo.setVocab(userId, word, status);
  },
}));
