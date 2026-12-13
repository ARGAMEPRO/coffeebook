(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const burger = $('#burger'), nav = $('#nav'), hdr = $('#hdr');
  const close = () => { if (!nav) return; nav.classList.remove('open'); if (burger) burger.setAttribute('aria-expanded', 'false'); };
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    window.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) close(); });
  }
  const onScroll = () => { if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 20); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
