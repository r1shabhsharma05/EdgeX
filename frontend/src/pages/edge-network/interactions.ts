// @ts-nocheck
// Interaction behaviour converted from the supplied design, unchanged.
import { attachChartHover } from '../../lib/chart-hover';
export function initEdgeNetwork(): void {
      // Topbar profile (RS) click se Settings & Profile khule
      var profileBtn = document.getElementById('profile-btn');
      if (profileBtn) {
        profileBtn.addEventListener('click', function () {
          window.location.href = '/settings/';
        });
      }

      // CPU + Latency chart hover detail (values path ke y se, axis 0-100%)
      var nodeSvg = document.querySelector('svg[aria-label="CPU and Latency telemetry chart"]');
      if (nodeSvg) {
        var labels = [];
        for (var li = 0; li < 11; li++) labels.push(li === 10 ? 'Now' : '-' + Math.round(24 - li * 2.4) + 'h');
        attachChartHover(nodeSvg, {
          title: 'us-east-1 telemetry', xLabels: labels,
          series: [
            { label: 'CPU load', color: '#E87A3E', values: [138,134,126,114,98,76,62,54,58,52,48].map(function (y) { return Math.round((164 - y) / 140 * 100); }), format: function (v) { return v + '%'; } },
            { label: 'P95 latency', color: '#22C55E', values: [132,128,124,118,108,96,88,84,78,72,68].map(function (y) { return Math.round((164 - y) * 0.92); }), format: function (v) { return v + 'ms'; } }
          ]
        });
      }


      // Count-up animation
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

      // Action buttons feedback
      var toast = document.getElementById('action-status-toast');
      var toastText = document.getElementById('action-status-text');
      function showToast(msg) {
        if (!toast || !toastText) return;
        toastText.textContent = msg;
        toast.hidden = false;
        setTimeout(function () {
          toast.hidden = true;
        }, 2400);
      }

      function replayAllCharts() {
        var animated = document.querySelectorAll('.chart-line-draw, .chart-area-fade, .bar-fill-animate');
        for (var i = 0; i < animated.length; i++) {
          var node = animated[i];
          node.style.animation = 'none';
          void node.offsetWidth;
          node.style.animation = '';
        }
      }

      var purgeBtn = document.getElementById('purge-cache-btn');
      if (purgeBtn) {
        purgeBtn.addEventListener('click', function () {
          replayAllCharts();
          showToast('Cache purged on us-east-1 (442K keys)');
        });
      }

      var actionBtns = document.querySelectorAll('.node-action-btn');
      for (var j = 0; j < actionBtns.length; j++) {
        actionBtns[j].addEventListener('click', function () {
          replayAllCharts();
          showToast(this.getAttribute('data-action-msg') || 'Action queued');
        });
      }

      // Sidebar links, quota link, back-to-overview link, and sidebar buttons
      var navLinks = document.querySelectorAll('aside nav a, aside a[href="#quota"], header a[href="#overview"]');
      for (var k = 0; k < navLinks.length; k++) {
        navLinks[k].addEventListener('click', function (e) {
          var href = this.getAttribute('href') || '';
          // Real screens (Overview, Cache Rules, Settings) pe navigation
          // hone do, sirf # wale placeholder link roko
          if (href.charAt(0) !== '#') return;
          e.preventDefault();
          var text = (this.textContent || '').trim().replace(/\s+/g, ' ');
          showToast('Navigating to ' + (text || 'Overview'));
        });
      }
      var sideBtns = document.querySelectorAll('aside button');
      for (var s = 0; s < sideBtns.length; s++) {
        sideBtns[s].addEventListener('click', function () {
          if (this.id === 'sidebar-zone-btn' || this.classList.contains('sidebar-zone-option')) return;
          var label = this.getAttribute('aria-label') || (this.textContent || '').trim().replace(/\s+/g, ' ');
          showToast(label ? label + ' selected' : 'Workspace menu toggled');
        });
      }
    
}
