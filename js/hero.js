/* Home top: the office's own building in an arched window. On scroll the photo settles, the small office photo rises,
   the round badge turns. If a Flow video is added later (BS.heroVideo), it plays inside the arch. */
(() => {
  const h = $('#top'); if (!h) return;
  const f = $('.hx-f', h), im = $('img', f);
  window.heroReady = (im.decode ? im.decode() : Promise.resolve()).catch(() => {});
  if (window.BS && BS.heroVideo && !REDUCE) { const v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, autoplay: true, poster: im.currentSrc || im.src }); v.src = BS.heroVideo; v.setAttribute('aria-hidden', 'true'); f.append(v); }
  if (REDUCE || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const st = { trigger: h, start: 'top top', end: 'bottom top', scrub: true };
  gsap.fromTo($$('img,video', f), { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: st });
  gsap.fromTo('.hx-s', { yPercent: 18 }, { yPercent: -26, ease: 'none', scrollTrigger: st });
  gsap.to('.hx-badge svg', { rotate: 220, ease: 'none', scrollTrigger: st });
  gsap.from(f, { clipPath: 'inset(14% 10% 0% 10% round 999px 999px 24px 24px)', duration: 1.4, ease: 'power3.out', delay: document.documentElement.classList.contains('ino') ? 1.9 : .1 });
})();
