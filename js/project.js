(() => {
  const p = PROJECTS.find(x => x.id === new URLSearchParams(location.search).get('id')) || PROJECTS[0];
  document.title = p.name + ' | Toprak Gayrimenkul';
  const wall = 'M20 20H300V220H20Z', PL = {
    studio: `${wall}M20 150H110V220M110 150V165M200 20V70H300M130 220h50`, one: `${wall}M180 20V130H300M180 105V130H150M20 140H110V220M110 140v20M120 220h40M230 20h40`,
    two: `${wall}M170 20V220M170 110H300M170 70v-20M170 160v-20M20 140H100V220M100 140v18M220 20h40M220 220h40M60 20h60`, three: `${wall}M130 20V100H20M130 100H300M215 20V100M150 100v30M20 150H90V220M90 150v16M200 220V150H300M200 170v-20M55 20h40M160 20h30M245 20h30M110 220h60` };
  const plan = k => `<svg viewBox="0 0 320 240" aria-hidden="true">${PL[k].split(/(?=M)/).map((d, i) => `<path pathLength="1" style="--i:${i}" d="${d}"/>`).join('')}</svg>`;
  const subs = [['ov', 'Genel bakış'], ['gal', 'Fotoğraflar'], ['amen', 'Özellikler'], ['loc', 'Konum'], ['ask', 'Bilgi al']];
  const fig = a => `<figure data-open><img ${pic(a.s)} alt="${a.t}" loading="lazy" data-par><figcaption>${a.t}${a.ph ? '<small>Temsili görsel</small>' : ''}</figcaption></figure>`;
  const G = p.gallery, N = G.length;
  $('#app').innerHTML = `
  <section class="pj-hero${p.cover ? '' : ' plain gs'}">${p.cover ? `<picture><source media="(max-width:699px)" srcset="${p.coverM}"><img id="pjI" src="${p.cover}" alt="${p.name}" fetchpriority="high"></picture>` : NOP}
    <div class="pj-in"><div class="wrap"><span class="ch">${p.statusTxt}</span>${p.ex ? '<span class="ch exm-h">Örnek ilan</span>' : ''}<h1 class="gt gd" data-k="1.4" data-now>${p.name}</h1><p class="loc">${ICO.pin}${p.area}</p><ul class="keys">${p.key.map(k => `<li><b>${k[0]}</b><span>${k[1]}</span></li>`).join('')}</ul></div></div></section>
  <nav class="sub" aria-label="İlan bölümleri"><div class="wrap sub-in">${subs.map(s => `<a href="#${s[0]}">${s[1]}</a>`).join('')}</div></nav>
  <section class="sec" id="ov"><div class="wrap ov"><div><p class="lead" data-fill>${p.about[0]}</p><p class="txt" data-ty>${p.about[1]}</p><ul class="fit">${p.fit.map(f => `<li>${ICO.check}${f}</li>`).join('')}</ul></div><ul class="nums" data-up>${p.nums.map(n => `<li><b dir="ltr" data-reel>${n[0]}</b><span>${n[1]}</span></li>`).join('')}</ul></div></section>
  <section class="gal" id="gal"><div class="wrap"><h2 class="gt" data-k="1.6">Fotoğraflar</h2></div>${N ? `<div class="g-view" id="gv">${G.map((g, i) => `<div class="g-sl" data-i="${i}"><img ${pic(g.s)} alt="${g.t}" ${i > 2 ? 'loading="lazy"' : ''}></div>`).join('')}</div>
    <div class="wrap"><div class="g-bar"><p class="g-cap"><span id="gT"></span><span class="c" dir="ltr" id="gC"></span></p><div class="g-nav"><button class="rnd" id="gP" aria-label="Önceki fotoğraf">${ICO.prev}</button><button class="rnd" id="gN" aria-label="Sonraki fotoğraf">${ICO.next}</button></div></div><div class="thumbs" id="gTh">${G.map((g, i) => `<button data-i="${i}" aria-label="${g.t}"><img src="${tiny(g.s)}" alt="" loading="lazy"></button>`).join('')}</div></div>` : `<div class="wrap"><div class="g-no">${NOP}</div><p class="g-nt">Bu ilanın fotoğrafları henüz eklenmedi.</p></div>`}</section>
  <section class="sec" id="amen"><div class="wrap am-g${p.amenImg ? '' : ' solo'}">${p.amenImg ? `<div class="am-im">${fig(p.amenImg)}${p.amenImg2 ? fig(p.amenImg2) : ''}</div>` : ''}<div class="rv"><h2 class="gt" data-k="1.4">Özellikler</h2><ul class="am-l" data-up>${p.amen.map(a => `<li>${ICO[a[0]]}${a[1]}</li>`).join('')}</ul></div></div></section>
  <section class="sec loc-s" id="loc"><div class="wrap lo-g"><div class="rv"><h2 class="gt" data-k="1.4">Konum ve çevresi</h2><ul class="lo-l" data-up>${p.near.map(n => `<li>${ICO.pin}${n}</li>`).join('')}</ul></div><div class="mapb rv" id="mp">${p.cover ? `<img ${pic(p.cover)} alt="" loading="lazy">` : ''}<div><b>${p.area}</b><span>Bölge haritası. Tam konumu sorduğunuzda gönderiyoruz.</span><button type="button" class="btn btn-gold" id="mB">Haritayı aç</button></div></div></div></section>
  <section class="sec contact" id="ask"><div class="wrap ct-g"><div class="rv"><h2 class="gt" data-k="1.4">Bu ilan hakkında sorun</h2><p data-ty class="txt">Fiyatı ve detayları gönderir, yerinde görme randevusu ayarlarız.</p><div class="row"><a class="btn btn-line" data-tel>${ICO.phone}Ara</a></div></div><form class="form rv" data-form="${p.name}"></form></div></section>
  <section class="oth"><div class="wrap"><h2 class="gt">Diğer ilanlar</h2><div class="oth-l">${PROJECTS.filter(x => x.id !== p.id).slice(0, 3).map(x => `<a href="project.html?id=${x.id}">${x.cover ? `<img src="${tiny(x.cover)}" alt="" loading="lazy" width="132" height="100">` : NOP}<span><b>${x.name}</b><small>${x.area}</small><em>${x.statusTxt} · ${x.priceTxt}</em></span>${ICO.next}</a>`).join('')}</div></div></section>`;
  document.body.insertAdjacentHTML('beforeend', `<div class="ask"><div><small>${p.statusTxt}</small><b>${p.priceTxt}</b></div><a class="btn btn-main" target="_blank" rel="noopener" data-wa="Şu ilan hakkında bilgi istiyorum: ${p.name}.">${ICO.wa}Hemen sor</a></div>
  <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Fotoğraf galerisi" inert><img alt=""><button class="rnd cl" aria-label="Kapat">${ICO.x}</button><button class="rnd pv" aria-label="Önceki">${ICO.prev}</button><button class="rnd nx" aria-label="Sonraki">${ICO.next}</button><p></p></div>`);
  hydrate(document); headMeas();

  if (N) {
  /* gallery: large centre picture, neighbours peeking at both sides */
  const gv = $('#gv'), sl = $$('.g-sl', gv), th = $$('#gTh button'), lb = $('#lb'); let g = 0;
  const lay = () => {
    const W = gv.clientWidth, H = gv.clientHeight, cw = Math.min(W * (W < 700 ? .84 : .62), H * 1.75), tw = Math.min(W < 700 ? W * .72 : W * .24, H * .62), gap = W < 700 ? 12 : 22;
    const wd = sl.map((e, i) => G[i].v ? Math.max(tw, Math.min(H * .62, W * .8)) : cw); sl.forEach((e, i) => e.style.width = wd[i] + 'px');
    sl.forEach((e, i) => { let d = ((i - g) % N + N) % N; if (d > N / 2) d -= N; let x = 0; const st = Math.sign(d); for (let k = 0; k < Math.abs(d); k++) { const a = ((g + st * k) % N + N) % N, b = ((g + st * (k + 1)) % N + N) % N; x -= DIR * st * ((wd[a] + wd[b]) / 2 + gap); } const far = Math.abs(d) > N / 2 - 1; e.style.transform = `translate3d(calc(-50% + ${x}px),0,0) scale(${d ? .9 : 1})`; e.style.opacity = far ? 0 : d ? .5 : 1; e.style.visibility = Math.abs(d) > 3 && far ? 'hidden' : ''; });
    $('#gT').textContent = G[g].t; $('#gC').textContent = `${g + 1} / ${N}`; th.forEach((b, i) => b.classList.toggle('on', i === g));
    const b = th[g], r = $('#gTh'); r.scrollTo({ left: b.offsetLeft - r.offsetLeft - r.clientWidth / 2 + 46, behavior: 'smooth' });
    if (lb.classList.contains('on')) { $('img', lb).src = G[g].s; $('p', lb).textContent = G[g].t; }
  };
  const step = d => { g = (g + d + N) % N; lay(); }; $('#gN').onclick = () => step(1); $('#gP').onclick = () => step(-1);
  $('#gTh').onclick = e => { const b = e.target.closest('button'); if (b) { g = +b.dataset.i; lay(); } };
  let x0 = null, mv = 0; const swipe = el => { el.addEventListener('pointerdown', e => { x0 = e.clientX; mv = 0; }); el.addEventListener('pointermove', e => { if (x0 !== null) mv = e.clientX - x0; }); const up = () => { if (x0 === null) return; x0 = null; if (Math.abs(mv) > 40) step((mv > 0 ? 1 : -1) * DIR); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up); el.addEventListener('dragstart', e => e.preventDefault()); };
  swipe(gv); swipe(lb);
  const lbSet = o => { lb.classList.toggle('on', o); lb.inert = !o; lock(o); if (o) { lay(); $('.cl', lb).focus(); } };
  gv.addEventListener('click', e => { if (Math.abs(mv) > 10) return; const s = e.target.closest('.g-sl'); if (!s) return; if (+s.dataset.i === g) lbSet(true); else { g = +s.dataset.i; lay(); } });
  $('.cl', lb).onclick = () => lbSet(false); $('.nx', lb).onclick = () => step(1); $('.pv', lb).onclick = () => step(-1);
  addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') lbSet(false); if (e.key === 'ArrowLeft') step(DIR); if (e.key === 'ArrowRight') step(-DIR); });
  addEventListener('resize', lay); lay();
  }

  $('#mB').onclick = () => { $('#mp').innerHTML = `<iframe title="Bölge haritası" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(p.map)}&z=13&hl=${document.documentElement.lang}&output=embed"></iframe>`; };

  /* section tabs follow the scroll */
  const A = $$('.sub a'), secs = subs.map(s => document.getElementById(s[0])), bar = $('.sub-in'); let on = -1;
  const spy = () => { let k = -1; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) k = i; }); if (k === on) return; on = k; A.forEach((a, i) => a.classList.toggle('on', i === k)); if (k >= 0) { const a = A[k], r = bar.getBoundingClientRect(), b = a.getBoundingClientRect(); bar.scrollBy({ left: b.left + b.width / 2 - r.left - r.width / 2, behavior: 'smooth' }); } };
  let sq = 0; addEventListener('scroll', () => { if (!sq) sq = requestAnimationFrame(() => { sq = 0; spy(); }); }, { passive: true }); spy();
  if (!REDUCE) { if (p.cover) gsap.fromTo('#pjI', { yPercent: 0 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.pj-hero', start: 'top top', end: 'bottom top', scrub: .4 } }); gsap.fromTo('.pj-in .wrap > *', { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .09, delay: .15 }); }
  if (location.hash) setTimeout(() => { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }, 200);
})();
