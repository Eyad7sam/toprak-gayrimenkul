/* Services: the screen holds still while the scroll walks through the list; each step opens its own picture. */
(() => {
  $$('[data-svx]').forEach(s => {
    const L = $$('li', s), F = $$('figure', s), n = L.length; if (REDUCE) return s.classList.add('flat');
    let on = 0, q = 0, z = 1;
    const set = i => { if (i === on) return; F.forEach((f, j) => { f.classList.toggle('was', j === on); }); L[on].classList.remove('on'); F[on].classList.remove('on'); on = i; F[i].style.zIndex = ++z; L[i].classList.add('on'); F[i].classList.add('on'); L.forEach((e, j) => $('button', e).setAttribute('aria-expanded', j === i)); };
    const span = () => s.offsetHeight - innerHeight;
    const go = () => { q = 0; const r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const p = Math.min(.9999, Math.max(0, -r.top / span())); set(Math.floor(p * n)); L[on].style.setProperty('--p', (p * n - on).toFixed(3)); };
    addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(go); }, { passive: true }); addEventListener('resize', go); go();
    L.forEach((e, i) => { const b = $('button', e); b.setAttribute('aria-expanded', i === on); b.onclick = () => scrollTo({ top: s.getBoundingClientRect().top + scrollY + span() * (i + .5) / n, behavior: 'smooth' }); });
  });
})();
