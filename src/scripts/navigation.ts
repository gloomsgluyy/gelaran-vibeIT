export function initNavigation(): void {
  const nav = document.getElementById('navigation');
  const toggle = nav?.querySelector<HTMLButtonElement>('.nav-menu');
  const panel = document.getElementById('nav-links');
  if (!nav || !toggle || !panel) return;

  let lastY = window.scrollY;
  let travel = 0;

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (nav.classList.contains('is-open')) return;
      if (y < 80) {
        nav.classList.remove('is-hidden');
        travel = 0;
        return;
      }
      if (delta > 0) {
        travel = Math.max(0, travel) + delta;
        if (travel > 24) nav.classList.add('is-hidden');
      } else if (delta < 0) {
        travel = 0;
        nav.classList.remove('is-hidden');
      }
    },
    { passive: true }
  );

  const setOpen = (open: boolean) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    const label = toggle.dataset[open ? 'labelClose' : 'labelOpen'] ?? '';
    toggle.setAttribute('aria-label', label);
    if (open) {
      window.lenis?.stop();
      panel.querySelector<HTMLAnchorElement>('a')?.focus();
    } else {
      window.lenis?.start();
    }
  };

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  panel.addEventListener('click', (event) => {
    if ((event.target as Element | null)?.closest('a') && nav.classList.contains('is-open')) {
      setOpen(false);
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
}
