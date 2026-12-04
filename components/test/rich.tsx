"use client";

/**
 * Passage markup used by the question bank:
 *   - lines starting with "| " form a table (cells split on " | ", first row = header)
 *   - [u]…[/u] underlines text inside a paragraph
 * Highlight offsets are always counted on the plain text (markers removed).
 */

export type Block = { kind: "p"; index: number; text: string; under: boolean[] } | { kind: "table"; rows: string[][] };

export function stripMarks(line: string): { text: string; under: boolean[] } {
  let text = "";
  const under: boolean[] = [];
  let on = false;
  for (let i = 0; i < line.length; ) {
    if (line.startsWith("[u]", i)) { on = true; i += 3; continue; }
    if (line.startsWith("[/u]", i)) { on = false; i += 4; continue; }
    text += line[i];
    under.push(on);
    i++;
  }
  return { text, under };
}

/** Splits a passage into paragraphs (numbered in order, for highlights) and tables. */
export function parseBlocks(passage: string): Block[] {
  const out: Block[] = [];
  let p = 0;
  let table: string[][] | null = null;
  for (const raw of passage.split("\n")) {
    const line = raw.trimEnd();
    if (line.startsWith("| ")) {
      if (!table) { table = []; out.push({ kind: "table", rows: table }); }
      table.push(line.slice(2).split(" | ").map((c) => c.trim()));
      continue;
    }
    table = null;
    if (!line.trim()) continue;
    const { text, under } = stripMarks(line);
    out.push({ kind: "p", index: p++, text, under });
  }
  return out;
}

export function PassageTable({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  return (
    <div className="my-4 overflow-x-auto">
      <table className="w-full border-collapse text-[15px] leading-snug">
        <thead>
          <tr>{head.map((c, i) => <th key={i} className="border border-[#9a9a9a] bg-[#f2f2f2] px-3 py-2 text-left font-semibold">{c}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((r, ri) => (
            <tr key={ri}>{r.map((c, i) => <td key={i} className="border border-[#9a9a9a] px-3 py-1.5">{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Renders a plain run of text, underlining the characters flagged in `under` (offset = start of this run). */
export function Underlined({ text, under, offset = 0 }: { text: string; under: boolean[]; offset?: number }) {
  const parts: { t: string; u: boolean }[] = [];
  for (let i = 0; i < text.length; i++) {
    const u = !!under[offset + i];
    if (parts.length && parts[parts.length - 1].u === u) parts[parts.length - 1].t += text[i];
    else parts.push({ t: text[i], u });
  }
  return <>{parts.map((s, i) => (s.u ? <u key={i} className="decoration-[1.5px] underline-offset-[3px]">{s.t}</u> : <span key={i}>{s.t}</span>))}</>;
}

/** Figure for a question (graph, chart, diagram). Paths are relative to /public and respect the site's base path. */
export function Figure({ src, alt }: { src: string; alt?: string }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${base}/${src.replace(/^\//, "")}`} alt={alt ?? "Figure for this question"} className="mx-auto mb-6 block max-h-[460px] w-auto max-w-full" />
  );
}
