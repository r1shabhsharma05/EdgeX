// EvilCharts block (MIT, Copyright (c) 2026 Gurbinder) installed via
// shadcn registry @evilcharts. Data/colors adapted for EdgeX mock data.

import { EChartsAreaChart, type ChartConfig } from "@/components/evilcharts/charts/echarts-area-chart";
import { cn } from "@/lib/utils";
import { useState } from "react";

const SERIES = [
  { key: "p99", label: "P99", color: "#f87171", latest: 72 },
  { key: "p95", label: "P95", color: "#f58220", latest: 38 },
  { key: "p75", label: "P75", color: "#62C9D4", latest: 26 },
  { key: "p50", label: "P50", color: "#3ddc84", latest: 14 },
] as const;

const chartData = [
  { time: "00:00", p99: 58, p95: 32, p75: 22, p50: 12 },
  { time: "02:00", p99: 52, p95: 29, p75: 20, p50: 11 },
  { time: "04:00", p99: 49, p95: 27, p75: 19, p50: 11 },
  { time: "06:00", p99: 55, p95: 30, p75: 21, p50: 12 },
  { time: "08:00", p99: 63, p95: 34, p75: 24, p50: 13 },
  { time: "10:00", p99: 68, p95: 36, p75: 25, p50: 14 },
  { time: "12:00", p99: 74, p95: 39, p75: 27, p50: 15 },
  { time: "13:00", p99: 71, p95: 37, p75: 26, p50: 14 },
  { time: "14:00", p99: 82, p95: 44, p75: 30, p50: 16 },
  { time: "15:00", p99: 76, p95: 40, p75: 28, p50: 15 },
  { time: "16:00", p99: 70, p95: 37, p75: 26, p50: 14 },
  { time: "18:00", p99: 66, p95: 35, p75: 25, p50: 13 },
  { time: "20:00", p99: 62, p95: 33, p75: 24, p50: 13 },
  { time: "22:00", p99: 60, p95: 32, p75: 23, p50: 12 },
  { time: "Now", p99: 72, p95: 38, p75: 26, p50: 14 },
];

const chartConfig = {
  p99: { label: "P99", colors: { light: ["#f87171"], dark: ["#f87171"] } },
  p95: { label: "P95", colors: { light: ["#fbbf24"], dark: ["#f58220"] } },
  p75: { label: "P75", colors: { light: ["#60a5fa"], dark: ["#62C9D4"] } },
  p50: { label: "P50", colors: { light: ["#93c5fd"], dark: ["#3ddc84"] } },
} satisfies ChartConfig;

export function EChartsLatencyAreaChart() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex h-full w-full flex-col p-4">
      <div className="grid grid-cols-2 gap-y-2 sm:grid-cols-4 sm:gap-y-4">
        {SERIES.map(({ key, label, color, latest }) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelected((prev) => (prev === key ? null : key))}
            className={cn(
              "border-border flex cursor-pointer flex-row items-center gap-1.5 px-3 text-left transition-opacity sm:flex-col sm:items-start sm:gap-1.5 sm:px-4 sm:first:pl-1 sm:[&:not(:first-child)]:border-l [&:nth-child(even)]:border-l",
              selected !== null && selected !== key && "opacity-40",
            )}
          >
            <div className="text-primary flex items-center gap-1.5 text-xs font-medium sm:gap-2">
              <span className="size-2 shrink-0 rounded-[2px]" style={{ backgroundColor: color }} />
              {label}
            </div>
            <span className="text-muted-foreground text-xs sm:hidden">–</span>
            <div className="leading-none">
              <span className="text-primary text-sm font-medium tracking-tight sm:text-xl">
                {latest}
              </span>
              <span className="text-muted-foreground ml-0.5 text-xs font-light sm:ml-1 sm:text-sm">
                ms
              </span>
            </div>
          </button>
        ))}
      </div>
      <EChartsAreaChart
        data={chartData}
        config={chartConfig}
        xDataKey="time"
        className="mt-4 min-h-0 w-full flex-1"
        curveType="monotone"
        enableHoverHighlight
        selectedDataKey={selected}
        onSelectionChange={setSelected}
      >
        <EChartsAreaChart.Grid />
        <EChartsAreaChart.XAxis
          dataKey="time"
          label="Time (IST)"
          tickFormatter={(value) => value}
        />
        <EChartsAreaChart.YAxis />
        <EChartsAreaChart.Tooltip />
        <EChartsAreaChart.Area dataKey="p50" variant="gradient" strokeVariant="solid" isClickable />
        <EChartsAreaChart.Area dataKey="p75" variant="gradient" strokeVariant="solid" isClickable />
        <EChartsAreaChart.Area dataKey="p95" variant="gradient" strokeVariant="solid" isClickable />
        <EChartsAreaChart.Area dataKey="p99" variant="gradient" strokeVariant="solid" isClickable />
      </EChartsAreaChart>
    </div>
  );
}
