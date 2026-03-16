"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface ScoreChartInnerProps {
  data: { hour: number; avg: number }[];
  selectedHour: number;
}

export default function ScoreChartInner({ data, selectedHour }: ScoreChartInnerProps) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
        <XAxis
          dataKey="hour"
          tickFormatter={(h: number) => `${h}h`}
          tick={{ fontSize: 11, fill: "var(--color-text-tertiary)" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fontSize: 11, fill: "var(--color-text-tertiary)" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ fill: "var(--color-bg-subtle)" }}
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as { hour: number; avg: number };
            return (
              <div className="bg-white border border-[var(--color-border)] rounded-xl px-3 py-2 shadow-[var(--shadow-md)]">
                <p className="text-xs text-[var(--color-text-secondary)]">{d.hour}h</p>
                <p className="text-sm font-bold text-[var(--color-text-primary)]">Score moyen : {d.avg}</p>
              </div>
            );
          }}
        />
        <Bar dataKey="avg" radius={[4, 4, 0, 0]}>
          {data.map((entry) => (
            <Cell
              key={entry.hour}
              fill={
                entry.hour === selectedHour
                  ? "var(--color-accent)"
                  : "var(--color-border)"
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
