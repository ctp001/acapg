"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export interface ScorePoint {
  date: string;
  label: string;
  value: number;
}

export function ScoreHistoryChart({ data, max, color, unit }: { data: ScorePoint[]; max: number; color: string; unit: string }) {
  return (
    <div className="h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 12, bottom: 4, left: 0 }}>
          <CartesianGrid stroke="#eeedf4" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: "#6f6d88", fontSize: 12 }} tickLine={false} axisLine={{ stroke: "#e9e7f1" }} />
          <YAxis domain={[max === 1600 ? 400 : max === 100 ? 0 : 200, max]} tick={{ fill: "#6f6d88", fontSize: 12 }} tickLine={false} axisLine={false} width={44} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: "1px solid #e9e7f1", fontSize: 13, fontFamily: "inherit" }}
            formatter={(v) => [`${v}${unit}`, "Score"]}
            labelFormatter={(_, p) => (p?.[0]?.payload as ScorePoint | undefined)?.label ?? ""}
          />
          <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} dot={{ r: 4, fill: color }} activeDot={{ r: 6 }} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
