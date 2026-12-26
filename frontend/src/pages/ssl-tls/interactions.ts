// @ts-nocheck
// SSL / TLS behaviour: supplied design ka script convert kiya, saath me
// KPI count-up aur bar hover detail. Smooth load CSS se, Lenis main se.
import { attachSegmentHover, segmentHtml } from '../../lib/chart-hover';

export function initSslTls(): void {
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
    if (width) attachSegmentHover(bar.parentElement || bar, segmentHtml('SSL / TLS', [['#E87A3E', 'Value', width + '%']]));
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
        showToast('Filtered SSL/TLS to ' + opt.dataset.zone);
      });
      setupDropdown('env-dropdown-btn', 'env-dropdown-menu', 'env-option', 'env-dropdown-label', function (opt) {
        var dot = document.getElementById('env-status-dot');
        dot.className = 'w-2 h-2 rounded-full ' + (opt.dataset.dot || 'bg-success-solid');
        showToast('Switched environment to ' + opt.dataset.env);
      });
      setupDropdown('global-time-btn', 'global-time-menu', 'time-option', 'global-time-label', function (opt) {
        showToast('Updated metrics window: ' + opt.dataset.time);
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
        showToast('Certificate status synced across 142 PoPs');
      });
      document.getElementById('deploy-btn').addEventListener('click', function () {
        showToast('SSL/TLS config deployed to production edge');
      });
      document.addEventListener('click', function () {
        document.querySelectorAll('#zone-dropdown-menu, #env-dropdown-menu, #global-time-menu, #notifications-popover, #help-popover').forEach(function (m) { m.classList.add('hidden'); });
      });

      // Encryption Mode Cards
      document.querySelectorAll('.ssl-mode-card').forEach(function (card) {
        card.addEventListener('click', function () {
          document.querySelectorAll('.ssl-mode-card').forEach(function (c) {
            c.className = 'ssl-mode-card text-left p-3 rounded-md bg-surface-container-low border border-outline-variant hover:border-outline transition-colors duration-state-change flex flex-col gap-1.5';
            c.querySelector('.ssl-mode-dot').className = 'ssl-mode-dot w-2.5 h-2.5 rounded-full border border-outline';
          });
          card.className = 'ssl-mode-card text-left p-3 rounded-md bg-nav-active border border-accent/60 transition-colors duration-state-change flex flex-col gap-1.5';
          card.querySelector('.ssl-mode-dot').className = 'ssl-mode-dot w-2.5 h-2.5 rounded-full bg-accent';
          var mode = card.dataset.sslMode;
          document.getElementById('header-mode-badge').textContent = mode;
          showToast('Encryption mode set to ' + mode);
        });
      });

      // In-page Tabs
      document.querySelectorAll('.ssl-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          document.querySelectorAll('.ssl-tab').forEach(function (t) {
            t.setAttribute('aria-selected', 'false');
            t.className = 'ssl-tab px-3 py-1.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label text-label-md';
          });
          tab.setAttribute('aria-selected', 'true');
          tab.className = 'ssl-tab px-3 py-1.5 rounded bg-nav-active text-on-nav-active border border-accent/20 font-label text-label-md';
          document.querySelectorAll('.ssl-panel').forEach(function (p) { p.classList.add('hidden'); });
          document.getElementById('panel-' + tab.dataset.tab).classList.remove('hidden');
          document.getElementById('cert-filter-controls').classList.toggle('hidden', tab.dataset.tab !== 'certs');
        });
      });

      // Certificate Search & Filter
      function filterCerts() {
        var q = document.getElementById('cert-search-input').value.toLowerCase();
        var st = document.getElementById('cert-status-filter').value;
        document.querySelectorAll('.cert-row').forEach(function (row) {
          var matchText = row.dataset.domain.toLowerCase().indexOf(q) !== -1;
          var matchStatus = st === 'all' || row.dataset.status === st;
          row.classList.toggle('hidden', !(matchText && matchStatus));
        });
      }
      document.getElementById('cert-search-input').addEventListener('input', filterCerts);
      document.getElementById('cert-status-filter').addEventListener('change', filterCerts);

      // Certificate Inspector Drawer
      var drawer = document.getElementById('cert-drawer');
      function bindInspectButtons() {
        document.querySelectorAll('.inspect-cert-btn').forEach(function (btn) {
          btn.onclick = function () {
            var row = btn.closest('.cert-row');
            document.getElementById('drawer-domain').textContent = row.dataset.domain;
            document.getElementById('drawer-type').textContent = row.dataset.type + ' Certificate';
            document.getElementById('drawer-status').textContent = row.dataset.status;
            document.getElementById('drawer-issuer').textContent = row.dataset.issuer;
            document.getElementById('drawer-key').textContent = row.dataset.key;
            document.getElementById('drawer-expires').textContent = row.dataset.expires;
            document.getElementById('drawer-serial').textContent = row.dataset.serial;
            drawer.classList.remove('hidden');
          };
        });
      }
      bindInspectButtons();
      document.getElementById('close-drawer-btn').addEventListener('click', function () { drawer.classList.add('hidden'); });
      document.getElementById('drawer-renew-btn').addEventListener('click', function () {
        drawer.classList.add('hidden');
        showToast('Certificate renewal triggered for ' + document.getElementById('drawer-domain').textContent);
      });
      document.getElementById('drawer-download-btn').addEventListener('click', function () {
        showToast('PEM chain copied to clipboard');
      });

      // TLS Settings Toggles
      document.querySelectorAll('.tls-toggle').forEach(function (toggle) {
        toggle.addEventListener('click', function () {
          var checked = toggle.getAttribute('aria-checked') === 'true';
          var next = !checked;
          toggle.setAttribute('aria-checked', String(next));
          toggle.className = next
            ? 'tls-toggle w-11 h-6 rounded-full bg-primary p-0.5 transition-colors duration-state-change flex items-center justify-end shrink-0'
            : 'tls-toggle w-11 h-6 rounded-full bg-surface-container-highest border border-outline-variant p-0.5 transition-colors duration-state-change flex items-center justify-start shrink-0';
          showToast(toggle.dataset.setting + (next ? ' enabled' : ' disabled'));
        });
      });
      document.getElementById('min-tls-select').addEventListener('change', function (e) {
        showToast('Minimum TLS version set to ' + e.target.value);
      });

      // Issue Certificate Modal & Upload Custom Cert Modal
      var issueModal = document.getElementById('issue-cert-modal');
      var uploadModal = document.getElementById('upload-cert-modal');
      document.getElementById('issue-cert-btn').addEventListener('click', function () { issueModal.classList.remove('hidden'); });
      document.getElementById('upload-cert-btn').addEventListener('click', function () { uploadModal.classList.remove('hidden'); });
      document.getElementById('close-issue-modal').addEventListener('click', function () { issueModal.classList.add('hidden'); });
      document.getElementById('cancel-issue-modal').addEventListener('click', function () { issueModal.classList.add('hidden'); });
      document.getElementById('close-upload-modal').addEventListener('click', function () { uploadModal.classList.add('hidden'); });
      document.getElementById('cancel-upload-modal').addEventListener('click', function () { uploadModal.classList.add('hidden'); });

      document.getElementById('upload-cert-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var domain = document.getElementById('custom-cert-domain').value.trim();
        var bundle = document.getElementById('custom-cert-bundle').value;
        if (!domain) return;
        var tbody = document.getElementById('cert-table-body');
        var tr = document.createElement('tr');
        tr.className = 'cert-row hover:bg-surface-container-high/50 transition-colors duration-state-change';
        tr.dataset.domain = domain;
        tr.dataset.status = 'Active';
        tr.dataset.type = 'Custom PEM';
        tr.dataset.issuer = 'Custom CA (' + bundle + ')';
        tr.dataset.key = 'Uploaded PEM';
        tr.dataset.expires = '2027-12-23';
        tr.dataset.serial = 'C9:31:7A:04:18:EE:55:2B';
        tr.innerHTML =
          '<td class="px-4 py-3"><div class="font-mono text-mono-sm text-on-surface">' + domain + '</div><div class="font-body text-body-sm text-on-surface-variant">Custom PEM · ' + bundle + ' bundle</div></td>' +
          '<td class="px-4 py-3 font-body text-body-sm text-on-surface">Custom PEM</td>' +
          '<td class="px-4 py-3"><div class="font-body text-body-sm text-on-surface">Custom CA</div><div class="font-mono text-mono-sm text-on-surface-variant">Uploaded PEM</div></td>' +
          '<td class="px-4 py-3"><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success text-on-success font-label text-label-sm"><span class="w-1.5 h-1.5 rounded-full bg-success-solid"></span>Active</span></td>' +
          '<td class="px-4 py-3 font-mono text-mono-sm text-on-surface tabular-nums">365 days</td>' +
          '<td class="px-4 py-3 text-right"><button type="button" class="inspect-cert-btn px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant font-label text-label-sm text-on-surface hover:border-accent">Inspect</button></td>';
        tbody.prepend(tr);
        bindInspectButtons();
        var countEl = document.getElementById('kpi-cert-count');
        countEl.textContent = String(parseInt(countEl.textContent, 10) + 1);
        uploadModal.classList.add('hidden');
        document.getElementById('custom-cert-domain').value = '';
        document.getElementById('custom-cert-pem').value = '';
        document.getElementById('custom-cert-key').value = '';
        showToast('Custom certificate uploaded & activated for ' + domain);
      });
      document.getElementById('issue-cert-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var domain = document.getElementById('new-cert-domain').value.trim();
        if (!domain) return;
        var tbody = document.getElementById('cert-table-body');
        var tr = document.createElement('tr');
        tr.className = 'cert-row hover:bg-surface-container-high/50 transition-colors duration-state-change';
        tr.dataset.domain = domain;
        tr.dataset.status = 'Pending';
        tr.dataset.type = 'Dedicated Edge';
        tr.dataset.issuer = "Let's Encrypt E5";
        tr.dataset.key = 'ECDSA P-256';
        tr.dataset.expires = 'Pending validation';
        tr.dataset.serial = 'A1:4E:90:12:BC:88:3D:09';
        tr.innerHTML =
          '<td class="px-4 py-3"><div class="font-mono text-mono-sm text-on-surface">' + domain + '</div><div class="font-body text-body-sm text-on-surface-variant">Awaiting DNS TXT check</div></td>' +
          '<td class="px-4 py-3 font-body text-body-sm text-on-surface">Dedicated Edge</td>' +
          '<td class="px-4 py-3"><div class="font-body text-body-sm text-on-surface">Let\'s Encrypt E5</div><div class="font-mono text-mono-sm text-on-surface-variant">ECDSA P-256</div></td>' +
          '<td class="px-4 py-3"><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-warning text-on-warning font-label text-label-sm"><span class="w-1.5 h-1.5 rounded-full bg-warning-solid"></span>Pending</span></td>' +
          '<td class="px-4 py-3 font-mono text-mono-sm text-on-surface-variant tabular-nums">90 days</td>' +
          '<td class="px-4 py-3 text-right"><button type="button" class="inspect-cert-btn px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant font-label text-label-sm text-on-surface hover:border-accent">Inspect</button></td>';
        tbody.prepend(tr);
        bindInspectButtons();
        var countEl = document.getElementById('kpi-cert-count');
        countEl.textContent = String(parseInt(countEl.textContent, 10) + 1);
        issueModal.classList.add('hidden');
        document.getElementById('new-cert-domain').value = '';
        showToast('Provisioning edge certificate for ' + domain);
      });

      document.getElementById('gen-origin-ca-btn').addEventListener('click', function () {
        showToast('New 15-year Origin CA keypair generated');
      });
      document.getElementById('add-mtls-btn').addEventListener('click', function () {
        showToast('mTLS hostname rule added');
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
          issueModal.classList.add('hidden');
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
