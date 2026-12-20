/* 2 s intro on every page (refresh or direct visit) */
(() => {
  const intro = $('#intro'), play = document.documentElement.classList.contains('ino'), heroL = window.heroLoad || (() => {});
  if (play) {
    intro.classList.add('on'); lock(true); 
    const c = $('#introC'), x = c.getContext('2d'), w = $('#introW'); w.innerHTML = LOGO.word();
    const sil = new Path2D(LOGO.SIL), body = new Path2D(LOGO.SIL + LOGO.HOLES), det = new Path2D(LOGO.DET);
    const V = { draw: 0, light: 0, z: 0 }; let W, H, D;
    const size = () => { D = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D; };
    const FX = 180, FY = 292, CX = 180, CY = 192;             // zoom point: the open floor inside the house, under the key
    const draw = () => {
      const s0 = Math.min(W * .5, H * .36, 300) / 365, s1 = Math.max(W / 88, H / 64) * 1.25;
      const s = s0 * Math.pow(s1 / s0, V.z), k = Math.min(1, V.z * 1.7), kk = k * k * (3 - 2 * k);
      const px = CX + (FX - CX) * kk, py = CY + (FY - CY) * kk, oy = -H * .06 * (1 - kk);
      x.setTransform(D, 0, 0, D, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.fillStyle = '#F3F5F9'; x.fillRect(0, 0, W, H);
      x.translate(W / 2, H / 2 + oy); x.scale(s, s); x.translate(-px, -py);
      if (V.light > 0) { x.globalCompositeOperation = 'destination-out'; x.globalAlpha = V.light; x.fill(sil); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; }
      const g = x.createLinearGradient(10, 10, 350, 355); LOGO.STOPS.forEach(a => g.addColorStop(a[0], a[1]));
      x.save(); x.beginPath(); const e = 440 * V.draw; x.moveTo(-10, 375); x.lineTo(370, 375); x.lineTo(370, 375 - e); x.lineTo(-10, 375 - Math.max(0, e - 60)); x.closePath(); x.clip();
      x.fillStyle = g; x.fill(body, 'evenodd'); x.fill(det); x.restore();
    };
    size(); addEventListener('resize', size); draw();
    const done = () => { intro.remove(); lock(false); removeEventListener('resize', size); heroL(); };
    const go = () => {
      const s0 = Math.min(W * .5, H * .36, 300) / 365; gsap.set(w, { xPercent: -50, y: 182 * s0 - H * .06 + 26, color: '#0A1A35' });
      gsap.timeline({ onUpdate: draw, onComplete: done }).timeScale(1.5)
        .to(V, { draw: 1, duration: .95, ease: 'power2.inOut' }, 0)
        .fromTo(w, { opacity: 0 }, { opacity: 1, duration: .5, ease: 'power1.out' }, .55)
        .to(V, { light: 1, duration: .55, ease: 'power1.inOut' }, 1.05)
        .to(w, { opacity: 0, duration: .35 }, 1.5)
        .to(V, { z: 1, duration: 1.5, ease: 'power3.in' }, 1.5);
    };
    Promise.race([window.heroReady || document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(() => requestAnimationFrame(go));
  } else { intro.remove(); heroL(); }
})();
