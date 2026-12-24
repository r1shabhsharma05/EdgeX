// @ts-nocheck
// Settings & Profile behaviour: supplied design ka script convert kiya,
// saath me count-up numbers aur quota bar hover detail.
import { attachSegmentHover, segmentHtml } from '../../lib/chart-hover';

export function initSettingsProfile(): void {
  // Topbar profile (RS) click se Settings & Profile khule
  var profileBtn = document.getElementById('profile-btn');
  if (profileBtn) {
    profileBtn.addEventListener('click', function () {
      window.location.href = '/settings/';
    });
  }
  // Bade number count up (plan price, bandwidth, quota, PoPs)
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

  // Quota bar hover detail
  var quotaBars = document.querySelectorAll('.bar-fill-animate');
  for (var q = 0; q < quotaBars.length; q++) {
    attachSegmentHover(
      quotaBars[q].parentElement || quotaBars[q],
      segmentHtml('Edge Bandwidth', [['#E87A3E', 'Used', '312 GB / 1 TB · 68%']]),
    );
  }

  // Interactive notification switches (design script)
  var switches = document.querySelectorAll('.pref-switch');
  for (var i = 0; i < switches.length; i++) {
    switches[i].addEventListener('click', function () {
      var isOn = this.getAttribute('aria-checked') === 'true';
      var next = !isOn;
      this.setAttribute('aria-checked', String(next));
      var knob = this.querySelector('span');
      if (next) {
        this.className = 'pref-switch w-10 h-5 rounded-full bg-accent p-0.5 flex items-center justify-end transition-colors duration-state-change shrink-0';
        if (knob) knob.className = 'w-4 h-4 rounded-full bg-on-primary';
      } else {
        this.className = 'pref-switch w-10 h-5 rounded-full bg-surface-container-highest border border-outline-variant p-0.5 flex items-center justify-start transition-colors duration-state-change shrink-0';
        if (knob) knob.className = 'w-4 h-4 rounded-full bg-on-surface-variant';
      }
    });
  }

  // Copy token button feedback
  var copyBtn = document.getElementById('copy-token-btn');
  var copyLabel = document.getElementById('copy-token-label');
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', function () {
      copyLabel.textContent = 'Copied';
      setTimeout(function () {
        copyLabel.textContent = 'Copy';
      }, 1600);
    });
  }

  // Save & Discard buttons
  var saveBtn = document.getElementById('save-profile-btn');
  var resetBtn = document.getElementById('reset-profile-btn');
  var saveToast = document.getElementById('save-toast');
  if (saveBtn && saveToast) {
    saveBtn.addEventListener('click', function () {
      saveToast.hidden = false;
      setTimeout(function () {
        saveToast.hidden = true;
      }, 2200);
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      document.getElementById('input-fullname').value = 'Rishabh Sharma';
      document.getElementById('input-email').value = 'rishabh@acme.io';
      document.getElementById('input-role').value = 'Principal Edge Engineer';
    });
  }
}
