/* Top of the home page: the same view in the morning and in the evening. Scrolling moves the day on;
   resting at the top, morning and evening trade places by themselves. Only opacity and transform change. */
(() => {
  const h = $('#top'); if (!h) return;
  const st = $('#stage'), hz = $('#hz'), N = $('.hz-n', h), G = $('.hz-g', h), veil = $('.hero-veil', h), hdr = $('#hdr'), caps = $$('.cap', h), dots = $$('.dots i', h), im = $$('img', hz);
  const ok = i => (i.decode ? i.decode() : Promise.resolve()).catch(() => {});
  window.heroReady = ok(im[0]); let ready = false; ok(im[1]).then(() => ready = true);
  const ease = x => x * x * (3 - 2 * x), cl = x => Math.min(1, Math.max(0, x));
  let base = 0, k = 0, fade = null, cur = 0, seen = true, run = false, last = 0, capI = 0, nq = -1, HH = 1;
  const size = () => { HH = Math.max(1, h.offsetHeight - innerHeight); wake(); }, prog = () => cl(scrollY / HH);
  const frame = t => {
    const dt = Math.min(.05, (t - last) / 1000); last = t; const p = prog();
    cur += (p - cur) * (REDUCE ? 1 : 1 - Math.exp(-dt * 9)); if (Math.abs(p - cur) < .0004) cur = p;
    if (fade !== null) { fade = Math.min(1, fade + dt / 2.6); if (fade === 1) { base = 1 - base; fade = null; } }
    const f = fade === null ? 0 : ease(fade), c = ease(cl((cur - .22) / .5)), b = base + (1 - 2 * base) * f; k = b + (1 - 2 * b) * c;
    N.style.opacity = k.toFixed(3); G.style.opacity = (Math.sin(k * Math.PI) * .9).toFixed(3); G.style.transform = `translate3d(0,${(k * 16).toFixed(2)}%,0)`;
    if (!REDUCE) hz.style.transform = `scale(${(1 + cur * .1).toFixed(4)})`;
    const q = Math.round(k * 24) / 24; if (q !== nq) { veil.style.setProperty('--n', (nq = q).toFixed(3)); st.classList.toggle('nt', k > .5); hdr.classList.toggle('night', k > .5); }
    let ci = -1; caps.forEach((e, i) => { if (p >= +e.dataset.a && p <= +e.dataset.b) ci = i; });
    if (ci !== capI) { capI = ci; caps.forEach((e, i) => { e.classList.toggle('is-on', i === ci); e.inert = i !== ci; }); if (ci >= 0) dots.forEach((e, i) => e.classList.toggle('on', i === ci)); }
    if (seen && (cur !== p || fade !== null)) requestAnimationFrame(frame); else run = false;
  };
  const wake = () => { if (run || !seen) return; run = true; last = performance.now(); requestAnimationFrame(frame); };
  caps.forEach((e, i) => e.inert = i !== 0);
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', size); addEventListener('load', size); size();
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(st);
  if (!REDUCE) setInterval(() => { if (ready && seen && !document.hidden && fade === null && scrollY < 4 && !document.documentElement.classList.contains('locked')) { fade = 0; wake(); } }, 7000);
})();
