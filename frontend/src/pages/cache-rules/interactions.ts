// @ts-nocheck
// Cache Rules behaviour: supplied design ka script convert kiya (rule
// inspector, toggles, filter tabs, simulator, purge, drawer, popovers,
// Cmd+K, deploy modal), saath me KPI count-up aur bar hover detail.
import { attachSegmentHover, segmentHtml } from '../../lib/chart-hover';

export function initCacheRules(): void {
  // Bade KPI number count up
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
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) allDone = false;
    }
    if (!allDone) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);

  // KPI bar hover detail
  var bars = document.querySelectorAll('main .bar-fill-animate');
  var barLabels = [
    ['Active Rules', '6 / 7 enabled · 1 paused'],
    ['Rule Hit Ratio', '94.2% · 1.17M hits'],
    ['Origin Offload', '91.8% · 412 GB saved'],
  ];
  for (var q = 0; q < bars.length && q < barLabels.length; q++) {
    attachSegmentHover(
      bars[q].parentElement || bars[q],
      segmentHtml(barLabels[q][0], [['#E87A3E', 'Value', barLabels[q][1]]]),
    );
  }

    (function () {
      const ruleDetails = {
        'rule-1': {
          title: 'Static Assets Immutable',
          priority: '#1',
          expr: 'http.request.uri.path matches "^/static/.*"',
          key: 'scheme + host + path + accept-encoding',
          h1: 'Cache-Control: public, max-age=2592000, immutable',
          h2: 'X-EdgeX-Tier: L1-Edge'
        },
        'rule-2': {
          title: 'Media & WebP CDN',
          priority: '#2',
          expr: 'http.request.uri.path matches "^/media/images/.*"',
          key: 'scheme + host + path + accept-image-format',
          h1: 'Cache-Control: public, max-age=604800',
          h2: 'Vary: Accept'
        },
        'rule-3': {
          title: 'Product Catalog API',
          priority: '#3',
          expr: 'http.request.uri.path starts_with "/api/v2/catalog/" and method == "GET"',
          key: 'scheme + host + path + query(currency,locale)',
          h1: 'Cache-Control: public, s-maxage=300, stale-while-revalidate=1800',
          h2: 'Cache-Tag: catalog-v2'
        },
        'rule-4': {
          title: 'Marketing Landing Pages',
          priority: '#4',
          expr: 'http.request.uri.path in {"/", "/pricing"} or starts_with "/docs/"',
          key: 'scheme + host + path + cookie(ab_variant)',
          h1: 'Cache-Control: public, max-age=600, s-maxage=3600',
          h2: 'Vary: Accept-Encoding'
        },
        'rule-5': {
          title: 'Auth & Session Endpoints',
          priority: '#5',
          expr: 'http.request.uri.path starts_with "/api/auth/" or starts_with "/oauth/"',
          key: 'Bypass (no cache key generated)',
          h1: 'Cache-Control: private, no-store, max-age=0',
          h2: 'X-EdgeX-Cache: BYPASS'
        },
        'rule-6': {
          title: 'Checkout & Cart Mutations',
          priority: '#6',
          expr: 'http.request.uri.path starts_with "/api/checkout/" and method in {"POST","PUT"}',
          key: 'Bypass (origin direct)',
          h1: 'Cache-Control: private, no-cache',
          h2: 'X-EdgeX-Cache: BYPASS'
        },
        'rule-7': {
          title: 'GraphQL Read Queries',
          priority: '#7',
          expr: 'http.request.uri.path == "/graphql" and query.op == "GetFeed"',
          key: 'scheme + host + path + query(op,cursor)',
          h1: 'Cache-Control: public, s-maxage=120, stale-while-revalidate=300',
          h2: 'X-EdgeX-Status: PAUSED'
        }
      };

      let selectedRuleId = 'rule-1';
      const rows = document.querySelectorAll('#cache-rules-tbody tr');
      const titleEl = document.getElementById('inspector-title');
      const prioEl = document.getElementById('inspector-priority');
      const exprEl = document.getElementById('inspector-expr');
      const keyEl = document.getElementById('inspector-key');
      const h1El = document.getElementById('inspector-header-1');
      const h2El = document.getElementById('inspector-header-2');

      rows.forEach((row) => {
        row.addEventListener('click', (e) => {
          if (e.target.closest('button[role="switch"]')) return;
          const id = row.getAttribute('data-rule-id');
          const d = ruleDetails[id];
          if (!d) return;
          selectedRuleId = id;

          rows.forEach((r) => r.classList.remove('bg-nav-active/50'));
          row.classList.add('bg-nav-active/50');

          titleEl.textContent = d.title;
          prioEl.textContent = d.priority;
          exprEl.textContent = d.expr;
          keyEl.textContent = d.key;
          h1El.textContent = d.h1;
          h2El.textContent = d.h2;
        });
      });

      // Toggle switches
      document.querySelectorAll('button[data-toggle-rule]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const checked = btn.getAttribute('aria-checked') === 'true';
          const next = !checked;
          btn.setAttribute('aria-checked', String(next));
          const knob = btn.querySelector('span');
          const row = btn.closest('tr');

          if (next) {
            btn.className = 'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-success-solid transition-colors duration-state-change';
            knob.className = 'inline-block h-3.5 w-3.5 translate-x-4 rounded-full bg-on-primary transition-transform duration-state-change';
            row.setAttribute('data-status', 'active');
          } else {
            btn.className = 'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-surface-container-highest border border-outline-variant transition-colors duration-state-change';
            knob.className = 'inline-block h-3.5 w-3.5 translate-x-1 rounded-full bg-on-surface-variant transition-transform duration-state-change';
            row.setAttribute('data-status', 'paused');
          }
        });
      });

      // Filter tabs & search
      let currentTab = 'all';
      const searchInput = document.getElementById('rule-search-input');
      const tabButtons = document.querySelectorAll('[data-filter-tab]');

      function applyFilters() {
        const q = (searchInput.value || '').trim().toLowerCase();
        rows.forEach((row) => {
          const status = row.getAttribute('data-status');
          const mode = row.getAttribute('data-mode');
          const hay = (row.getAttribute('data-search') || '').toLowerCase();

          let tabMatch = true;
          if (currentTab === 'active') tabMatch = status === 'active';
          else if (currentTab === 'paused') tabMatch = status === 'paused';
          else if (currentTab === 'bypass') tabMatch = mode === 'bypass';

          const searchMatch = !q || hay.includes(q);
          row.classList.toggle('hidden', !(tabMatch && searchMatch));
        });
      }

      tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          currentTab = btn.getAttribute('data-filter-tab');
          tabButtons.forEach((b) => {
            const active = b === btn;
            b.setAttribute('aria-selected', String(active));
            b.className = active
              ? 'px-2.5 py-1 rounded-sm bg-nav-active text-on-nav-active border border-accent/20 transition-colors duration-state-change'
              : 'px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change';
          });
          applyFilters();
        });
      });

      searchInput.addEventListener('input', applyFilters);

      // URL Match Simulator
      const testBtn = document.getElementById('test-url-btn');
      const testInput = document.getElementById('test-url-input');
      const testResult = document.getElementById('test-url-result');
      testBtn.addEventListener('click', () => {
        const val = (testInput.value || '').toLowerCase();
        if (val.includes('/static/')) {
          testResult.textContent = 'Matched #1 · HIT (30d)';
          testResult.className = 'font-mono text-mono-sm text-on-success';
        } else if (val.includes('/media/images/')) {
          testResult.textContent = 'Matched #2 · HIT (7d)';
          testResult.className = 'font-mono text-mono-sm text-on-success';
        } else if (val.includes('/api/v2/catalog')) {
          testResult.textContent = 'Matched #3 · SWR (5m / 30m)';
          testResult.className = 'font-mono text-mono-sm text-accent';
        } else if (val.includes('/api/auth') || val.includes('/api/checkout')) {
          testResult.textContent = 'Matched #5 · BYPASS (0s)';
          testResult.className = 'font-mono text-mono-sm text-on-warning';
        } else {
          testResult.textContent = 'Default Origin · MISS';
          testResult.className = 'font-mono text-mono-sm text-on-surface-variant';
        }
      });

      // Toast helper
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

      // Quick Purge feedback
      const purgeBtn = document.getElementById('purge-submit-btn');
      const purgeInput = document.getElementById('purge-target-input');
      const purgeFeedback = document.getElementById('purge-feedback');
      const scrollPurgeBtn = document.getElementById('scroll-purge-btn');
      purgeBtn.addEventListener('click', () => {
        const target = (purgeInput && purgeInput.value.trim()) || '/static/*';
        purgeFeedback.textContent = 'Purged "' + target + '" across 142 edge PoPs in 118ms.';
        purgeFeedback.classList.remove('hidden');
        showToast('Cache purged: ' + target);
      });
      scrollPurgeBtn.addEventListener('click', () => {
        document.getElementById('purge-panel').scrollIntoView({ behavior: 'smooth' });
        if (purgeInput) purgeInput.focus();
      });

      // Slide-over Create / Edit Rule Drawer
      const drawer = document.getElementById('rule-drawer');
      const drawerHeading = document.getElementById('drawer-heading');
      const drawerBadge = document.getElementById('drawer-badge');
      const drawerName = document.getElementById('drawer-rule-name');
      const drawerExpr = document.getElementById('drawer-rule-expr');
      const drawerKey = document.getElementById('drawer-rule-key');
      const drawerMode = document.getElementById('drawer-rule-mode');
      const drawerTtl = document.getElementById('drawer-rule-ttl');
      const drawerSaveStatus = document.getElementById('drawer-save-status');
      let drawerAction = 'create';

      function openDrawer(mode) {
        drawerAction = mode;
        drawerSaveStatus.classList.add('hidden');
        if (mode === 'edit') {
          const d = ruleDetails[selectedRuleId] || ruleDetails['rule-1'];
          drawerHeading.textContent = 'Edit Cache Rule';
          drawerBadge.textContent = d.priority;
          drawerName.value = d.title;
          drawerExpr.value = d.expr;
          drawerKey.value = d.key;
        } else {
          drawerHeading.textContent = 'Create Cache Rule';
          drawerBadge.textContent = '#' + (document.querySelectorAll('#cache-rules-tbody tr').length + 1);
          drawerName.value = '';
          drawerExpr.value = 'http.request.uri.path starts_with "/assets/"';
          drawerKey.value = 'scheme + host + path + accept-encoding';
        }
        drawer.classList.remove('hidden');
      }

      function closeDrawer() {
        drawer.classList.add('hidden');
      }

      document.getElementById('new-rule-btn').addEventListener('click', () => openDrawer('create'));
      document.getElementById('edit-rule-btn').addEventListener('click', () => openDrawer('edit'));
      document.getElementById('drawer-close-btn').addEventListener('click', closeDrawer);
      document.getElementById('drawer-cancel-btn').addEventListener('click', closeDrawer);
      document.getElementById('rule-drawer-backdrop').addEventListener('click', closeDrawer);
      document.getElementById('drawer-save-btn').addEventListener('click', () => {
        const nameVal = (drawerName.value || '').trim() || 'Custom Edge Rule';
        const exprVal = (drawerExpr.value || '').trim();
        const keyVal = (drawerKey.value || '').trim();
        const modeVal = drawerMode ? drawerMode.value : 'Cache Everything';
        const ttlVal = drawerTtl ? drawerTtl.value : '1h';

        if (drawerAction === 'edit' && ruleDetails[selectedRuleId]) {
          const d = ruleDetails[selectedRuleId];
          d.title = nameVal;
          d.expr = exprVal;
          d.key = keyVal;
          titleEl.textContent = nameVal;
          exprEl.textContent = exprVal;
          keyEl.textContent = keyVal;
          const activeRow = document.querySelector('tr[data-rule-id="' + selectedRuleId + '"]');
          if (activeRow) {
            const titleCell = activeRow.querySelector('td:nth-child(2) span.font-title');
            if (titleCell) titleCell.textContent = nameVal;
          }
          showToast('Updated rule: ' + nameVal);
        } else {
          const tbody = document.getElementById('cache-rules-tbody');
          const nextNum = tbody.querySelectorAll('tr').length + 1;
          const newId = 'rule-' + nextNum;
          ruleDetails[newId] = {
            title: nameVal,
            priority: '#' + nextNum,
            expr: exprVal,
            key: keyVal,
            h1: 'Cache-Control: public, s-maxage=' + ttlVal,
            h2: 'X-EdgeX-Mode: ' + modeVal
          };
          const tr = document.createElement('tr');
          tr.setAttribute('data-rule-id', newId);
          tr.setAttribute('data-status', 'active');
          tr.setAttribute('data-mode', modeVal.toLowerCase().includes('bypass') ? 'bypass' : 'cache');
          tr.setAttribute('data-search', (nameVal + ' ' + exprVal).toLowerCase());
          tr.className = 'hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change';
          tr.innerHTML =
            '<td class="py-3 px-4 whitespace-nowrap"><div class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[15px] text-on-surface-variant" aria-hidden="true">drag_indicator</span><span class="font-mono text-mono-md text-on-surface-variant tabular-nums">#' + nextNum + '</span></div></td>' +
            '<td class="py-3 px-4"><div class="flex flex-col gap-0.5"><span class="font-title text-title-sm text-on-surface">' + nameVal + '</span><span class="font-mono text-mono-sm text-on-surface-variant">' + exprVal + '</span></div></td>' +
            '<td class="py-3 px-4 whitespace-nowrap"><span class="inline-flex items-center px-2 py-0.5 rounded bg-success text-on-success"><span class="font-label text-label-sm">' + modeVal + '</span></span></td>' +
            '<td class="py-3 px-4 whitespace-nowrap"><div class="flex items-center gap-2"><span class="font-mono text-mono-md text-on-surface tabular-nums">' + ttlVal + '</span><span class="font-body text-body-sm text-on-surface-variant">/</span><span class="font-mono text-mono-sm text-on-surface-variant">edge</span></div></td>' +
            '<td class="py-3 px-4 text-right whitespace-nowrap"><span class="font-mono text-mono-md text-on-success tabular-nums">100%</span></td>' +
            '<td class="py-3 px-4 text-right whitespace-nowrap"><span class="font-mono text-mono-md text-on-surface tabular-nums">0</span></td>' +
            '<td class="py-3 px-4 text-right whitespace-nowrap"><button type="button" role="switch" aria-checked="true" aria-label="Toggle ' + nameVal + '" class="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-success-solid transition-colors duration-state-change"><span class="inline-block h-3.5 w-3.5 translate-x-4 rounded-full bg-on-primary transition-transform duration-state-change"></span></button></td>';
          tbody.appendChild(tr);
          showToast('Created & deployed rule: ' + nameVal);
        }
        drawerSaveStatus.classList.remove('hidden');
        setTimeout(closeDrawer, 450);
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
      if (refreshBtn) refreshBtn.addEventListener('click', () => showToast('Cache rules synced with 142 PoPs'));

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
      if (profileBtn) profileBtn.addEventListener('click', () => { window.location.href = '/settings/'; });

      // Global Search Command Palette (⌘K)
      const cmdkModal = document.getElementById('cmdk-modal');
      const cmdkInput = document.getElementById('cmdk-input');
      const cmdkResults = document.getElementById('cmdk-results');
      const cmdkClose = document.getElementById('cmdk-close');
      const cmdkBackdrop = document.getElementById('cmdk-backdrop');
      const searchTrigger = document.getElementById('global-search-trigger');
      const searchIndex = [
        { type: 'Rule', title: 'Static Assets Immutable (#1)', meta: '99.4% HIT', action: 'rule', target: 'rule-1' },
        { type: 'Rule', title: 'Media & WebP CDN (#2)', meta: '97.8% HIT', action: 'rule', target: 'rule-2' },
        { type: 'Rule', title: 'Product Catalog API (#3)', meta: 'SWR 5m', action: 'rule', target: 'rule-3' },
        { type: 'Rule', title: 'Auth & Session Endpoints (#5)', meta: 'BYPASS', action: 'rule', target: 'rule-5' },
        { type: 'Action', title: 'Create New Cache Rule', meta: 'Shortcut N', action: 'new-rule', target: '' },
        { type: 'Action', title: 'Quick Purge Cache', meta: '< 150ms', action: 'purge', target: '' },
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
          cmdkResults.innerHTML = '<div class="px-4 py-6 text-center font-body text-body-sm text-on-surface-variant">No matching rules or actions.</div>';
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
        if (item.action === 'rule') {
          const r = document.querySelector('tr[data-rule-id="' + item.target + '"]');
          if (r) r.click();
          showToast('Selected ' + item.title);
        } else if (item.action === 'new-rule') {
          openDrawer('create');
        } else if (item.action === 'purge') {
          document.getElementById('purge-panel').scrollIntoView({ behavior: 'smooth' });
          if (purgeInput) purgeInput.focus();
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

      // Cache URL Simulator
      const simCacheBtn = document.getElementById('sim-cache-run');
      const simCacheInput = document.getElementById('sim-cache-url');
      const simCacheRes = document.getElementById('sim-cache-result');
      if (simCacheBtn) {
        simCacheBtn.addEventListener('click', () => {
          const u = (simCacheInput.value || '').trim().toLowerCase();
          if (u.startsWith('/static/') || u.endsWith('.js') || u.endsWith('.css')) {
            simCacheRes.className = 'px-2.5 py-1 rounded bg-success text-on-success font-mono text-mono-sm';
            simCacheRes.textContent = 'HIT · #1 Static Assets (30d TTL)';
          } else if (u.startsWith('/images/') || u.endsWith('.webp') || u.endsWith('.png')) {
            simCacheRes.className = 'px-2.5 py-1 rounded bg-success text-on-success font-mono text-mono-sm';
            simCacheRes.textContent = 'HIT · #2 Media & WebP (14d TTL)';
          } else if (u.startsWith('/api/v2/') || u.includes('checkout') || u.includes('auth')) {
            simCacheRes.className = 'px-2.5 py-1 rounded bg-warning text-on-warning font-mono text-mono-sm';
            simCacheRes.textContent = 'BYPASS · #4 Dynamic API & Auth (No Cache)';
          } else {
            simCacheRes.className = 'px-2.5 py-1 rounded bg-surface-container-highest text-accent font-mono text-mono-sm';
            simCacheRes.textContent = 'SWR · #3 Default Edge Cache (4h TTL)';
          }
          showToast('Simulated cache lookup for ' + (u || '/'));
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
          closeDrawer();
          closeAllPopovers(null);
        }
      });
    })();
  
}
