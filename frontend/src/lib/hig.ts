// Apple HIG pass: light/dark appearance (system setting + toggle),
// chart keyboard/screen-reader summary, refresh pe animation replay band.
// Design/layout nahi badalta, sirf token values aur accessibility.
const KEY = 'edgex-theme';

function applyTheme(light: boolean) {
  document.documentElement.classList.toggle('light', light);
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    btn.setAttribute('aria-label', light ? 'Switch to dark appearance' : 'Switch to light appearance');
    btn.setAttribute('aria-pressed', String(light));
    const icon = btn.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = light ? 'dark_mode' : 'light_mode';
  }
}

function finalNumbers() {
  document.querySelectorAll('.count-up').forEach((node) => {
    const el = node as HTMLElement;
    const target = parseFloat(el.getAttribute('data-target') || '0');
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    let text = target.toFixed(decimals);
    if (el.getAttribute('data-comma')) text = Number(text).toLocaleString('en-US');
    el.textContent = text + suffix;
  });
}

function stopReplay() {
  document.documentElement.classList.add('animations-done');
  finalNumbers();
}

function chartSummary(el: Element): string {
  const card = el.closest('article, section');
  const text = (card?.textContent || el.getAttribute('aria-label') || '')
    .replace(/\s+/g, ' ').trim().slice(0, 240);
  return text;
}

function initCharts() {
  const charts = document.querySelectorAll(
    'svg[aria-label*="chart" i], #live-throughput-chart',
  );
  charts.forEach((node, i) => {
    const el = node as HTMLElement;
    if (el.dataset.higReady) return;
    el.dataset.higReady = '1';
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'img');
    const label = el.getAttribute('aria-label') || 'Chart';
    const summary = chartSummary(el);
    const id = `chart-summary-${i}`;
    const p = document.createElement('p');
    p.id = id;
    p.className = 'sr-only';
    p.textContent = `${label}. ${summary}`;
    el.insertAdjacentElement('afterend', p);
    el.setAttribute('aria-describedby', id);
    el.setAttribute('aria-label', `${label}. ${summary}`);
    // Keyboard focus pe wahi detail dikhe jo hover pe milti hai
    el.addEventListener('focus', () => {
      let tip = document.getElementById('hig-chart-tip');
      if (!tip) {
        tip = document.createElement('div');
        tip.id = 'hig-chart-tip';
        tip.className = 'edgex-chart-tooltip is-visible';
        document.body.appendChild(tip);
      }
      const r = el.getBoundingClientRect();
      tip.textContent = summary;
      tip.style.maxWidth = '320px';
      tip.style.whiteSpace = 'normal';
      tip.style.transform = `translate(${Math.max(8, r.left)}px, ${Math.max(8, r.bottom + 8)}px)`;
      tip.style.opacity = '1';
    });
    el.addEventListener('blur', () => {
      const tip = document.getElementById('hig-chart-tip');
      if (tip) tip.style.opacity = '0';
    });
  });
}

function initLiveRegions() {
  // Polling/count-up number screen reader ko beech me na tokain:
  // badge role=status (implicit polite) hatao, live value announce off,
  // sirf toast (zaroori alert/result) polite announce ho.
  document.querySelectorAll('[data-component-type="badge"][role="status"]')
    .forEach((el) => el.removeAttribute('role'));
  document.querySelectorAll('#live-throughput-value, .count-up, #map-zoom-badge')
    .forEach((el) => { el.setAttribute('aria-live', 'off'); el.setAttribute('aria-atomic', 'false'); });
  document.querySelectorAll('#edgex-toast, #save-toast, #action-status-toast')
    .forEach((el) => { el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); });
}

function initNodeLinks() {
  document.querySelectorAll('[data-node-link]').forEach((node) => {
    const el = node as HTMLElement;
    if (el.dataset.nodeReady) return;
    el.dataset.nodeReady = '1';
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'link');
    el.setAttribute('aria-label', `Open ${el.dataset.nodeLink} node detail`);
    const go = () => { window.location.href = `/edge-network/?node=${el.dataset.nodeLink}`; };
    el.addEventListener('click', go);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    });
  });
}

function initToggle() {
  if (document.getElementById('theme-toggle-btn')) return true;
  const header = document.querySelector('#root > div:first-child > div > header');
  const right = header?.lastElementChild;
  if (!header || !right) return false;
  const btn = document.createElement('button');
  btn.id = 'theme-toggle-btn';
  btn.type = 'button';
  btn.className =
    'inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors duration-state-change shrink-0';
  btn.innerHTML =
    '<span class="material-symbols-outlined text-[16px]" aria-hidden="true">light_mode</span>';
  btn.addEventListener('click', () => {
    const light = !document.documentElement.classList.contains('light');
    try { localStorage.setItem(KEY, light ? 'light' : 'dark'); } catch { /* private mode */ }
    applyTheme(light);
  });
  right.insertBefore(btn, right.firstChild);
  applyTheme(document.documentElement.classList.contains('light'));
  return true;
}

export function initHig() {
  let saved: string | null = null;
  try { saved = localStorage.getItem(KEY); } catch { /* private mode */ }
  const light = saved
    ? saved === 'light'
    : window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(light);

  // Refresh click: number seedha final, chart dobara draw nahi
  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t.closest('#replay-animations-btn')) {
      e.stopPropagation();
      e.preventDefault();
      stopReplay();
      const toast = document.getElementById('edgex-toast');
      const msg = document.getElementById('edgex-toast-msg');
      if (toast && msg) {
        msg.textContent = 'Telemetry refreshed';
        toast.hidden = false;
        setTimeout(() => { toast.hidden = true; }, 2600);
      }
    } else if (t.closest('.range-tab-btn')) {
      setTimeout(stopReplay, 0);
    }
  }, true);

  const ready = () => { initToggle(); initCharts(); initLiveRegions(); initNodeLinks(); };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(ready, 300));
  } else {
    setTimeout(ready, 300);
  }
  // Route change pe nayi screen ke chart/toggle bhi ready hon
  new MutationObserver(() => { initToggle(); initCharts(); initLiveRegions(); initNodeLinks(); })
    .observe(document.getElementById('root') || document.body, { childList: true, subtree: false });
}
