(() => {
  const nav = document.querySelector('.mn'), btn = document.querySelector('.mb'), all = [...nav.querySelectorAll('details')];
  const show = on => { nav.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); btn.textContent = on ? 'Close' : 'Menu'; document.documentElement.style.overflow = on ? 'hidden' : ''; };
  let timer;
  const shut = () => { clearTimeout(timer); all.forEach(d => { d.open = false; }); };
  btn.onclick = () => { shut(); show(!nav.classList.contains('open')); };
  document.addEventListener('click', e => { if (!nav.contains(e.target)) shut(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    clearTimeout(timer);
    const open = all.find(d => d.open);
    if (open) { open.open = false; open.querySelector('summary').focus(); } else if (nav.classList.contains('open')) { show(false); btn.focus(); }
  });
  // While the phone menu is open, Tab goes round the Close button and the menu's visible links.
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !nav.classList.contains('open')) return;
    const stops = [btn, ...nav.querySelectorAll('a,summary')].filter(x => x.checkVisibility()), i = stops.indexOf(document.activeElement);
    e.preventDefault();
    stops[i < 0 ? 0 : (i + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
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
