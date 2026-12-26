// @ts-nocheck
// Origins behaviour: supplied design ka script convert kiya, saath me
// KPI count-up aur bar hover detail. Smooth load CSS se, Lenis main se.
import { attachSegmentHover, segmentHtml } from '../../lib/chart-hover';

export function initOrigins(): void {
  var els = document.querySelectorAll('.count-up');
  var duration = 1400;
  var stagger = 110;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var start = performance.now();
  function step(now) {
    var allDone = true;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var target = parseFloat(el.getAttribute('data-target') || '0');
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var progress = reduced ? 1 : Math.min(Math.max((now - start - i * stagger) / duration, 0), 1);
      var eased = progress >= 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      var text = (target * eased).toFixed(decimals);
      if (el.getAttribute('data-comma')) text = Number(text).toLocaleString('en-US');
      el.textContent = text + suffix;
      if (progress < 1) allDone = false;
    }
    if (!allDone) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);

  document.querySelectorAll('main .bar-fill-animate').forEach(function (bar) {
    var width = (bar.className.match(/w-\[(\d+)%\]/) || [])[1];
    if (width) attachSegmentHover(bar.parentElement || bar, segmentHtml('Origins', [['#E87A3E', 'Value', width + '%']]));
  });


    (function () {
      const originDetails = {
        'origin-1': { host: 'origin-ap-01.acme.io', region: 'ap-south-1', probe: 'GET /healthz · 15s', shield: 'Mumbai L2 Active', status: 'Last probe: 200 OK (48ms)' },
        'origin-2': { host: 'origin-eu-02.acme.io', region: 'eu-central-1', probe: 'GET /healthz · 15s', shield: 'Frankfurt L2 Active', status: 'Last probe: 200 OK (62ms)' },
        'origin-3': { host: 'origin-us-01.acme.io', region: 'us-east-1', probe: 'GET /healthz · 10s', shield: 'Virginia L2 Active', status: 'Last probe: 200 OK (194ms)' },
        'origin-4': { host: 's3-media.acme.io', region: 'global-s3', probe: 'HEAD /ping.txt · 30s', shield: 'Global Edge Shield', status: 'Last probe: 200 OK (34ms)' }
      };

      const rows = document.querySelectorAll('#origins-tbody tr');
      const hostEl = document.getElementById('origin-inspector-host');
      const regEl = document.getElementById('origin-inspector-region');
      const probeEl = document.getElementById('origin-inspector-probe');
      const shieldEl = document.getElementById('origin-inspector-shield');
      const badgeEl = document.getElementById('probe-status-badge');

      rows.forEach((row) => {
        row.addEventListener('click', () => {
          const id = row.getAttribute('data-origin-id');
          const d = originDetails[id];
          if (!d) return;
          rows.forEach((r) => r.classList.remove('bg-nav-active/50'));
          row.classList.add('bg-nav-active/50');
          hostEl.textContent = d.host;
          regEl.textContent = d.region;
          probeEl.textContent = d.probe;
          shieldEl.textContent = d.shield;
          badgeEl.querySelector('span').textContent = d.status;
        });
      });

      let currentTab = 'all';
      const searchInput = document.getElementById('origin-search-input');
      const tabButtons = document.querySelectorAll('[data-origin-tab]');

      function applyOriginFilters() {
        const q = (searchInput.value || '').trim().toLowerCase();
        rows.forEach((row) => {
          const health = row.getAttribute('data-health');
          const hay = (row.getAttribute('data-search') || '').toLowerCase();
          const tabMatch = currentTab === 'all' || health === currentTab;
          const searchMatch = !q || hay.includes(q);
          row.classList.toggle('hidden', !(tabMatch && searchMatch));
        });
      }

      tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          currentTab = btn.getAttribute('data-origin-tab');
          tabButtons.forEach((b) => {
            const active = b === btn;
            b.setAttribute('aria-selected', String(active));
            b.className = active
              ? 'px-2.5 py-1 rounded-sm bg-nav-active text-on-nav-active border border-accent/20 transition-colors duration-state-change'
              : 'px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change';
          });
          applyOriginFilters();
        });
      });

      searchInput.addEventListener('input', applyOriginFilters);

      let toastTimer = null;
      function showToast(msg) {
        const t = document.getElementById('edgex-toast');
        const m = document.getElementById('edgex-toast-msg');
        if (!t || !m) return;
        m.textContent = msg;
        t.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => t.classList.add('hidden'), 2600);
      }

      const drawer = document.getElementById('origin-drawer');
      document.getElementById('add-origin-btn').addEventListener('click', () => drawer.classList.remove('hidden'));
      document.getElementById('origin-drawer-close').addEventListener('click', () => drawer.classList.add('hidden'));
      document.getElementById('origin-drawer-cancel').addEventListener('click', () => drawer.classList.add('hidden'));
      document.getElementById('origin-drawer-backdrop').addEventListener('click', () => drawer.classList.add('hidden'));
      document.getElementById('origin-drawer-save').addEventListener('click', () => {
        const host = (document.getElementById('origin-host-input').value || '').trim() || 'origin-sg-01.acme.io';
        const region = document.getElementById('origin-region-select').value;
        const weight = document.getElementById('origin-weight-input').value || '25';
        const healthPath = (document.getElementById('origin-health-path').value || '').trim() || '/healthz';
        const tbody = document.getElementById('origins-tbody');
        const newId = 'origin-' + (tbody.querySelectorAll('tr').length + 1);
        originDetails[newId] = { host: host, region: region.split(' ')[0], probe: 'GET ' + healthPath + ' · 15s', shield: region.split(' ')[0] + ' L2 Active', status: 'Last probe: 200 OK (28ms)' };
        const tr = document.createElement('tr');
        tr.setAttribute('data-origin-id', newId);
        tr.setAttribute('data-health', 'healthy');
        tr.setAttribute('data-search', (host + ' ' + region).toLowerCase());
        tr.className = 'hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change';
        tr.innerHTML =
          '<td class="py-3 px-4 whitespace-nowrap"><div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-success-solid shrink-0"></span><span class="font-mono text-mono-md text-on-surface">' + host + '</span></div></td>' +
          '<td class="py-3 px-4 whitespace-nowrap"><span class="font-body text-body-sm text-on-surface-variant">' + region + ' · Primary</span></td>' +
          '<td class="py-3 px-4 whitespace-nowrap"><span class="font-mono text-mono-sm text-on-surface-variant">HTTPS · TLS 1.3</span></td>' +
          '<td class="py-3 px-4 text-right whitespace-nowrap"><span class="font-mono text-mono-md text-on-success tabular-nums">28ms</span></td>' +
          '<td class="py-3 px-4 text-right whitespace-nowrap"><span class="font-mono text-mono-md text-on-surface tabular-nums">0.00%</span></td>' +
          '<td class="py-3 px-4 text-right whitespace-nowrap"><span class="font-mono text-mono-md text-on-surface tabular-nums">' + weight + '%</span></td>' +
          '<td class="py-3 px-4 text-right whitespace-nowrap"><span class="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success"><span class="font-label text-label-sm">Healthy</span></span></td>';
        tr.addEventListener('click', () => {
          const d = originDetails[newId];
          document.querySelectorAll('#origins-tbody tr').forEach((r) => r.classList.remove('bg-nav-active/50'));
          tr.classList.add('bg-nav-active/50');
          hostEl.textContent = d.host;
          regEl.textContent = d.region;
          probeEl.textContent = d.probe;
          shieldEl.textContent = d.shield;
          badgeEl.querySelector('span').textContent = d.status;
        });
        tbody.appendChild(tr);
        drawer.classList.add('hidden');
        showToast('Added upstream origin: ' + host);
      });
      document.getElementById('run-probe-btn').addEventListener('click', () => {
        badgeEl.querySelector('span').textContent = 'Probe complete: 200 OK (42ms)';
        showToast('Health probe completed across all 4 origin pools');
      });

      // Sidebar links & workspace buttons feedback
      document.querySelectorAll('aside a, aside button').forEach((el) => {
        el.addEventListener('click', (e) => {
          const href = el.getAttribute('href');
          if (href && !href.startsWith('#')) return;
          if (el.id === 'sidebar-zone-btn' || el.classList.contains('sidebar-zone-option')) return;
          if (href) e.preventDefault();
          const label = (el.textContent || el.getAttribute('aria-label') || 'Action').trim().replace(/\s+/g, ' ');
          showToast('Navigated: ' + label.slice(0, 36));
        });
      });

      // Topbar Popovers, Global Search (⌘K) & Deploy Modal
      const popovers = [
        { btn: document.getElementById('zone-dropdown-btn'), menu: document.getElementById('zone-dropdown-menu') },
        { btn: document.getElementById('env-dropdown-btn'), menu: document.getElementById('env-dropdown-menu') },
        { btn: document.getElementById('global-time-btn'), menu: document.getElementById('global-time-menu') },
        { btn: document.getElementById('notifications-btn'), menu: document.getElementById('notifications-popover') },
        { btn: document.getElementById('help-btn'), menu: document.getElementById('help-popover') }
      ];

      function closeAllPopovers(except) {
        popovers.forEach((p) => {
          if (p.menu && p.menu !== except) {
            p.menu.classList.add('hidden');
            if (p.btn) p.btn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      popovers.forEach((p) => {
        if (!p.btn || !p.menu) return;
        p.btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const isHidden = p.menu.classList.contains('hidden');
          closeAllPopovers(p.menu);
          p.menu.classList.toggle('hidden', !isHidden);
          p.btn.setAttribute('aria-expanded', String(isHidden));
        });
      });

      document.addEventListener('click', (e) => {
        const inside = popovers.some((p) => p.menu && (p.menu.contains(e.target) || (p.btn && p.btn.contains(e.target))));
        if (!inside) closeAllPopovers(null);
      });

      document.querySelectorAll('.zone-option').forEach((opt) => {
        opt.addEventListener('click', () => {
          const zone = opt.getAttribute('data-zone');
          const lbl = document.getElementById('zone-dropdown-label');
          if (lbl) lbl.textContent = zone;
          document.querySelectorAll('.zone-option').forEach((o) => {
            o.className = o === opt
              ? 'zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface bg-nav-active'
              : 'zone-option w-full text-left px-3 py-1.5 font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest';
          });
          closeAllPopovers(null);
          showToast('Zone: ' + zone);
        });
      });

      document.querySelectorAll('.env-option').forEach((opt) => {
        opt.addEventListener('click', () => {
          const env = opt.getAttribute('data-env');
          const dot = opt.getAttribute('data-dot');
          const lbl = document.getElementById('env-dropdown-label');
          const dotEl = document.getElementById('env-status-dot');
          if (lbl) lbl.textContent = env;
          if (dotEl && dot) dotEl.className = 'w-2 h-2 rounded-full ' + dot;
          closeAllPopovers(null);
          showToast('Environment: ' + env);
        });
      });

      document.querySelectorAll('.time-option').forEach((opt) => {
        opt.addEventListener('click', () => {
          const t = opt.getAttribute('data-time');
          const lbl = document.getElementById('global-time-label');
          if (lbl) lbl.textContent = t;
          closeAllPopovers(null);
          showToast('Time window: ' + t);
        });
      });

      const refreshBtn = document.getElementById('refresh-btn');
      if (refreshBtn) refreshBtn.addEventListener('click', () => showToast('Origin health refreshed'));

      const markReadBtn = document.getElementById('mark-all-read-btn');
      if (markReadBtn) {
        markReadBtn.addEventListener('click', () => {
          const dot = document.getElementById('notifications-dot');
          if (dot) dot.classList.add('hidden');
          closeAllPopovers(null);
          showToast('All notifications marked as read');
        });
      }

      const profileBtn = document.getElementById('profile-btn');
      if (profileBtn) profileBtn.addEventListener('click', () => window.location.href = '/settings/');

      // Global Search Command Palette (⌘K)
      const cmdkModal = document.getElementById('cmdk-modal');
      const cmdkInput = document.getElementById('cmdk-input');
      const cmdkResults = document.getElementById('cmdk-results');
      const cmdkClose = document.getElementById('cmdk-close');
      const cmdkBackdrop = document.getElementById('cmdk-backdrop');
      const searchTrigger = document.getElementById('global-search-trigger');
      const searchIndex = [
        { type: 'Origin', title: 'origin-ap-01.acme.io (Mumbai)', meta: '48ms · Healthy', action: 'origin', target: 'origin-1' },
        { type: 'Origin', title: 'origin-eu-02.acme.io (Frankfurt)', meta: '62ms · Healthy', action: 'origin', target: 'origin-2' },
        { type: 'Origin', title: 'origin-us-01.acme.io (Virginia)', meta: '194ms · Elevated', action: 'origin', target: 'origin-3' },
        { type: 'Origin', title: 's3-media.acme.io (Global S3)', meta: '34ms · Healthy', action: 'origin', target: 'origin-4' },
        { type: 'Action', title: 'Run Health Probe', meta: 'All Pools', action: 'probe', target: '' },
        { type: 'Action', title: 'Add Upstream Origin', meta: 'New Pool', action: 'add-origin', target: '' },
        { type: 'Action', title: 'Deploy Edge Configuration', meta: '142 PoPs', action: 'deploy', target: '' }
      ];
      let cmdkIdx = 0;
      let cmdkFiltered = searchIndex.slice();

      function renderCmdk(q) {
        if (!cmdkResults) return;
        const term = (q || '').trim().toLowerCase();
        cmdkFiltered = searchIndex.filter((it) => !term || it.title.toLowerCase().includes(term) || it.type.toLowerCase().includes(term));
        if (cmdkIdx >= cmdkFiltered.length) cmdkIdx = 0;
        if (!cmdkFiltered.length) {
          cmdkResults.innerHTML = '<div class="px-4 py-6 text-center font-body text-body-sm text-on-surface-variant">No matching origins or actions.</div>';
          return;
        }
        cmdkResults.innerHTML = cmdkFiltered.map((it, i) =>
          '<button type="button" data-cmdk-idx="' + i + '" class="cmdk-item w-full text-left px-3 py-2 rounded flex items-center justify-between gap-3 ' + (i === cmdkIdx ? 'bg-nav-active border border-accent/40' : 'hover:bg-surface-container-highest border border-transparent') + '">' +
          '<div class="flex items-center gap-2.5 min-w-0"><span class="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant shrink-0">' + it.type + '</span><span class="font-body text-body-sm text-on-surface truncate">' + it.title + '</span></div>' +
          '<span class="font-mono text-mono-sm text-on-surface-variant shrink-0">' + it.meta + '</span></button>'
        ).join('');
        cmdkResults.querySelectorAll('.cmdk-item').forEach((btn) => {
          btn.addEventListener('click', () => runCmdkItem(cmdkFiltered[parseInt(btn.getAttribute('data-cmdk-idx'), 10)]));
        });
      }

      function runCmdkItem(item) {
        if (!item) return;
        closeCmdk();
        if (item.action === 'origin') {
          const r = document.querySelector('tr[data-origin-id="' + item.target + '"]');
          if (r) r.click();
          showToast('Selected ' + item.title);
        } else if (item.action === 'probe') {
          document.getElementById('run-probe-btn').click();
        } else if (item.action === 'add-origin') {
          drawer.classList.remove('hidden');
        } else if (item.action === 'deploy') {
          openDeployModal();
        }
      }

      function openCmdk() {
        if (!cmdkModal) return;
        closeAllPopovers(null);
        cmdkModal.classList.remove('hidden');
        cmdkIdx = 0;
        if (cmdkInput) {
          cmdkInput.value = '';
          renderCmdk('');
          setTimeout(() => cmdkInput.focus(), 20);
        }
      }
      function closeCmdk() { if (cmdkModal) cmdkModal.classList.add('hidden'); }

      if (searchTrigger) searchTrigger.addEventListener('click', openCmdk);
      if (cmdkClose) cmdkClose.addEventListener('click', closeCmdk);
      if (cmdkBackdrop) cmdkBackdrop.addEventListener('click', closeCmdk);
      if (cmdkInput) {
        cmdkInput.addEventListener('input', () => { cmdkIdx = 0; renderCmdk(cmdkInput.value); });
        cmdkInput.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); cmdkIdx = (cmdkIdx + 1) % Math.max(1, cmdkFiltered.length); renderCmdk(cmdkInput.value); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); cmdkIdx = (cmdkIdx - 1 + cmdkFiltered.length) % Math.max(1, cmdkFiltered.length); renderCmdk(cmdkInput.value); }
          else if (e.key === 'Enter' && cmdkFiltered[cmdkIdx]) { e.preventDefault(); runCmdkItem(cmdkFiltered[cmdkIdx]); }
        });
      }

      // Deploy Modal
      const deployModal = document.getElementById('deploy-modal');
      const deployBtn = document.getElementById('deploy-btn');
      const deployBackdrop = document.getElementById('deploy-backdrop');
      const deployCancel = document.getElementById('deploy-cancel');
      const deployConfirm = document.getElementById('deploy-confirm');
      function openDeployModal() { if (deployModal) { closeAllPopovers(null); deployModal.classList.remove('hidden'); } }
      function closeDeployModal() { if (deployModal) deployModal.classList.add('hidden'); }
      if (deployBtn) deployBtn.addEventListener('click', openDeployModal);
      if (deployBackdrop) deployBackdrop.addEventListener('click', closeDeployModal);
      if (deployCancel) deployCancel.addEventListener('click', closeDeployModal);
      if (deployConfirm) {
        deployConfirm.addEventListener('click', () => {
          const cfg = document.getElementById('deploy-config').value;
          const tgt = document.getElementById('deploy-target').value;
          closeDeployModal();
          showToast('Deployed ' + cfg + ' to ' + tgt);
        });
      }

      document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          if (cmdkModal && !cmdkModal.classList.contains('hidden')) closeCmdk();
          else openCmdk();
        } else if (e.key === 'Escape') {
          closeCmdk();
          closeDeployModal();
          drawer.classList.add('hidden');
          closeAllPopovers(null);
        }
      });
    })();
  
}
