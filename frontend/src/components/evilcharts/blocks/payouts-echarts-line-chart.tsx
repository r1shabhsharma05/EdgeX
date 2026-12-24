// EvilCharts block (MIT, Copyright (c) 2026 Gurbinder) installed via
// shadcn registry @evilcharts. Data/colors adapted for EdgeX mock data.

import { EChartsLineChart, type ChartConfig } from "@/components/evilcharts/charts/echarts-line-chart";
import { cn } from "@/lib/utils";

const chartData = [
  { month: "00:00", payouts: 8.2, pending: 3.1 },
  { month: "03:00", payouts: 7.4, pending: 2.8 },
  { month: "06:00", payouts: 9.1, pending: 3.4 },
  { month: "09:00", payouts: 12.4, pending: 4.6 },
  { month: "12:00", payouts: 15.8, pending: 5.9 },
  { month: "14:00", payouts: 18.4, pending: 6.8 },
  { month: "16:00", payouts: 16.9, pending: 6.2 },
  { month: "18:00", payouts: 14.2, pending: 5.4 },
  { month: "20:00", payouts: 12.6, pending: 4.9 },
  { month: "22:00", payouts: 10.8, pending: 4.1 },
  { month: "Now", payouts: 13.5, pending: 5.0 },
];

const chartConfig = {
  payouts: {
    label: "Download",
    colors: {
      light: ["#f58220", "#fb923c"],
      dark: ["#f58220", "#fb923c"],
    },
  },
  pending: {
    label: "Upload",
    colors: {
      light: ["#3ddc84", "#62C9D4"],
      dark: ["#3ddc84", "#62C9D4"],
    },
  },
} satisfies ChartConfig;

const STATS = [
  { key: "current", label: "Download now", value: "18.4 Gbps", delta: "+8%", sub: "mock data", swatch: "bg-[#f58220]" },
  { key: "peak", label: "Peak today", value: "24.1 Gbps", delta: "14:20", sub: "upload 6.8 Gbps", swatch: "bg-[#3ddc84]" },
];


export function EChartsPayoutsLineChart() {
  return (
    <div className="flex h-full w-full flex-col">
      <div className="h-[34px] w-full shrink-0">
        <EChartsLineChart
          data={chartData}
          config={chartConfig}
          xDataKey="month"
          className="h-full w-full"
          curveType="monotone"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.YAxis />
          <EChartsLineChart.Tooltip variant="frosted-glass" />
          <EChartsLineChart.Line dataKey="payouts" strokeVariant="solid" strokeWidth={2} glowing>
            <EChartsLineChart.ActiveDot variant="ping" />
          </EChartsLineChart.Line>
          <EChartsLineChart.Line dataKey="pending" strokeVariant="solid" strokeWidth={2} glowing>
            <EChartsLineChart.ActiveDot variant="ping" />
          </EChartsLineChart.Line>
        </EChartsLineChart>
      </div>

      <div className="mt-1.5 grid shrink-0 grid-cols-2 gap-3">
        {STATS.map(({ key, label, value, delta, sub, swatch }) => (
          <div key={key} className="flex flex-col gap-0.5">
            <span className="text-primary flex items-center gap-1.5 text-[10px] leading-3.5 font-medium sm:text-[11px] sm:leading-normal">
              <span className={cn("size-2 shrink-0 rounded-[3px]", swatch)} />
              {label}
            </span>
            <span className="text-primary text-[15px] leading-5 font-semibold tracking-tight">
              {value}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
