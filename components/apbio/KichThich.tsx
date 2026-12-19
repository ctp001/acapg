"use client";

import type { KichThich as KT } from "@/lib/apbio/types";

const W = 520, H = 300, L = 58, R = 16, T = 18, B = 50;

/** Chọn các vạch chia "đẹp" cho trục y. */
function vach(min: number, max: number) {
  const khoang = max - min || 1;
  const buoc0 = khoang / 5;
  const mu = 10 ** Math.floor(Math.log10(buoc0));
  const buoc = [1, 2, 5, 10].map((k) => k * mu).find((b) => b >= buoc0) ?? mu * 10;
  const dau = Math.floor(min / buoc) * buoc, cuoi = Math.ceil(max / buoc) * buoc;
  const ds: number[] = [];
  for (let v = dau; v <= cuoi + buoc / 2; v += buoc) ds.push(Math.round(v * 1000) / 1000);
  return ds;
}

function BieuDo({ k }: { k: Extract<KT, { loai: "duong" | "cot" }> }) {
  const tat = k.chuoi.flatMap((c) => c.giaTri.flatMap((v, i) => [v - (c.saiSo?.[i] ?? 0), v + (c.saiSo?.[i] ?? 0)]));
  const ys = vach(Math.min(0, ...tat), Math.max(0, ...tat));
  const y0 = ys[0], y1 = ys[ys.length - 1];
  const py = (v: number) => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
  const n = k.nhan.length;
  const px = (i: number) => L + ((i + 0.5) / n) * (W - L - R);
  const c = k.chuoi[0];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${k.tieuDe}. ${k.nhan.map((x, i) => `${x}: ${c.giaTri[i]}`).join("; ")}`}>
      {ys.map((v) => (
        <g key={v}>
          <line className="luoi" x1={L} x2={W - R} y1={py(v)} y2={py(v)} />
          <text className="nhan" x={L - 8} y={py(v) + 4} textAnchor="end">{v}</text>
        </g>
      ))}
      {y0 < 0 && <line className="khong" x1={L} x2={W - R} y1={py(0)} y2={py(0)} />}
      <line className="truc" x1={L} x2={L} y1={T} y2={H - B} />
      <line className="truc" x1={L} x2={W - R} y1={H - B} y2={H - B} />
      {k.loai === "cot" && c.giaTri.map((v, i) => {
        const bw = Math.min(70, (W - L - R) / n * 0.5);
        const top = Math.min(py(v), py(0)), h = Math.abs(py(v) - py(0));
        return (
          <g key={i}>
            <rect className="cot" x={px(i) - bw / 2} y={top} width={bw} height={Math.max(h, 1)} rx={4}><title>{`${k.nhan[i]}: ${v}`}</title></rect>
            <text className="so-lieu" x={px(i)} y={py(v + (c.saiSo?.[i] ?? 0)) - 8} textAnchor="middle">{v}</text>
          </g>
        );
      })}
      {k.loai === "duong" && (
        <polyline className="duong" points={c.giaTri.map((v, i) => `${px(i)},${py(v)}`).join(" ")} />
      )}
      {c.saiSo && c.giaTri.map((v, i) => (
        <g key={`e${i}`}>
          <line className="sai-so" x1={px(i)} x2={px(i)} y1={py(v - c.saiSo![i])} y2={py(v + c.saiSo![i])} />
          <line className="sai-so" x1={px(i) - 5} x2={px(i) + 5} y1={py(v - c.saiSo![i])} y2={py(v - c.saiSo![i])} />
          <line className="sai-so" x1={px(i) - 5} x2={px(i) + 5} y1={py(v + c.saiSo![i])} y2={py(v + c.saiSo![i])} />
        </g>
      ))}
      {k.loai === "duong" && c.giaTri.map((v, i) => (
        <circle key={`d${i}`} className="diem" cx={px(i)} cy={py(v)} r={5}><title>{`${k.nhan[i]}: ${v}`}</title></circle>
      ))}
      {k.nhan.map((x, i) => (
        <text key={x} className="nhan" x={px(i)} y={H - B + 18} textAnchor="middle">{x}</text>
      ))}
      <text className="nhan" x={(L + W - R) / 2} y={H - 8} textAnchor="middle">{k.truc.x}</text>
      <text className="nhan" transform={`translate(14 ${(T + H - B) / 2}) rotate(-90)`} textAnchor="middle">{k.truc.y}</text>
    </svg>
  );
}

function Gel({ k }: { k: Extract<KT, { loai: "gel" }> }) {
  const lw = 74, gh = 260, top = 30;
  const max = Math.log10(Math.max(...k.thang) * 1.3), min = Math.log10(Math.min(...k.thang) * 0.7);
  const y = (bp: number) => top + 20 + (1 - (Math.log10(bp) - min) / (max - min)) * (gh - 40);
  const gw = k.lan.length * lw + 20;
  return (
    <svg viewBox={`0 0 ${gw + 60} ${top + gh + 10}`} role="img" aria-label={`${k.tieuDe}. ${k.lan.map((l) => `${l.ten}: ${l.vach.join(", ")} bp`).join("; ")}`}>
      <rect className="ab-gel-nen" x={50} y={top} width={gw} height={gh} rx={6} />
      {k.thang.map((bp) => <text key={bp} className="ab-gel-nhan" x={44} y={y(bp) + 4} textAnchor="end">{bp}</text>)}
      {k.lan.map((l, i) => {
        const x = 60 + i * lw;
        return (
          <g key={l.ten}>
            <text className="ab-gel-nhan" x={x + lw / 2 - 5} y={top - 10} textAnchor="middle">{l.ten}</text>
            <rect className="ab-gel-vach" x={x + 8} y={top + 6} width={lw - 26} height={5} rx={1} opacity={0.35} />
            {l.vach.map((bp) => <rect key={bp} className="ab-gel-vach" x={x + 8} y={y(bp) - 3} width={lw - 26} height={6} rx={2}><title>{`${l.ten}: ${bp} bp`}</title></rect>)}
          </g>
        );
      })}
    </svg>
  );
}

/** Kích thích của câu hỏi: bảng, biểu đồ, trình tự, bản gel hoặc sơ đồ các bước. */
export function KichThich({ k }: { k: KT }) {
  return (
    <figure className="ab-kt" lang="en">
      <h4>{k.tieuDe}</h4>
      {k.loai === "bang" && (
        <div className="overflow-x-auto">
          <table>
            <thead><tr>{k.cot.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {k.hang.map((h, i) => (
                <tr key={i}>{h.map((o, j) => <td key={j} className={typeof o === "number" || /^-?\d/.test(String(o)) ? "so" : undefined}>{o}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {(k.loai === "duong" || k.loai === "cot") && <BieuDo k={k} />}
      {k.loai === "gel" && <Gel k={k} />}
      {k.loai === "trinh-tu" && (
        <div className="ab-trinh-tu">
          {k.dong.map((d) => <div key={d.nhan}><span>{d.nhan}</span><code>{d.chuoi}</code></div>)}
        </div>
      )}
      {k.loai === "so-do" && (
        <ol className="list-decimal pl-5 text-[15px]">{k.buoc.map((b) => <li key={b} className="mt-1">{b}</li>)}</ol>
      )}
      {k.chuThich && <figcaption>{k.chuThich}</figcaption>}
    </figure>
  );
}
