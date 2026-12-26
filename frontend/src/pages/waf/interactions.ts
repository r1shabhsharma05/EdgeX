// @ts-nocheck
// WAF & Security behaviour: supplied design ka script convert kiya, saath me
// KPI count-up aur bar hover detail. Smooth load CSS se, Lenis main se.
import { attachSegmentHover, segmentHtml } from '../../lib/chart-hover';

export function initWaf(): void {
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
    if (width) attachSegmentHover(bar.parentElement || bar, segmentHtml('WAF & Security', [['#E87A3E', 'Value', width + '%']]));
  });


    (function () {
      var toastEl = document.getElementById('toast');
      var toastMsg = document.getElementById('toast-msg');
      var toastTimer;
      function showToast(msg) {
        toastMsg.textContent = msg;
        toastEl.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.classList.add('hidden'); }, 2600);
      }

      // Topbar dropdowns
      function setupDropdown(btnId, menuId, optionClass, labelId, onSelect) {
        var btn = document.getElementById(btnId);
        var menu = document.getElementById(menuId);
        if (!btn || !menu) return;
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var isOpen = !menu.classList.contains('hidden');
          document.querySelectorAll('#zone-dropdown-menu, #env-dropdown-menu, #global-time-menu, #notifications-popover, #help-popover').forEach(function (m) { m.classList.add('hidden'); });
          if (!isOpen) menu.classList.remove('hidden');
        });
        menu.querySelectorAll('.' + optionClass).forEach(function (opt) {
          opt.addEventListener('click', function () {
            if (labelId) document.getElementById(labelId).textContent = opt.textContent.trim();
            menu.classList.add('hidden');
            if (onSelect) onSelect(opt);
          });
        });
      }

      setupDropdown('zone-dropdown-btn', 'zone-dropdown-menu', 'zone-option', 'zone-dropdown-label', function (opt) {
        showToast('Filtered WAF rules to ' + opt.dataset.zone);
      });
      setupDropdown('env-dropdown-btn', 'env-dropdown-menu', 'env-option', 'env-dropdown-label', function (opt) {
        document.getElementById('env-status-dot').className = 'w-2 h-2 rounded-full ' + (opt.dataset.dot || 'bg-success-solid');
        showToast('Switched environment to ' + opt.dataset.env);
      });
      setupDropdown('global-time-btn', 'global-time-menu', 'time-option', 'global-time-label', function (opt) {
        showToast('Updated security window: ' + opt.dataset.time);
      });

      document.getElementById('notifications-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        document.getElementById('notifications-popover').classList.toggle('hidden');
      });
      document.getElementById('mark-all-read-btn').addEventListener('click', function () {
        document.getElementById('notifications-dot').classList.add('hidden');
        document.getElementById('notifications-popover').classList.add('hidden');
        showToast('All notifications marked read');
      });
      document.getElementById('help-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        document.getElementById('help-popover').classList.toggle('hidden');
      });
      document.getElementById('refresh-btn').addEventListener('click', function () {
        showToast('WAF telemetry synced across 142 PoPs');
      });
      document.getElementById('deploy-btn').addEventListener('click', function () {
        showToast('WAF ruleset deployed to production edge');
      });
      document.addEventListener('click', function () {
        document.querySelectorAll('#zone-dropdown-menu, #env-dropdown-menu, #global-time-menu, #notifications-popover, #help-popover').forEach(function (m) { m.classList.add('hidden'); });
      });

      // Under Attack Mode Toggle
      var uamOn = false;
      document.getElementById('uam-btn').addEventListener('click', function () {
        uamOn = !uamOn;
        document.getElementById('uam-label').textContent = 'Under Attack Mode: ' + (uamOn ? 'ON' : 'Off');
        document.getElementById('uam-badge').querySelector('span:last-child').textContent = uamOn ? 'Under Attack Mode · Strict' : 'Shield Active · 142 PoPs';
        showToast(uamOn ? 'Under Attack Mode activated across 142 PoPs' : 'Under Attack Mode disabled');
      });

      // In-page Tabs
      document.querySelectorAll('.waf-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          document.querySelectorAll('.waf-tab').forEach(function (t) {
            t.setAttribute('aria-selected', 'false');
            t.className = 'waf-tab px-3 py-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-md';
          });
          tab.setAttribute('aria-selected', 'true');
          tab.className = 'waf-tab px-3 py-1.5 rounded bg-nav-active text-on-nav-active border border-accent/20 font-label text-label-md';
          document.querySelectorAll('.waf-panel').forEach(function (p) { p.classList.add('hidden'); });
          document.getElementById('panel-' + tab.dataset.tab).classList.remove('hidden');
          document.getElementById('waf-filter-bar').classList.toggle('hidden', tab.dataset.tab !== 'rules');
        });
      });

      // Rule Search & Action Filter
      function filterRules() {
        var q = document.getElementById('waf-search-input').value.toLowerCase();
        var act = document.getElementById('waf-action-filter').value;
        document.querySelectorAll('.waf-rule-row').forEach(function (row) {
          var matchText = row.dataset.name.toLowerCase().indexOf(q) !== -1;
          var matchAct = act === 'all' || row.dataset.action === act;
          row.classList.toggle('hidden', !(matchText && matchAct));
        });
      }
      document.getElementById('waf-search-input').addEventListener('input', filterRules);
      document.getElementById('waf-action-filter').addEventListener('change', filterRules);

      // Toggles & Deletes
      function bindRuleActions() {
        document.querySelectorAll('.waf-toggle').forEach(function (toggle) {
          toggle.onclick = function () {
            var checked = toggle.getAttribute('aria-checked') === 'true';
            var next = !checked;
            toggle.setAttribute('aria-checked', String(next));
            var isLarge = toggle.classList.contains('w-11');
            toggle.className = next
              ? 'waf-toggle ' + (isLarge ? 'w-11 h-6' : 'w-10 h-5') + ' rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0'
              : 'waf-toggle ' + (isLarge ? 'w-11 h-6' : 'w-10 h-5') + ' rounded-full bg-surface-container-highest border border-outline-variant p-0.5 transition-colors duration-state-change flex items-center justify-start shrink-0';
            showToast(toggle.dataset.setting + (next ? ' enabled' : ' disabled'));
          };
        });
        document.querySelectorAll('.delete-rule-btn').forEach(function (btn) {
          btn.onclick = function () {
            var row = btn.closest('.waf-rule-row');
            var name = row.dataset.name;
            row.remove();
            showToast('Removed rule: ' + name);
          };
        });
      }
      bindRuleActions();

      // Custom WAF Rule Builder + Create Rule Modal
      var ruleModal = document.getElementById('create-rule-modal');
      var builderRows = document.getElementById('builder-rows');
      var builderCombinator = document.getElementById('builder-combinator');
      var exprInput = document.getElementById('new-rule-expr');

      function syncExpressionPreview() {
        var comb = ' ' + builderCombinator.value + ' ';
        var parts = [];
        builderRows.querySelectorAll('.builder-row').forEach(function (row) {
          var field = row.querySelector('.builder-field').value;
          var op = row.querySelector('.builder-op').value;
          var val = row.querySelector('.builder-val').value.trim();
          if (!val) return;
          var formatted = (op === 'gt' || op === 'lt') ? val : ('"' + val + '"');
          parts.push('(' + field + ' ' + op + ' ' + formatted + ')');
        });
        if (parts.length > 0) exprInput.value = parts.join(comb);
      }

      function bindBuilderRow(row) {
        row.querySelector('.builder-field').addEventListener('change', syncExpressionPreview);
        row.querySelector('.builder-op').addEventListener('change', syncExpressionPreview);
        row.querySelector('.builder-val').addEventListener('input', syncExpressionPreview);
        row.querySelector('.remove-cond-btn').addEventListener('click', function () {
          if (builderRows.querySelectorAll('.builder-row').length > 1) {
            row.remove();
            syncExpressionPreview();
          } else {
            showToast('At least one condition is required');
          }
        });
      }
      builderRows.querySelectorAll('.builder-row').forEach(bindBuilderRow);
      builderCombinator.addEventListener('change', syncExpressionPreview);

      document.getElementById('add-condition-btn').addEventListener('click', function () {
        var first = builderRows.querySelector('.builder-row');
        var clone = first.cloneNode(true);
        clone.querySelector('.builder-field').value = 'cf.bot_score';
        clone.querySelector('.builder-op').value = 'lt';
        clone.querySelector('.builder-val').value = '30';
        builderRows.appendChild(clone);
        bindBuilderRow(clone);
        syncExpressionPreview();
      });

      document.getElementById('create-rule-btn').addEventListener('click', function () { ruleModal.classList.remove('hidden'); });
      document.getElementById('close-rule-modal').addEventListener('click', function () { ruleModal.classList.add('hidden'); });
      document.getElementById('cancel-rule-modal').addEventListener('click', function () { ruleModal.classList.add('hidden'); });
      document.getElementById('create-rule-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('new-rule-name').value.trim();
        var expr = exprInput.value.trim();
        var action = document.getElementById('new-rule-action').value;
        if (!name || !expr) return;
        var badgeClass = action === 'Block' ? 'bg-warning text-on-warning' : (action === 'Challenge' ? 'bg-surface-container-highest text-accent' : 'bg-surface-container-highest text-on-surface-variant');
        var tbody = document.getElementById('waf-rules-body');
        var tr = document.createElement('tr');
        tr.className = 'waf-rule-row hover:bg-surface-container-high/50 transition-colors duration-state-change';
        tr.dataset.name = name;
        tr.dataset.action = action;
        tr.innerHTML =
          '<td class="px-4 py-3"><div class="font-title text-title-sm text-on-surface">' + name + '</div><div class="font-mono text-mono-sm text-on-surface-variant">' + expr + '</div></td>' +
          '<td class="px-4 py-3"><span class="px-2 py-0.5 rounded ' + badgeClass + ' font-label text-label-sm">' + action + '</span></td>' +
          '<td class="px-4 py-3 font-mono text-mono-sm text-on-surface tabular-nums">0</td>' +
          '<td class="px-4 py-3"><button type="button" role="switch" aria-checked="true" data-setting="' + name + '" class="waf-toggle w-10 h-5 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end"><span class="w-4 h-4 rounded-full bg-on-primary"></span></button></td>' +
          '<td class="px-4 py-3 text-right"><button type="button" aria-label="Delete rule" class="delete-rule-btn text-on-surface-variant hover:text-on-warning"><span class="material-symbols-outlined text-[17px]">delete</span></button></td>';
        tbody.prepend(tr);
        bindRuleActions();
        ruleModal.classList.add('hidden');
        document.getElementById('new-rule-name').value = '';
        showToast('Deployed WAF rule: ' + name);
      });

      // Security Event Inspector Drawer
      var inspectorBackdrop = document.getElementById('event-inspector-backdrop');
      var currentInspRay = '8a4f9c2d1e7b031a';
      var currentInspIp = '118.92.18.204';
      var currentInspAsn = 'AS4589';

      document.querySelectorAll('.sec-event-row').forEach(function (row) {
        row.addEventListener('click', function () {
          currentInspRay = row.dataset.ray;
          currentInspIp = row.dataset.ip;
          currentInspAsn = row.dataset.asn.split(' ')[0];
          document.getElementById('insp-ray').textContent = 'Ray ID: ' + row.dataset.ray;
          document.getElementById('insp-action-badge').textContent = row.dataset.action;
          document.getElementById('insp-time').textContent = row.dataset.time;
          document.getElementById('insp-ip').textContent = row.dataset.ip;
          document.getElementById('insp-pop').textContent = row.dataset.pop;
          document.getElementById('insp-asn').textContent = row.dataset.asn;
          document.getElementById('insp-score').textContent = row.dataset.score + ' / 100';
          document.getElementById('insp-rule').textContent = row.dataset.rule;
          document.getElementById('insp-expr').textContent = row.dataset.expr;
          document.getElementById('insp-method').textContent = row.dataset.method;
          document.getElementById('insp-host').textContent = row.dataset.host;
          document.getElementById('insp-path').textContent = row.dataset.path;
          document.getElementById('insp-ua').textContent = row.dataset.ua;
          inspectorBackdrop.classList.remove('hidden');
        });
      });

      document.getElementById('close-event-inspector').addEventListener('click', function () { inspectorBackdrop.classList.add('hidden'); });
      inspectorBackdrop.addEventListener('click', function (e) { if (e.target === inspectorBackdrop) inspectorBackdrop.classList.add('hidden'); });
      document.getElementById('insp-allow-ip').addEventListener('click', function () {
        inspectorBackdrop.classList.add('hidden');
        showToast('Added ' + currentInspIp + ' to IP allowlist');
      });
      document.getElementById('insp-block-asn').addEventListener('click', function () {
        inspectorBackdrop.classList.add('hidden');
        showToast('Blocked ' + currentInspAsn + ' across 142 PoPs');
      });
      document.getElementById('insp-copy-ray').addEventListener('click', function () {
        showToast('Copied Ray ID ' + currentInspRay);
      });

      // WAF Request Simulator
      var simRun = document.getElementById('sim-waf-run');
      var simPath = document.getElementById('sim-waf-path');
      var simScore = document.getElementById('sim-waf-score');
      var simRes = document.getElementById('sim-waf-result');
      if (simRun) {
        simRun.addEventListener('click', function () {
          var p = (simPath.value || '').trim().toLowerCase();
          var sc = parseInt(simScore.value || '0', 10);
          if (p.indexOf('wp-login') !== -1 || p.endsWith('.php')) {
            simRes.className = 'px-2.5 py-1 rounded bg-warning text-on-warning font-mono text-mono-sm';
            simRes.textContent = 'Match: Block WordPress & PHP Probes (Block)';
          } else if (p.indexOf('/v2/checkout') === 0 && sc > 25) {
            simRes.className = 'px-2.5 py-1 rounded bg-surface-container-highest text-accent font-mono text-mono-sm';
            simRes.textContent = 'Match: Challenge High-Risk ASNs (Challenge)';
          } else if (p.indexOf('admin') !== -1) {
            simRes.className = 'px-2.5 py-1 rounded bg-surface-container-highest text-on-surface-variant font-mono text-mono-sm';
            simRes.textContent = 'Match: Log Unauthenticated Admin Access (Log)';
          } else {
            simRes.className = 'px-2.5 py-1 rounded bg-success text-on-success font-mono text-mono-sm';
            simRes.textContent = 'Allow · No blocking rule matched (200 OK)';
          }
          showToast('Simulated WAF evaluation for ' + (p || '/'));
        });
      }

      // Global Search Modal (⌘K)
      var searchModal = document.getElementById('global-search-modal');
      var searchInput = document.getElementById('global-search-input');
      document.getElementById('global-search-trigger').addEventListener('click', function () {
        searchModal.classList.remove('hidden');
        searchInput.focus();
      });
      document.addEventListener('keydown', function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          searchModal.classList.remove('hidden');
          searchInput.focus();
        } else if (e.key === 'Escape') {
          searchModal.classList.add('hidden');
          ruleModal.classList.add('hidden');
          inspectorBackdrop.classList.add('hidden');
        }
      });
      searchModal.addEventListener('click', function (e) {
        if (e.target === searchModal) searchModal.classList.add('hidden');
      });
      document.querySelectorAll('.search-jump').forEach(function (btn) {
        btn.addEventListener('click', function () {
          searchModal.classList.add('hidden');
          showToast('Jumped to ' + btn.querySelector('span').textContent);
        });
      });
    })();
  
}
