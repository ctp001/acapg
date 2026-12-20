"use client";

import katex from "katex";
import { Fragment, useMemo } from "react";

// Hiển thị công thức bằng KaTeX. MathText tách chuỗi theo $$...$$ (công thức đứng riêng) và $...$ (trong dòng).
const ve = (tex: string, dung: boolean) => {
  try {
    return katex.renderToString(tex, { displayMode: dung, throwOnError: false, strict: "ignore", output: "html" });
  } catch {
    return tex;
  }
};

export function Tex({ tex, dung = false }: { tex: string; dung?: boolean }) {
  const html = useMemo(() => ve(tex, dung), [tex, dung]);
  return dung ? <div className="ac-tex-dung" dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathText({ van }: { van: string }) {
  const phan = useMemo(() => van.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/), [van]);
  return (
    <>
      {phan.map((p, i) =>
        p.startsWith("$$") ? <Tex key={i} tex={p.slice(2, -2)} dung />
          : p.startsWith("$") && p.length > 1 ? <Tex key={i} tex={p.slice(1, -1)} />
          : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}
