/* Fuldskærmsnavigation på mobil – fælles for alle sider. */
(() => {
  const nav = document.getElementById('main-navigation');
  const header = nav?.closest('.site-header');
  if (!nav || !header) return;
  let toggle = header.querySelector('.menu-toggle');
  if (!toggle) {
    toggle = document.createElement('button');
    toggle.className = 'menu-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-controls', nav.id);
    nav.before(toggle);
  }

  const mobile = window.matchMedia('(max-width: 850px)');
  const root = document.documentElement;
  const disabled = new Set();
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function setOpen(open, restoreFocus = false) {
    open = open && mobile.matches;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu');
    nav.classList.toggle('is-open', open);
    root.classList.toggle('mobile-menu-open', open);

    if (open) {
      // Gør baggrunden utilgængelig for mus, touch og tastatur.
      for (let node = header; node && node !== document.body; node = node.parentElement) {
        for (const sibling of node.parentElement.children) {
          if (sibling !== node && !sibling.inert && !sibling.matches('script, style, link')) {
            sibling.inert = true;
            disabled.add(sibling);
          }
        }
      }
      toggle.focus({ preventScroll: true });
    } else {
      for (const element of disabled) element.inert = false;
      disabled.clear();
      if (restoreFocus && mobile.matches) toggle.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener('click', () => setOpen(!isOpen(), isOpen()));
  header.addEventListener('click', (event) => {
    if (!isOpen()) return;
    const link = event.target.closest('a[href]');
    if (link) setOpen(false, nav.contains(link));
  });

  document.addEventListener('keydown', (event) => {
    if (!isOpen()) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false, true);
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = [...header.querySelectorAll('a[href], button:not([disabled])')]
      .filter(el => el.tabIndex >= 0 && el.getClientRects().length);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  mobile.addEventListener('change', () => setOpen(false));
  window.addEventListener('pageshow', () => setOpen(false));
  setOpen(false);
})();
