import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Area, AreaChart, ResponsiveContainer, YAxis } from 'recharts';
import { getThroughputPoint } from '../services/api';
import { useUiStore } from '../store/ui';

// Recharts live throughput sparkline, design ke size/colour exact.
export default function LiveThroughputChart() {
  const points = useUiStore((state) => state.throughputPoints);
  const pushThroughput = useUiStore((state) => state.pushThroughput);
  const { data } = useQuery({
    queryKey: ['throughput'],
    queryFn: getThroughputPoint,
    refetchInterval: 5000,
  });

  const firstPoint = useRef(true);
  useEffect(() => {
    if (!data) return;
    if (firstPoint.current) { firstPoint.current = false; return; }
    pushThroughput(data.reqPerSecK);
  }, [data, pushThroughput]);

  useEffect(() => {
    const el = document.getElementById('live-throughput-value');
    if (el && points.length) el.textContent = `${points[points.length - 1].toFixed(1)}k req/s`;
  }, [points]);

  return (
    <div id="live-throughput-chart" className="w-full max-w-full min-w-0 h-11 overflow-hidden box-border" aria-label="Live throughput area chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={points.map((value, index) => ({ index, value }))} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="throughput-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E87A3E" stopOpacity={0.34} />
              <stop offset="100%" stopColor="#E87A3E" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
          <Area type="monotone" dataKey="value" stroke="#E87A3E" strokeWidth={1.85} fill="url(#throughput-fill)" dot={false} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
