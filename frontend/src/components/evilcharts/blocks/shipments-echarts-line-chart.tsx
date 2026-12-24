// EvilCharts block (MIT, Copyright (c) 2026 Gurbinder) installed via
// shadcn registry @evilcharts. Data/colors adapted for EdgeX mock data.

import { EChartsLineChart, type ChartConfig } from "@/components/evilcharts/charts/echarts-line-chart";
import { cn } from "@/lib/utils";

const chartData = [
  { slot: "00:00", current: 28, previous: 25 },
  { slot: "02:00", current: 24, previous: 21 },
  { slot: "04:00", current: 22, previous: 20 },
  { slot: "06:00", current: 34, previous: 30 },
  { slot: "08:00", current: 48, previous: 42 },
  { slot: "10:00", current: 62, previous: 55 },
  { slot: "12:00", current: 78, previous: 69 },
  { slot: "14:00", current: 86, previous: 76 },
  { slot: "16:00", current: 74, previous: 66 },
  { slot: "18:00", current: 58, previous: 52 },
  { slot: "20:00", current: 52, previous: 47 },
  { slot: "22:00", current: 44, previous: 40 },
  { slot: "Now", current: 51, previous: 45 },
];

const chartConfig = {
  current: { label: "Today", colors: { light: ["#f58220"], dark: ["#f58220"] } },
  previous: { label: "Yesterday", colors: { light: ["#8b939e"], dark: ["#8b939e"] } },
} satisfies ChartConfig;

const LEGEND = [
  { key: "current", label: "Today", swatch: "border-[#f58220]" },
  { key: "previous", label: "Yesterday", swatch: "border-[#8b939e]" },
];

const TOTAL = "1.24M";

export function EChartsShipmentsLineChart() {
  return (
    <div className="flex h-full w-full flex-col">
      

      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="flex items-baseline gap-2">
          <span className="text-primary text-[22px] font-semibold tracking-tight">
            {TOTAL}
          </span>
          <span className="text-xs font-medium text-emerald-500">+12.4%</span>
          <span className="text-muted-foreground text-xs">vs yesterday · req/min in thousands</span>
        </div>
        <div className="flex items-center gap-3">
          {LEGEND.map(({ key, label, swatch }) => (
            <span
              key={key}
              className="text-muted-foreground flex items-center gap-1.5 text-[11px] sm:text-xs"
            >
              <span className={cn("size-2.5 shrink-0 rounded-full border-2", swatch)} />
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2 min-h-0 w-full flex-1">
        <EChartsLineChart
          data={chartData}
          config={chartConfig}
          xDataKey="slot"
          className="h-full w-full"
          curveType="monotone"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.YAxis />
          <EChartsLineChart.XAxis
            dataKey="slot"
            tickFormatter={(value) => value}
          />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Line dataKey="previous" strokeVariant="dashed" strokeWidth={1.5} />
          <EChartsLineChart.Line dataKey="current" strokeVariant="solid" strokeWidth={1.5}>
            <EChartsLineChart.ActiveDot />
          </EChartsLineChart.Line>
        </EChartsLineChart>
      </div>
    </div>
  );
}
