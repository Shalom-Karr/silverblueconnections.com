const nav = document.querySelector('.nav'), burger = document.querySelector('.burger');
const setNav = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.textContent = open ? 'Close' : 'Menu'; };
burger?.addEventListener('click', () => setNav(!nav.classList.contains('open')));
document.addEventListener('keydown', e => { if (burger && e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); burger.focus(); } });

const whoButtons = document.querySelectorAll('.finder__who button');
const show = who => {
  whoButtons.forEach(b => b.setAttribute('aria-pressed', b.dataset.who === who));
  document.querySelectorAll('.finder .rows li').forEach(li => { li.hidden = !li.dataset.who.split(' ').includes(who); });
};
whoButtons.forEach(b => b.addEventListener('click', () => show(b.dataset.who)));
if (whoButtons.length) show(whoButtons[0].dataset.who);

const flight = document.querySelector('.flight');
if (flight) {
  const path = flight.querySelector('.route'), mask = flight.querySelector('.reveal'), bug = flight.querySelector('.tiny');
  const len = path.getTotalLength();
  mask.style.strokeDasharray = len;
  const place = t => {
    const p = path.getPointAtLength(len * t), q = path.getPointAtLength(Math.min(len, len * t + 4));
    const o = path.getPointAtLength(Math.max(0, len * t - 4));
    const angle = Math.atan2(q.y - o.y, q.x - o.x) * 180 / Math.PI + 90;
    bug.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${angle})`);
    mask.style.strokeDashoffset = len * (1 - t);
  };
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) place(1);
  else {
    let queued = false;
    const update = () => {
      queued = false;
      const r = flight.getBoundingClientRect(), vh = innerHeight;
      place(Math.min(1, Math.max(0, (vh * .75 - r.top) / (r.height * .9))));
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  }
}

const seen = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('seen'); seen.unobserve(x.target); } }), { threshold: .15 });
document.querySelectorAll('.photo').forEach(p => seen.observe(p));

const words = document.querySelector('.words');
if (words) {
  words.innerHTML = words.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
  const spans = [...words.children];
  const light = () => {
    const r = words.getBoundingClientRect(), t = (innerHeight * .88 - r.top) / (innerHeight * .45);
    spans.forEach((s, i) => s.classList.toggle('on', t > i / spans.length));
  };
  addEventListener('scroll', light, { passive: true });
  light();
}

document.querySelectorAll('.video').forEach(b => b.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1`;
  f.title = b.textContent.trim(); f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true;
  const box = document.createElement('div');
  box.className = 'video'; box.append(f); b.replaceWith(box);
}, { once: true }));

document.querySelectorAll('.msg [name=phone]').forEach(p => p.addEventListener('change', () => {
  if (p.validity.valid && p.value) p.value = p.value.replace(/\D/g, '').slice(-10).replace(/(...)(...)(....)/, '$1-$2-$3');
}));

document.querySelectorAll('.msg').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  const body = `${f.message}\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}`.replace(/\r?\n/g, '\r\n');
  location.href = `${form.action}?subject=${encodeURIComponent('Website message from ' + f.name)}&body=${encodeURIComponent(body)}`;
  const out = form.querySelector('.msg__out'), [user, host] = form.action.slice(7).split('@');
  out.textContent = `Your email should now be open with the message filled in. Press Send there to finish. If it did not open, call 216-282-7438 or email ${user}@`;
  out.append(document.createElement('wbr'), `${host}.`);
}));
