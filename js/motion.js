/* Shared motion. Everything is opt-in through data attributes and runs once per element.
   data-k      heading whose last long word stretches with a real kashida (letter spacing in Latin)
   data-ty     text that types itself
   data-reel   number whose digits roll like a counter
   data-fill   paragraph that fills word by word with the scroll
   data-open   picture that opens up from a smaller window
   data-par    picture that drifts inside its frame
   data-x      line that slides in sideways with the scroll (1 from the start side, -1 from the end side)
   data-up     children that come up one after another
   data-draw   svg that draws itself
   data-eat    button whose icon eats the label and gives it back */
(() => {
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  const ZJ = '‍', TW = 'ـ', AR = document.documentElement.lang === 'ar';
  const NOJ = 'اآأإٱدذرزوؤةىء';           // letters that never join to the next one
  const st = (t, a, b, s = .5) => ({ trigger: t, start: a, end: b, scrub: s });

  /* once the element is on screen; inside a hero caption: when that caption shows */
  const seen = (el, on, off) => {
    const cap = el.closest('.cap,.beat');
    if (cap) { let was = null; const f = () => { const v = cap.classList.contains('is-on'); if (v === was) return; was = v; v ? on() : off && off(); }; new MutationObserver(f).observe(cap, { attributes: true, attributeFilter: ['class'] }); return f(); }
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) on(); else if (off) off(); }), { rootMargin: '0px 0px -12% 0px' }).observe(el);
  };

  /* ---------- kashida: the typeface's own curved stretch, on a variable axis (fonts/thm-k) ---------- */
  const letters = w => w.match(/[\s\S][ً-ْٰ]*/g) || [];
  const CURVE = 'بتثنيئملسشصضه', MAX = 70;       // letters with a curved stretch; 70 = three tatweels, as in the videos
  const probe = document.createElement('span'); probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:700 100px ThmK;left:0;top:0'; document.body.append(probe);
  const grows = (a, b) => { probe.textContent = a + TW + b; probe.style.fontVariationSettings = '"KASH" 0'; const w = probe.offsetWidth; probe.style.fontVariationSettings = '"KASH" 100'; return probe.offsetWidth - w > 40; };
  const cut = w => { const L = letters(w), n = L.length; if (n < 3) return -1; for (const i of [n - 2, n - 1, n - 3, n - 4]) { if (i < 1) continue; const a = L[i - 1], b = L[i][0]; if (a.length > 1 || !CURVE.includes(a) || !/[ؠ-ي]/.test(b) || (a === 'ل' && 'اآأإ'.includes(b))) continue; const A = L.slice(0, i).join(''), B = L.slice(i).join(''); if (grows(A, B)) return A.length; } return -1; };
  const fontK = AR ? document.fonts.load('700 100px ThmK', 'بـ') : Promise.resolve();
  const kash = h => {
    const txt = h.textContent.trim(), ws = txt.split(/\s+/); if (h.querySelector('*')) return; h.setAttribute('aria-label', txt);
    fontK.then(() => {
      let i = ws.length - 1, c = -1; if (AR) while (i >= 0 && (c = cut(ws[i])) < 0) i--; if (i < 0) return;
      const w = ws[i]; h.innerHTML = [...ws.slice(0, i), `<span class="kw${AR ? ' kv' : ''}">${AR ? w.slice(0, c) + TW + w.slice(c) : w}</span>`, ...ws.slice(i + 1)].join(' ');
      const el = h.querySelector('.kw'), v = { p: 0 }; let m = 1;
      const put = p => { v.p = p; if (AR) el.style.fontVariationSettings = `"KASH" ${Math.round(p * m * MAX / 1.5) * 1.5}`; else el.style.letterSpacing = (p * m * .05).toFixed(4) + 'em'; };
      /* the stretch never pushes a word to another line */
      const room = () => { const was = v.p; put(0); const h0 = h.offsetHeight; for (m of [1, .75, .5, .25, 0]) { put(1); if (h.offsetHeight <= h0 && h.scrollWidth <= h.clientWidth + 2) break; } put(was); };
      room(); let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; room(); } });
      if (REDUCE) return put(1);
      seen(h, () => gsap.to(v, { p: 1, duration: 1.5, delay: .3, ease: 'power2.inOut', overwrite: true, onUpdate: () => put(v.p) }), () => { gsap.killTweensOf(v); put(0); });
    });
  };

  /* ---------- typing: the whole text keeps its place, so nothing jumps ---------- */
  const type = el => {
    const t = el.textContent.trim().replace(/\s+/g, ' '); el.setAttribute('aria-label', t); if (REDUCE) return;
    el.innerHTML = '<span></span><i class="crt"></i><span class="gh"></span>'; const [a, , b] = el.children; let n = -1, tm = 0;
    const put = k => { const x = t[k - 1], y = t[k], j = x && y && /[ؠ-يً-ْ]/.test(x) && /[ؠ-يً-ْ]/.test(y) && !NOJ.includes(x); a.textContent = t.slice(0, k) + (j ? ZJ : ''); b.textContent = (j ? ZJ : '') + t.slice(k); };
    put(0); const step = () => { put(++n); if (n < t.length) tm = setTimeout(step, t[n - 1] === ' ' ? 46 : 26); else el.classList.add('done'); };
    seen(el, () => { if (n < 0) { n = 0; tm = setTimeout(step, 380); } }, el.closest('.cap') ? () => { clearTimeout(tm); n = -1; put(0); el.classList.remove('done'); } : null);
  };

  /* ---------- rolling digits ---------- */
  window.reel = el => {
    const t = el.textContent.trim(); el.setAttribute('aria-label', t); let k = 0;
    el.innerHTML = t.replace(/[$%]?\d[\d.,+]*%?/g, s => `<span class="rl" dir="ltr">${[...s].map(c => /\d/.test(c) ? `<span class="rd"><span>${c}</span><i data-d="${c}" data-i="${k++}">${Array.from({ length: 20 }, (_, j) => `<b>${j % 10}</b>`).join('')}</i></span>` : `<span>${c}</span>`).join('')}</span>`);
    const C = [...el.querySelectorAll('i')]; el.roll = p => C.forEach((c, i) => { const q = Math.min(1, Math.max(0, p * 1.35 - i * .07)), e = 1 - Math.pow(1 - q, 3); c.style.transform = `translate3d(0,${-(10 + +c.dataset.d) * e * 5}%,0)`; });
    if (REDUCE) return el.roll(1); el.roll(0); if (el.dataset.reel === 'scrub') return;
    seen(el, () => requestAnimationFrame(() => { C.forEach((c, i) => c.style.transition = `transform 1.5s cubic-bezier(.16,1,.3,1) ${i * 60}ms`); el.roll(1); }), () => { C.forEach(c => c.style.transition = 'none'); el.roll(0); });
  };

  const fill = el => {
    const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w); const s = document.createElement('span'); s.className = 'fw'; s.textContent = w; f.append(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && !c.matches('.ico')) c.classList.add('fw'); });
    walk(el); if (REDUCE) return; const W = [...el.querySelectorAll('.fw')], pin = el.closest('[data-pin]');
    gsap.fromTo(W, { opacity: .14 }, { opacity: 1, ease: 'none', stagger: .12, duration: .4, scrollTrigger: pin ? st(pin, 'top 35%', 'bottom bottom', .3) : st(el, 'top 82%', 'bottom 48%', .3) });
  };

  const eat = b => {
    const t = b.textContent.trim(); b.setAttribute('aria-label', t); b.innerHTML = `<span class="eat"><i>${ICO.wa}</i><span>${t}</span></span>`; if (REDUCE) return;
    const box = b.firstChild, ic = box.children[0], tx = box.children[1], s = RTL ? -1 : 1; let tl;
    const make = () => { const w = tx.offsetWidth + 10, v = { p: 0 }; const put = () => { const x = v.p * w; ic.style.transform = `translateX(${s * x}px) scale(${1 + Math.sin(v.p * Math.PI * 9) * .09 * (v.p > 0 && v.p < 1)})`; const c = Math.max(0, x - 4); tx.style.clipPath = s > 0 ? `inset(-6px -2px -6px ${c}px)` : `inset(-6px ${c}px -6px -2px)`; };
      return gsap.timeline({ repeat: -1, repeatDelay: 2.2, delay: 1.2 }).to(v, { p: 1, duration: 1.15, ease: 'power1.inOut', onUpdate: put }).to(ic, { keyframes: { rotation: [0, -16, 14, 0] }, duration: .5 }, '+=.15').to(v, { p: 0, duration: 1, ease: 'power2.inOut', onUpdate: put }, '+=.1'); };
    document.fonts.ready.then(() => new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl = tl || make(); tl.play(); } else if (tl) tl.pause(); }).observe(b));
  };

  const draw = el => { const P = [...el.querySelectorAll('path,circle,rect')]; P.forEach(p => p.setAttribute('pathLength', 1)); if (REDUCE) return; gsap.fromTo(P, { strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: .1, scrollTrigger: { trigger: el, start: 'top 80%' } }); };

  const each = (r, a, f) => [...(r.matches && r.matches(`[${a}]`) ? [r] : []), ...r.querySelectorAll(`[${a}]`)].forEach(e => { const k = '_' + a; if (!e[k]) { e[k] = 1; f(e); } });
  window.motion = r => {
    each(r, 'data-k', kash); each(r, 'data-ty', type); each(r, 'data-reel', reel); each(r, 'data-fill', fill); each(r, 'data-eat', eat); each(r, 'data-draw', draw);
    if (REDUCE) return; const ph = innerWidth < 700;
    each(r, 'data-open', e => ph && e.querySelector('video') ? 0 : gsap.fromTo(e, { clipPath: ph ? 'inset(9% 7% 9% 7% round 6px)' : 'inset(16% 22% 16% 22% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'none', scrollTrigger: st(e, 'top 92%', 'top 22%') }));
    each(r, 'data-par', e => gsap.fromTo(e, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: 'none', scrollTrigger: st(e.parentNode, 'top bottom', 'bottom top', true) }));
    each(r, 'data-x', e => gsap.fromTo(e, { xPercent: (ph ? 26 : 34) * +e.dataset.x * DIR }, { xPercent: 0, ease: 'power1.out', scrollTrigger: st(e, 'top 100%', 'top 48%') }));
    each(r, 'data-up', e => gsap.fromTo(e.children, { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power3.out', stagger: .09, scrollTrigger: { trigger: e, start: 'top 84%' } }));
  };

  /* moving gradients only run while they are on screen */
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)));
  window.live = r => r.querySelectorAll('.gt,.gs:not(.band),.btn-main,.mark-a,.ring,.ft-wm').forEach(e => { if (!e._l) { e._l = 1; io.observe(e); } });
  motion(document); live(document);
  addEventListener('load', () => ScrollTrigger.refresh());
})();
