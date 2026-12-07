/* Mobilnavigation – samme funktion som på forsiden. */
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-navigation');
  if (!toggle || !nav) return;
  const mobile = window.matchMedia('(max-width: 850px)');
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu');
    nav.classList.toggle('is-open', open);
  };
  window.addEventListener('click', (event) => {
    if (!mobile.matches) return;
    if (toggle.contains(event.target)) {
      // Undgå dobbelt toggle fra en eksisterende klikhandler i script.js.
      event.stopImmediatePropagation();
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    } else if (!nav.contains(event.target) || event.target.closest('a')) {
      setOpen(false);
    }
  }, true);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change', () => setOpen(false));
})();
