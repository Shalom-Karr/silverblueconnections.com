(() => {
  const nav = document.querySelector('.mn'), btn = document.querySelector('.mb'), all = [...nav.querySelectorAll('details')];
  const header = nav.closest('header');
  const isOpen = () => header.classList.contains('menu-open');
  let background = [];
  const show = on => {
    if (on === isOpen()) return;
    header.classList.toggle('menu-open', on);
    btn.setAttribute('aria-expanded', on);
    btn.textContent = on ? 'Close' : 'Menu';
    document.documentElement.style.overflow = on ? 'hidden' : '';
    if (on) {
      background = [...document.body.children].filter(el => el !== header && !el.inert && el.tagName !== 'SCRIPT');
      nav.scrollTop = 0;
    }
    background.forEach(el => { el.inert = on; });
    if (!on) background = [];
    if (btn.getClientRects().length) btn.focus({ preventScroll: true });
  };
  let timer;
  const shut = () => { clearTimeout(timer); all.forEach(d => { d.open = false; }); };
  btn.onclick = () => { shut(); show(!isOpen()); };
  document.addEventListener('click', e => { if (!nav.contains(e.target)) shut(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Tab' && isOpen()) {
      const last = nav.lastElementChild;
      if ((e.shiftKey && e.target === btn) || (!e.shiftKey && e.target === last)) {
        e.preventDefault();
        (e.shiftKey ? last : btn).focus();
      }
      return;
    }
    if (e.key !== 'Escape') return;
    clearTimeout(timer);
    const open = all.find(d => d.open);
    if (open) { open.open = false; open.querySelector('summary').focus(); } else if (isOpen()) show(false);
  });
  const hover = matchMedia('(min-width:1241px) and (hover:hover) and (pointer:fine)');
  all.forEach(d => {
    d.addEventListener('pointerenter', e => { if (!hover.matches || e.pointerType !== 'mouse') return; clearTimeout(timer); timer = setTimeout(() => all.forEach(x => { x.open = x === d; }), all.some(x => x.open && x !== d) ? 220 : 0); });
    d.addEventListener('pointerleave', e => { if (hover.matches && e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(shut, 320); } });
    // A mouse click must not close the menu that hovering just opened; the keyboard (detail 0) still toggles it.
    d.querySelector('summary').addEventListener('click', e => { if (hover.matches && e.detail && e.pointerType === 'mouse') { e.preventDefault(); d.open = true; } });
  });
  matchMedia('(max-width:1240px)').addEventListener('change', () => { shut(); show(false); });
})();
