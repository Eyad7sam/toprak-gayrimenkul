/* A pause between sections. When the end of a section reaches the bottom of the screen it stays there for one scroll;
   the next scroll brings the next section. All native: a sticky section with a short resting space, and a snap point at its end. */
(() => {
  const main = $('main'); if (!main || REDUCE) return;
  const P = [], dot = h => { const i = document.createElement('i'); i.className = 'sp'; h.append(i); P.push(i); };
  const ro = new ResizeObserver(es => es.forEach(e => e.target.style.setProperty('--h', Math.round(e.target.offsetHeight) + 'px')));
  [...main.children].forEach(s => {
    if (s.matches('.hero,.cz,.say,.svx')) return dot(s);                  // scenes that already hold the screen by themselves
    if (s.tagName !== 'SECTION' || s.matches('.stories,.top,.pg-top,.pj-hero,.oth')) return;
    const w = document.createElement('div'); w.className = 'hd'; s.before(w); w.append(s); dot(w); s.style.setProperty('--h', s.offsetHeight + 'px'); ro.observe(s);
  });
  document.documentElement.classList.add('flow');
  /* once it has rested on a section end, that point lets go, so the next scroll is always free */
  let at = null, t = 0; const pos = e => e.getBoundingClientRect().bottom - innerHeight;
  const rest = () => { at = null; P.forEach(e => { const d = Math.abs(pos(e)); if (d < 6) at = e; else if (d > innerHeight * .6) e.classList.remove('off'); }); };
  const free = () => { if (at) at.classList.add('off'); };
  if ('onscrollend' in window) addEventListener('scrollend', rest); else addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(rest, 140); }, { passive: true });
  ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach(n => addEventListener(n, free, { passive: true }));
  ScrollTrigger.refresh();
})();
