"use client";

import dynamic from "next/dynamic";

const BarChartComponent = dynamic(() => import("./ScoreChartInner"), { ssr: false });

interface ScoreChartProps {
  data: { hour: number; avg: number }[];
  selectedHour: number;
}

export function ScoreChart({ data, selectedHour }: ScoreChartProps) {
  return <BarChartComponent data={data} selectedHour={selectedHour} />;
}
