// @ts-nocheck
// Log Explorer behaviour: supplied design ka script convert kiya, saath me
// KPI count-up aur bar hover detail. Smooth load CSS se, Lenis main se.
import { attachSegmentHover, segmentHtml } from '../../lib/chart-hover';

export function initLogExplorer(): void {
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
    if (width) attachSegmentHover(bar.parentElement || bar, segmentHtml('Log Explorer', [['#E87A3E', 'Value', width + '%']]));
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
        showToast('Filtered logs to ' + opt.dataset.zone);
      });
      setupDropdown('env-dropdown-btn', 'env-dropdown-menu', 'env-option', 'env-dropdown-label', function (opt) {
        document.getElementById('env-status-dot').className = 'w-2 h-2 rounded-full ' + (opt.dataset.dot || 'bg-success-solid');
        showToast('Switched environment to ' + opt.dataset.env);
      });
      setupDropdown('global-time-btn', 'global-time-menu', 'time-option', 'global-time-label', function (opt) {
        showToast('Log window set to ' + opt.dataset.time);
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
        showToast('Fetched latest edge log events');
      });
      document.getElementById('deploy-btn').addEventListener('click', function () {
        showToast('Logpush pipeline config deployed');
      });
      document.addEventListener('click', function () {
        document.querySelectorAll('#zone-dropdown-menu, #env-dropdown-menu, #global-time-menu, #notifications-popover, #help-popover').forEach(function (m) { m.classList.add('hidden'); });
      });

      // Stream Pause / Resume
      var streaming = true;
      document.getElementById('toggle-stream-btn').addEventListener('click', function () {
        streaming = !streaming;
        document.getElementById('stream-btn-icon').textContent = streaming ? 'pause' : 'play_arrow';
        document.getElementById('stream-btn-label').textContent = streaming ? 'Pause Stream' : 'Resume Stream';
        document.getElementById('stream-status-badge').querySelector('span:last-child').textContent = streaming ? 'Live tail · 142 PoPs' : 'Stream paused';
        showToast(streaming ? 'Live log tail resumed' : 'Live log tail paused');
      });
      document.getElementById('export-logs-btn').addEventListener('click', function () {
        showToast('Prepared JSONL export for visible log events');
      });

      // Log Filtering
      var activeChip = 'all';
      function filterLogs() {
        var q = document.getElementById('log-query-input').value.toLowerCase();
        var pop = document.getElementById('log-pop-filter').value;
        var rows = document.querySelectorAll('.log-row');
        var visible = 0;
        rows.forEach(function (row) {
          var text = (row.dataset.path + ' ' + row.dataset.ray + ' ' + row.dataset.status + ' ' + row.dataset.pop + ' ' + row.dataset.host).toLowerCase();
          var matchQ = !q || text.indexOf(q) !== -1;
          var matchPop = pop === 'all' || row.dataset.pop === pop;
          var matchChip = activeChip === 'all' || row.dataset.statusGroup === activeChip || row.dataset.cache === activeChip;
          var show = matchQ && matchPop && matchChip;
          row.classList.toggle('hidden', !show);
          if (show) visible++;
        });
        document.getElementById('log-visible-count').textContent = 'Showing ' + visible + ' of ' + rows.length + ' events';
      }

      document.getElementById('log-query-input').addEventListener('input', filterLogs);
      document.getElementById('log-pop-filter').addEventListener('change', filterLogs);
      document.getElementById('run-query-btn').addEventListener('click', function () {
        filterLogs();
        showToast('Query executed across 142 PoPs');
      });
      document.querySelectorAll('.log-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          activeChip = chip.dataset.chip;
          document.querySelectorAll('.log-chip').forEach(function (c) {
            c.className = 'log-chip px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface font-label text-label-sm';
          });
          chip.className = 'log-chip px-2.5 py-1 rounded bg-nav-active text-on-nav-active border border-accent/20 font-label text-label-sm';
          filterLogs();
        });
      });

      // Log Detail Drawer
      var drawer = document.getElementById('log-drawer');
      document.querySelectorAll('.log-row').forEach(function (row) {
        row.addEventListener('click', function () {
          document.getElementById('ld-path').textContent = row.dataset.method + ' ' + row.dataset.path;
          document.getElementById('ld-ray').textContent = 'Ray ID: ' + row.dataset.ray;
          document.getElementById('ld-status').textContent = row.dataset.status;
          document.getElementById('ld-host').textContent = row.dataset.host;
          document.getElementById('ld-pop').textContent = row.dataset.pop;
          document.getElementById('ld-cache').textContent = row.dataset.cache;
          document.getElementById('ld-ttfb').textContent = row.dataset.ttfb;
          document.getElementById('ld-ip').textContent = row.dataset.ip;
          document.getElementById('ld-tls').textContent = row.dataset.tls;
          drawer.classList.remove('hidden');
        });
      });
      document.getElementById('close-log-drawer').addEventListener('click', function () { drawer.classList.add('hidden'); });
      document.getElementById('ld-copy-ray').addEventListener('click', function () {
        showToast('Copied ' + document.getElementById('ld-ray').textContent);
      });
      document.getElementById('ld-block-ip').addEventListener('click', function () {
        drawer.classList.add('hidden');
        showToast('Added ' + document.getElementById('ld-ip').textContent + ' to WAF IP Blocklist');
      });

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
          drawer.classList.add('hidden');
        }
      });
      searchModal.addEventListener('click', function (e) {
        if (e.target === searchModal) searchModal.classList.add('hidden');
      });
      document.querySelectorAll('.search-jump').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var term = btn.querySelector('span').textContent.split(':')[1] || '';
          document.getElementById('log-query-input').value = term;
          filterLogs();
          searchModal.classList.add('hidden');
          showToast('Applied filter: ' + btn.querySelector('span').textContent);
        });
      });
    })();
  
}
