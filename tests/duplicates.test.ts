import { describe, expect, it } from "vitest";
import { QUESTIONS } from "@/lib/content";

/** Normalises text so trivial differences (spacing, quotes, case) don't hide a duplicate. */
const norm = (s: string) => s.toLowerCase().replace(/[“”"’‘']/g, "").replace(/\s+/g, " ").trim();

/**
 * The uploaded "Practice Test 2" and its variant ("Practice Test 2B") reuse a few passages word for word.
 * They are kept because they come from the source PDFs; any other duplicate fails the test.
 */
const KNOWN_SOURCE_OVERLAPS = new Set(["pt2-rw1-10 = pt2b-rw1-09", "pt2-rw2h-22 = pt2b-rw2h-22"]);

describe("no duplicate content across all tests", () => {
  it("no two questions share the same passage", () => {
    const seen = new Map<string, string>();
    const dups: string[] = [];
    for (const q of QUESTIONS) {
      if (!q.passage || q.passage.length < 60) continue;
      const k = norm(q.passage);
      if (seen.has(k)) dups.push(`${seen.get(k)} = ${q.id}`);
      else seen.set(k, q.id);
    }
    expect(dups.filter((d) => !KNOWN_SOURCE_OVERLAPS.has(d))).toEqual([]);
  });
  it("no two questions are identical (prompt + choices/answers)", () => {
    const seen = new Map<string, string>();
    const dups: string[] = [];
    for (const q of QUESTIONS) {
      const k = norm(`${q.passage ?? ""}|${q.prompt}|${q.type === "mcq" ? q.choices.join("|") : q.answers.join("|")}`);
      if (seen.has(k)) dups.push(`${seen.get(k)} = ${q.id}`);
      else seen.set(k, q.id);
    }
    expect(dups).toEqual([]);
  });
});
