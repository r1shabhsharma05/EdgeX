// @ts-nocheck
// Analytics behaviour: supplied design ka script convert kiya, saath me
// KPI count-up aur bar hover detail. Smooth load CSS se, Lenis main se.
import { attachSegmentHover, segmentHtml } from '../../lib/chart-hover';

export function initAnalytics(): void {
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
    if (width) attachSegmentHover(bar.parentElement || bar, segmentHtml('Analytics', [['#E87A3E', 'Value', width + '%']]));
  });


    (function () {
      function animateNumbers() {
        var els = document.querySelectorAll('.count-up');
        var duration = 1100;
        var start = performance.now();

        function step(now) {
          var progress = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          for (var i = 0; i < els.length; i++) {
            var el = els[i];
            var target = parseFloat(el.getAttribute('data-target') || '0');
            var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
            var suffix = el.getAttribute('data-suffix') || '';
            el.textContent = (target * eased).toFixed(decimals) + suffix;
          }
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        }
        requestAnimationFrame(step);
      }

      function animateStatusDonut() {
        var donut = document.getElementById('status-donut-2xx');
        if (donut) {
          var circumference = 238.76;
          var pct = 0.984;
          donut.style.strokeDashoffset = String(circumference);
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              donut.style.strokeDashoffset = String(circumference * (1 - pct));
            });
          });
        }
      }

      function replayAllCharts() {
        animateNumbers();
        animateStatusDonut();
        var animated = document.querySelectorAll('.chart-line-draw, .chart-area-fade, .bar-fill-animate, .bar-rise-animate');
        for (var i = 0; i < animated.length; i++) {
          var node = animated[i];
          node.style.animation = 'none';
          void node.offsetWidth;
          node.style.animation = '';
        }
      }

      var rangeBtns = document.querySelectorAll('.range-tab-btn');
      for (var i = 0; i < rangeBtns.length; i++) {
        rangeBtns[i].addEventListener('click', function () {
          for (var k = 0; k < rangeBtns.length; k++) {
            rangeBtns[k].setAttribute('aria-selected', 'false');
            rangeBtns[k].className = 'range-tab-btn px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change';
          }
          this.setAttribute('aria-selected', 'true');
          this.className = 'range-tab-btn px-2.5 py-1 rounded-sm bg-nav-active text-on-surface border border-accent/50 transition-colors duration-state-change';
          replayAllCharts();
        });
      }

      var refreshBtn = document.getElementById('replay-animations-btn');
      if (refreshBtn) {
        refreshBtn.addEventListener('click', function () {
          replayAllCharts();
        });
      }

      animateNumbers();
      animateStatusDonut();

      var toastEl = document.getElementById('edgex-toast');
      var toastMsg = document.getElementById('edgex-toast-msg');
      var toastTimer = null;
      function showToast(msg) {
        if (!toastEl || !toastMsg) return;
        toastMsg.textContent = msg;
        toastEl.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600);
      }

      if (refreshBtn) {
        refreshBtn.addEventListener('click', function () {
          showToast('Analytics telemetry refreshed');
        });
      }

      // Topbar dropdowns
      var menus = [
        { btn: document.getElementById('zone-dropdown-btn'), menu: document.getElementById('zone-dropdown-menu') },
        { btn: document.getElementById('env-dropdown-btn'), menu: document.getElementById('env-dropdown-menu') },
        { btn: document.getElementById('global-time-btn'), menu: document.getElementById('global-time-menu') }
      ];
      function closeAllMenus() {
        for (var m = 0; m < menus.length; m++) {
          if (menus[m].menu) menus[m].menu.hidden = true;
          if (menus[m].btn) menus[m].btn.setAttribute('aria-expanded', 'false');
        }
      }
      for (var m = 0; m < menus.length; m++) {
        (function (item) {
          if (!item.btn || !item.menu) return;
          item.btn.addEventListener('click', function (e) {
            e.stopPropagation();
            var wasHidden = item.menu.hidden;
            closeAllMenus();
            item.menu.hidden = !wasHidden;
            item.btn.setAttribute('aria-expanded', String(!wasHidden));
          });
        })(menus[m]);
      }
      document.addEventListener('click', closeAllMenus);

      document.querySelectorAll('.zone-option').forEach(function (opt) {
        opt.addEventListener('click', function () {
          var z = this.getAttribute('data-zone') || 'All Zones';
          var lbl = document.getElementById('zone-dropdown-label');
          if (lbl) lbl.textContent = z;
          closeAllMenus();
          replayAllCharts();
          showToast('Filtered analytics to ' + z);
        });
      });

      document.querySelectorAll('.env-option').forEach(function (opt) {
        opt.addEventListener('click', function () {
          var env = this.getAttribute('data-env') || 'Production';
          var dotCls = this.getAttribute('data-dot') || 'bg-success-solid';
          var lbl = document.getElementById('env-dropdown-label');
          var dot = document.getElementById('env-dot');
          if (lbl) lbl.textContent = env;
          if (dot) dot.className = 'w-2 h-2 rounded-full ' + dotCls;
          closeAllMenus();
          replayAllCharts();
          showToast('Switched environment to ' + env);
        });
      });

      document.querySelectorAll('.time-option').forEach(function (opt) {
        opt.addEventListener('click', function () {
          var t = this.getAttribute('data-time') || 'Last 24 hours';
          var lbl = document.getElementById('global-time-label');
          if (lbl) lbl.textContent = t;
          closeAllMenus();
          replayAllCharts();
          showToast('Time window updated to ' + t);
        });
      });

      // Topbar action buttons
      var notifBtn = document.getElementById('notifications-btn');
      if (notifBtn) notifBtn.addEventListener('click', function () { showToast('2 unread alerts: High CPU on us-east-1, TLS renewal in 14d'); });
      var helpBtn = document.getElementById('help-btn');
      if (helpBtn) helpBtn.addEventListener('click', function () { showToast('EdgeX Analytics Docs v2.4.1 opened'); });
      var profileBtn = document.getElementById('profile-btn');
      if (profileBtn) profileBtn.addEventListener('click', function () { window.location.href = '/settings/'; });


      // Command Palette (⌘K)
      var cmdkModal = document.getElementById('cmdk-modal');
      var cmdkInput = document.getElementById('cmdk-input');
      var cmdkClose = document.getElementById('cmdk-close');
      var searchTrigger = document.getElementById('global-search-trigger');
      function openCmdk() {
        if (!cmdkModal) return;
        cmdkModal.hidden = false;
        if (cmdkInput) { cmdkInput.value = ''; cmdkInput.focus(); }
        filterCmdk('');
      }
      function closeCmdk() {
        if (cmdkModal) cmdkModal.hidden = true;
      }
      function filterCmdk(q) {
        var query = (q || '').toLowerCase();
        document.querySelectorAll('.cmdk-item').forEach(function (item) {
          var txt = (item.textContent || '').toLowerCase();
          item.hidden = query && txt.indexOf(query) === -1;
        });
      }
      if (searchTrigger) searchTrigger.addEventListener('click', openCmdk);
      if (cmdkClose) cmdkClose.addEventListener('click', closeCmdk);
      if (cmdkInput) cmdkInput.addEventListener('input', function () { filterCmdk(this.value); });
      if (cmdkModal) {
        cmdkModal.addEventListener('click', function (e) { if (e.target === cmdkModal) closeCmdk(); });
      }
      document.querySelectorAll('.cmdk-item').forEach(function (item) {
        item.addEventListener('click', function () {
          closeCmdk();
          showToast('Jumped to ' + (this.getAttribute('data-label') || 'item'));
        });
      });

      // Deploy modal
      var deployBtn = document.getElementById('deploy-btn');
      var deployModal = document.getElementById('deploy-modal');
      var deployClose = document.getElementById('deploy-close');
      var deployCancel = document.getElementById('deploy-cancel');
      var deployConfirm = document.getElementById('deploy-confirm');
      function openDeploy() { if (deployModal) deployModal.hidden = false; }
      function closeDeploy() { if (deployModal) deployModal.hidden = true; }
      if (deployBtn) deployBtn.addEventListener('click', openDeploy);
      if (deployClose) deployClose.addEventListener('click', closeDeploy);
      if (deployCancel) deployCancel.addEventListener('click', closeDeploy);
      if (deployModal) {
        deployModal.addEventListener('click', function (e) { if (e.target === deployModal) closeDeploy(); });
      }
      if (deployConfirm) {
        deployConfirm.addEventListener('click', function () {
          var envSel = document.getElementById('deploy-env-select');
          var envVal = envSel ? envSel.value : 'Production';
          closeDeploy();
          showToast('Edge configuration deployed to ' + envVal + ' (142 PoPs)');
        });
      }

      document.addEventListener('keydown', function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          openCmdk();
        } else if (e.key === 'Escape') {
          closeCmdk();
          closeDeploy();
          closeAllMenus();
        }
      });
    })();
  
}
