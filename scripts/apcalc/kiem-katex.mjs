import katex from "katex";
import { CAU_CALC } from "../../lib/apcalc/cau-hoi.ts";
import { GIANG_CALC } from "../../lib/apcalc/giang.ts";
import { FRQ_CALC } from "../../lib/apcalc/frq.ts";
let n = 0, bad = 0;
const thu = (tex, dung, nguon) => { n++; try { katex.renderToString(tex, { displayMode: dung, throwOnError: true, strict: "ignore" }); } catch (e) { bad++; console.log("LỖI", nguon, tex.slice(0, 80), String(e.message).slice(0, 120)); } };
const van = (s, nguon) => { for (const p of s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/)) { if (p.startsWith("$$")) thu(p.slice(2, -2), true, nguon); else if (p.startsWith("$") && p.length > 1) thu(p.slice(1, -1), false, nguon); } if ((s.match(/\$/g) || []).length % 2) { bad++; console.log("LẺ $", nguon, s.slice(0, 80)); } };
for (const c of CAU_CALC) { van(c.hoi, c.id); c.luaChon.forEach((l) => van(l, c.id)); van(c.goiY, c.id); c.loiGiai.forEach((l) => van(l, c.id)); c.bang?.cot.forEach((x) => van(x, c.id)); c.bang?.hang.flat().forEach((x) => van(x, c.id)); }
for (const [u, ms] of Object.entries(GIANG_CALC)) for (const m of ms) { m.doan.forEach((d) => van(d, m.id)); m.congThuc.forEach((c) => thu(c.tex, true, m.id)); van(m.hinhHoc, m.id); m.loiSai.forEach((l) => { van(l.sai, m.id); van(l.dung, m.id); }); }
for (const f of FRQ_CALC) { van(f.boiCanh, f.id); f.bang?.cot.forEach((x) => van(x, f.id)); f.bang?.hang.flat().forEach((x) => van(x, f.id)); for (const p of f.phan) { van(p.hoi, f.id); p.huongDan.forEach((h) => van(h, f.id)); p.giai.forEach((h) => van(h, f.id)); } }
console.log("công thức:", n, "lỗi:", bad);
