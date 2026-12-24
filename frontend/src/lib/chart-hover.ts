// Chart hover tooltip: ek hi dark premium tooltip saare charts ke liye.
// Mouse follow smooth (CSS transition), viewport ke andar clamp, clip nahi.
export interface HoverSeries {
  label: string;
  color: string;
  values: number[];
  format: (value: number) => string;
}

interface HoverConfig {
  title: string;
  xLabels?: string[];
  series: HoverSeries[];
  // Single-series sparkline pe point marker dikhao
  marker?: boolean;
}

let tooltip: HTMLDivElement | null = null;

function getTooltip(): HTMLDivElement {
  if (!tooltip) {
    tooltip = document.createElement('div');
    tooltip.className = 'edgex-chart-tooltip';
    tooltip.setAttribute('role', 'tooltip');
    document.body.appendChild(tooltip);
  }
  return tooltip;
}

export function showChartTooltip(html: string, clientX: number, clientY: number): void {
  const tip = getTooltip();
  tip.innerHTML = html;
  tip.classList.add('is-visible');
  const pad = 14;
  const rect = tip.getBoundingClientRect();
  let x = clientX + pad;
  let y = clientY - rect.height - pad;
  if (x + rect.width > window.innerWidth - 8) x = clientX - rect.width - pad;
  if (y < 8) y = clientY + pad;
  x = Math.max(8, Math.min(x, window.innerWidth - rect.width - 8));
  y = Math.max(8, Math.min(y, window.innerHeight - rect.height - 8));
  tip.style.transform = `translate3d(${x}px, ${y}px, 0)`;
}

export function hideChartTooltip(): void {
  tooltip?.classList.remove('is-visible');
}

function rowsHtml(config: HoverConfig, index: number): string {
  const head = config.xLabels?.[index]
    ? `<div class="edgex-tt-head">${config.title} · ${config.xLabels[index]}</div>`
    : `<div class="edgex-tt-head">${config.title}</div>`;
  const rows = config.series
    .map((s) => {
      const value = s.values[Math.min(index, s.values.length - 1)];
      return `<div class="edgex-tt-row"><span class="edgex-tt-dot" style="background:${s.color}"></span><span class="edgex-tt-label">${s.label}</span><span class="edgex-tt-value">${s.format(value)}</span></div>`;
    })
    .join('');
  return head + rows;
}

// Kisi bhi chart element pe hover: x position se nearest point, detail tooltip.
export function attachChartHover(el: HTMLElement, config: HoverConfig): void {
  const count = Math.max(...config.series.map((s) => s.values.length));
  if (!count) return;

  let marker: HTMLDivElement | null = null;
  if (config.marker && config.series.length === 1) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    marker = document.createElement('div');
    marker.className = 'edgex-chart-marker';
    marker.style.background = config.series[0].color;
    el.appendChild(marker);
  }

  el.addEventListener('mousemove', (event) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const index = Math.round(ratio * (count - 1));
    showChartTooltip(rowsHtml(config, index), event.clientX, event.clientY);
    if (marker) {
      const values = config.series[0].values;
      const min = Math.min(...values);
      const max = Math.max(...values);
      const range = max - min || 1;
      const x = count === 1 ? rect.width / 2 : (index / (count - 1)) * rect.width;
      const y = rect.height - 4 - ((values[index] - min) / range) * (rect.height - 8);
      marker.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      marker.classList.add('is-visible');
    }
  });
  el.addEventListener('mouseleave', () => {
    hideChartTooltip();
    marker?.classList.remove('is-visible');
  });
}

// Donut/bar jaise segment pe hover: fixed detail, mouse follow.
export function attachSegmentHover(el: Element, html: string): void {
  el.addEventListener('mousemove', (event) => {
    const e = event as MouseEvent;
    showChartTooltip(html, e.clientX, e.clientY);
  });
  el.addEventListener('mouseleave', hideChartTooltip);
}

export function segmentHtml(title: string, rows: Array<[string, string, string]>): string {
  return (
    `<div class="edgex-tt-head">${title}</div>` +
    rows
      .map(
        ([color, label, value]) =>
          `<div class="edgex-tt-row"><span class="edgex-tt-dot" style="background:${color}"></span><span class="edgex-tt-label">${label}</span><span class="edgex-tt-value">${value}</span></div>`,
      )
      .join('')
  );
}
