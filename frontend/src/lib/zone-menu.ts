// Sidebar zone selector (acme-platform wala button): har screen pe same
// wiring, ek jagah. Click pe menu khule, option select pe label badle.
// Document delegation hai, isliye screen badalne pe dobara init nahi chahiye.
export function initZoneMenu(): void {
  // Mobile hamburger: header me button, click pe sidebar drawer khule.
  // Screen badalne pe React header dobara banta hai, isliye delegation +
  // MutationObserver se button har screen pe wapas lag jata hai.
  function ensureMobileNav() {
    const header = document.querySelector('#root > div:first-child > div > header');
    if (!header || document.getElementById('mobile-nav-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'mobile-nav-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Open navigation menu');
    btn.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">menu</span>';
    header.prepend(btn);
    if (!document.getElementById('mobile-nav-backdrop')) {
      const backdrop = document.createElement('div');
      backdrop.id = 'mobile-nav-backdrop';
      document.body.appendChild(backdrop);
    }
  }
  ensureMobileNav();
  new MutationObserver(ensureMobileNav).observe(document.getElementById('root')!, {
    childList: true,
    subtree: true,
  });
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.closest('#mobile-nav-btn')) {
      document.body.classList.toggle('mobile-nav-open');
    } else if (target.id === 'mobile-nav-backdrop' || target.closest('aside nav a')) {
      document.body.classList.remove('mobile-nav-open');
    }
  });

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const btn = target.closest('#sidebar-zone-btn');
    const option = target.closest<HTMLElement>('.sidebar-zone-option');
    const menu = document.getElementById('sidebar-zone-menu');
    const label = document.getElementById('sidebar-zone-label');
    const zoneBtn = document.getElementById('sidebar-zone-btn');
    if (!menu || !zoneBtn) return;

    if (option) {
      const value = option.getAttribute('data-sidebar-zone');
      if (label && value) label.textContent = value;
      menu.querySelectorAll('.sidebar-zone-option').forEach((item) => {
        const selected = item === option;
        item.className =
          'sidebar-zone-option w-full text-left px-3 py-1.5 font-body text-body-sm ' +
          (selected
            ? 'text-on-surface bg-nav-active'
            : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest');
      });
      menu.classList.add('hidden');
      zoneBtn.setAttribute('aria-expanded', 'false');
      return;
    }

    if (btn) {
      const willOpen = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !willOpen);
      zoneBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      return;
    }

    menu.classList.add('hidden');
    zoneBtn.setAttribute('aria-expanded', 'false');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    document.getElementById('sidebar-zone-menu')?.classList.add('hidden');
    document.getElementById('sidebar-zone-btn')?.setAttribute('aria-expanded', 'false');
  });
}
