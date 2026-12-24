import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Area, AreaChart, ResponsiveContainer, Tooltip, YAxis } from 'recharts';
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

  // Pehle load pe chart smooth draw ho, live update pe animation band (jank nahi)
  const [introAnimating, setIntroAnimating] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIntroAnimating(false), 1800);
    return () => clearTimeout(timer);
  }, []);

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
          <Tooltip
            cursor={{ stroke: '#E87A3E', strokeOpacity: 0.45, strokeDasharray: '3 3' }}
            content={({ active, payload }) =>
              active && payload?.length ? (
                <div className="edgex-chart-tooltip is-visible" style={{ position: 'static', transform: 'none' }}>
                  <div className="edgex-tt-head">Live Throughput</div>
                  <div className="edgex-tt-row">
                    <span className="edgex-tt-dot" style={{ background: '#E87A3E' }} />
                    <span className="edgex-tt-label">Throughput</span>
                    <span className="edgex-tt-value">{Number(payload[0].value).toFixed(1)}k req/s</span>
                  </div>
                </div>
              ) : null
            }
          />
          <Area type="monotone" dataKey="value" stroke="#E87A3E" strokeWidth={1.85} fill="url(#throughput-fill)" dot={false} isAnimationActive={introAnimating} animationDuration={1400} animationEasing="ease-out" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
