(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  window.$ = $; window.$$ = $$;
  window.RTL = document.documentElement.dir === 'rtl'; window.DIR = RTL ? 1 : -1;
  window.REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const I = (d, x = '') => `<svg class="ico" viewBox="0 0 24 24" ${x}>${d}</svg>`;
  window.ICO = {
    wa: '<svg class="ico fill" viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.200 19.600L3 29l6.600-1.700A13 13 0 1 0 16 3Zm0 23.700c-2 0-4-.6-5.700-1.600l-.4-.2-3.900 1 1-3.800-.3-.4A10.700 10.700 0 1 1 16 26.700Zm5.900-8c-.3-.2-1.900-1-2.200-1-.3-.1-.5-.2-.7.1l-1 1.300c-.2.2-.4.2-.7.1a8.800 8.800 0 0 1-4.400-3.800c-.3-.6.3-.5 1-1.700.1-.2 0-.4 0-.6l-1-2.400c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.200 1.100-1.200 2.800s1.200 3.200 1.400 3.500c.2.2 2.400 3.600 5.800 5 2.100 1 3 1 4 .8.7-.1 1.900-.8 2.200-1.500.3-.8.3-1.400.2-1.500l-.6-.4Z"/></svg>',
    home: I('<path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"/>'), build: I('<path d="M4 21V8l8-5 8 5v13M4 21h16M9 21v-5h6v5M8 11h2M14 11h2"/>'),
    cam: I('<rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 11 6-3v8l-6-3"/>'), phone: I('<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    x: I('<path d="M6 6l12 12M18 6 6 18"/>'), next: I(`<path d="${RTL ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/>`), prev: I(`<path d="${RTL ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'}"/>`), check: I('<path d="m5 12.500 4.500 4.500L19 7.500"/>'), pin: I('<path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>'), full: I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    pool: I('<path d="M3 17c2 0 2 1.500 4.500 1.500S10 17 12 17s2 1.500 4.500 1.500S19 17 21 17M8 14V6a2 2 0 0 1 4 0M16 14V6a2 2 0 0 1 4 0M8 10h8"/>'), gym: I('<path d="M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12"/>'), people: I('<circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 2.700-6 6-6s6 2 6 6M16 5.500a3 3 0 0 1 0 5.500M18 14.500c2 .8 3 2.700 3 5.500"/>'),
    shop: I('<path d="M4 9h16l-1-5H5L4 9ZM5 9v11h14V9M9 20v-6h6v6"/>'), ball: I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.500 5.500c4 3.500 4 9.500 0 13M18.500 5.500c-4 3.500-4 9.500 0 13"/>'), walk: I('<path d="M6 21c0-5 12-4 12-9S6 8 6 3M12 21h.01M12 3h.01"/>'), kid: I('<path d="M4 21 8 5h8l4 16M6.500 11h11M9 11v6M15 11v6M8 17h8"/>'),
    health: I('<path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20ZM9 12h6M12 9v6"/>'), tree: I('<path d="M12 21v-8M12 13c-4 0-6-2-6-5a6 6 0 0 1 12 0c0 3-2 5-6 5ZM8 21h8"/>'), bath: I('<path d="M4 12a8 8 0 0 1 16 0M3 12h18M6 12v8h12v-8M12 4V2"/>'), sauna: I('<path d="M4 20h16M6 20v-5h12v5M9 11c-1.500-2 1.500-3 0-5M14 11c-1.500-2 1.500-3 0-5"/>'), car: I('<path d="M4 16v-4l2-5h12l2 5v4M3 16h18v2H3zM7 18v2M17 18v2M7 12.500h.01M17 12.500h.01"/>')
  };
  window.waLink = t => `https://wa.me/${BS.wa}?text=${encodeURIComponent(t ? 'Merhaba, ' + t : 'Merhaba, size Toprak Gayrimenkul sitesinden ulaştım, ilanlarınız hakkında bilgi almak istiyorum.')}`;
  /* phones get the 760px copy of every picture; -t is the thumbnail */
  window.pic = s => `src="${s}" srcset="${s.replace('.webp', '-s.webp')} 760w, ${s} 1600w" sizes="(max-width:699px) 250px, 60vw"`; window.tiny = s => s.replace('.webp', '-t.webp');
  /* a picture that is not there yet: a plain place with a picture icon in the middle */
  window.shot = (s, alt = '', x = '') => s ? `<img ${pic(s)} alt="${alt}" loading="lazy" ${x}>` : NOP;
  window.NOP = `<span class="nop" role="img" aria-label="Fotoğraf yakında eklenecek"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="9" width="38" height="30" rx="5"/><circle cx="16" cy="19" r="3.600"/><path d="m6 34 11-10 8 7 6-5 11 9"/></svg><small>Fotoğraf yakında eklenecek</small></span>`;
  /* one film player for the site: stops and goes back to its cover as soon as it leaves the screen */
  window.film = (v, p) => {
    const rest = () => { p.classList.remove('off'); v.controls = false; };
    p.onclick = () => { v.controls = true; v.play(); }; v.addEventListener('play', () => p.classList.add('off')); v.addEventListener('ended', () => { rest(); v.load(); });
    new IntersectionObserver(([e]) => { if (!e.isIntersecting) { if (!v.paused) v.pause(); rest(); } }).observe(v);
  };
  const money = n => '$' + Math.round(n).toLocaleString('en-US'); window.money = money;
  const page = document.body.dataset.page, q = new URLSearchParams(location.search);
  const NAV = [['index.html', 'Ana sayfa', page === 'home'], ['about.html', 'Hakkımızda', page === 'about'], ['projects.html?t=sale', 'Satılık', page === 'projects' && q.get('t') === 'sale'], ['projects.html?t=rent', 'Kiralık', page === 'projects' && q.get('t') === 'rent'], ['services.html', 'Hizmetlerimiz', page === 'services'], ['contact.html', 'İletişim', page === 'contact']];
  const LG = document.documentElement.lang, here = (location.pathname.match(/(projects|project|about|services|contact)\.html/) || ['index.html'])[0], up = LG === 'tr' ? '' : '../';
  const LANGS = [['tr', 'tr', ''], ['ar', 'sa', 'ar/'], ['en', 'gb', 'en/']], flag = c => `<img src="${up}img/flags/${c}.svg" alt="" width="24" height="18">`;
  const lang = `<details class="lang"><summary aria-label="Dil">${flag(LANGS.find(l => l[0] === LG)[1])}<span>${LG.toUpperCase()}</span></summary><div>${LANGS.map(l => `<a lang="${l[0]}" hreflang="${l[0]}" class="${l[0] === LG ? 'on' : ''}" data-l="${up + l[2] + here}" href="${up + l[2] + here + location.search}">${flag(l[1])}<span>${l[0].toUpperCase()}</span></a>`).join('')}</div></details>`;
  const links = NAV.map(n => `<a href="${n[0]}"${n[2] ? ' aria-current="page"' : ''}>${n[1]}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<header class="hdr" id="hdr"><div class="hdr-in">
    <a class="brand" href="index.html" aria-label="Toprak Gayrimenkul">${LOGO.mark("mark-a")}${LOGO.word()}</a><nav class="nav" aria-label="Menü">${links}</nav>
    <div class="hdr-end">${lang}<a class="btn-call" href="tel:${BS.tel}" aria-label="Ara">${ICO.phone}</a>
    <button class="burger" id="burger" aria-label="Menü" aria-expanded="false"><i></i><i></i></button></div></div></header>
    <div class="menu" id="menu" inert><nav>${links}</nav><a class="btn btn-gold" href="${waLink()}" target="_blank" rel="noopener">${ICO.wa}WhatsApp</a></div>`);
  document.body.insertAdjacentHTML('beforeend', `<nav class="tabbar" aria-label="Hızlı geçiş"><a href="index.html"${page === 'home' ? ' class="on"' : ''}>${ICO.home}<span>Ana sayfa</span></a><a href="projects.html"${page.startsWith('project') ? ' class="on"' : ''}>${ICO.build}<span>İlanlar</span></a><a class="mid" href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp"><i>${ICO.wa}</i><span>WhatsApp</span></a><a href="services.html"${page === 'services' ? ' class="on"' : ''}>${ICO.check}<span>Hizmetlerimiz</span></a><a href="tel:${BS.tel}">${ICO.phone}<span>Ara</span></a></nav>
    <a class="wa-fab" href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICO.wa}</a>`);
  $('#footer').innerHTML = `<div class="ft-wm" aria-hidden="true">${LOGO.mark()}</div><div class="wrap"><div class="ft">
    <p class="ft-a">Başakşehir’de bir emlak ofisiyiz. Güvenle almanız, satmanız ya da kiralamanız için yanınızdayız.</p>
    <nav><h4>İlanlar</h4><a href="projects.html?t=sale">Satılık</a><a href="projects.html?t=rent">Kiralık</a><a href="projects.html">Tüm ilanlar</a></nav>
    <nav><h4>Sayfalar</h4><a href="about.html">Hakkımızda</a><a href="services.html">Hizmetlerimiz</a><a href="contact.html">İletişim</a></nav>
    <nav class="ft-c"><h4>İletişim</h4><a href="${waLink()}" target="_blank" rel="noopener">${ICO.wa}<span>WhatsApp</span></a><a href="tel:${BS.tel}">${ICO.phone}<span>Ara</span></a><a href="contact.html">${ICO.pin}<span>Başakşehir, İstanbul</span></a></nav></div>
    <div class="ft-w" aria-hidden="true">${LOGO.word('pen')}</div>
    <div class="ft-b"><span>© ${new Date().getFullYear()} <span dir="ltr">Toprak Gayrimenkul</span></span><span class="lat" dir="ltr">Your home in Başakşehir starts here.</span></div></div>`;
  window.hydrate = r => {
    $$('img[loading=lazy]', r).forEach(e => e.decoding = 'async');
    $$('[data-mark]', r).forEach(e => e.innerHTML = LOGO.mark());
    $$('[data-tel]', r).forEach(e => e.href = 'tel:' + BS.tel); $$('[data-ico]', r).forEach(e => e.innerHTML = ICO[e.dataset.ico]);
    $$('[data-wa]', r).forEach(e => e.href = waLink(e.dataset.wa)); $$('[data-revs]', r).forEach(e => revs(e));
    $$('[data-form]', r).forEach(f => {
      const id = 'f' + Math.random().toString(36).slice(2, 6), pr = f.dataset.form;
      const sel = (n, l, o) => `<label><span>${l}</span><select name="${n}">${o.map(x => `<option>${x}</option>`).join('')}</select></label>`;
      f.innerHTML = `<label><span>Ad Soyad</span><input name="name" autocomplete="name" required></label><label><span>Telefon numarası</span><input name="phone" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" required></label>${sel('goal', 'Ne istiyorsunuz?', ['Satın alma', 'Kiralama', 'Satış', 'Kiraya verme', 'Danışmanlık'])}${sel('unit', 'Mülk tipi', ['Henüz karar vermedim', '1+1', '2+1', '3+1', '4+1', 'Dükkân'])}<label class="wide"><span>Bütçe veya diğer detaylar (isteğe bağlı)</span><textarea name="note" rows="3"></textarea></label><button class="btn btn-main wide" type="submit" data-eat>WhatsApp ile gönder</button><small class="wide">WhatsApp hazır bir mesajla açılır, göndere siz basarsınız.</small>`;
      f.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(f); open(waLink(`${pr ? 'Şu ilan hakkında bilgi istiyorum: ' + pr + '.' : 'Başakşehir’de bir mülk arıyorum.'}\nAd: ${d.get('name')}\nTelefon: ${d.get('phone')}\nTalep: ${d.get('goal')}\nTip: ${d.get('unit')}${d.get('note') ? '\nDetaylar: ' + d.get('note') : ''}`), '_blank', 'noopener'); });
    });
    if (window.motion) { motion(r); live(r); }
    const rv = $$('.rv:not(.in)', r);
    if (REDUCE || !window.IntersectionObserver) return rv.forEach(e => e.classList.add('in'));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
    rv.forEach(e => io.observe(e));
  };
  const lg = $('.lang'); document.addEventListener('click', e => { if (!lg.contains(e.target)) lg.open = false; });
  lg.addEventListener('toggle', () => $$('a', lg).forEach(a => a.href = a.dataset.l + location.search));
  let locks = 0; window.lock = on => { locks = Math.max(0, locks + (on ? 1 : -1)); document.documentElement.classList.toggle('locked', locks > 0); };
  const menu = $('#menu'), bg = $('#burger'), setM = o => { if (o === menu.classList.contains('on')) return; menu.classList.toggle('on', o); menu.inert = !o; bg.setAttribute('aria-expanded', o); document.body.classList.toggle('menu-on', o); lock(o); };
  bg.onclick = () => setM(!menu.classList.contains('on')); menu.addEventListener('click', e => { if (e.target.closest('a')) setM(false); });
  addEventListener('keydown', e => e.key === 'Escape' && setM(false)); matchMedia('(min-width:1320px)').addEventListener('change', e => e.matches && setM(false));
  const hdr = $('#hdr'), hb = $('.hero') || $('.pj-hero');
  let lim = 10, pst = 300, s1, s2, mv = 0;
  const onS = () => { const y = scrollY, a = y > lim, b = y > pst; if (a !== s1) hdr.classList.toggle('solid', s1 = a); if (b !== s2) document.body.classList.toggle('past', s2 = b); };
  const meas = () => { const h = hb || $('.pj-hero'); if (h) { const H = h.offsetHeight; lim = H - (h.matches('.hero') ? innerHeight * 1.05 : hdr.offsetHeight + 4); pst = H - 160; } onS(); };
  /* while the page moves, decorative gradients hold still, so every frame goes to the scroll */
  const calm = () => { if (!mv) document.documentElement.classList.add('mv'); clearTimeout(mv); mv = setTimeout(() => { mv = 0; document.documentElement.classList.remove('mv'); }, 160); };
  addEventListener('scroll', () => { onS(); calm(); }, { passive: true }); addEventListener('resize', meas); addEventListener('load', meas); meas(); window.headMeas = meas;
  window.card = p => `<a class="pcard rv" href="project.html?id=${p.id}"><div class="ph">${shot(p.cover, p.name, 'data-par')}<span class="st ${p.status}">${p.statusTxt}</span>${p.ex ? '<span class="exm">Örnek</span>' : ''}</div><div class="pb"><div><h3>${p.name}</h3><p>${p.area}</p></div><div class="pr"><small>${p.statusTxt}</small><b>${p.priceTxt}</b></div></div><ul class="pk">${p.key.filter(k => !k[0].includes('$')).slice(0, 3).map(k => `<li><b>${k[0]}</b><span>${k[1]}</span></li>`).join('')}</ul></a>`;

  /* Google reviews: a strip that moves by itself, stops under the finger or the mouse, and can be dragged */
  window.revs = run => {
    if (!run || !window.REVIEWS) return; const L = document.documentElement.lang, D = document.documentElement.dir;
    const one = (r, h) => `<article class="rv-c" dir="${D}"${h ? ' aria-hidden="true"' : ''}><header><i aria-hidden="true">${r.n[0]}</i><span><b dir="auto">${r.n}</b><small>${r.ago}</small></span><em class="gg">Google</em></header><div class="rv-s" role="img" aria-label="5/5">★★★★★</div><p dir="auto">${r.t}</p>${r.o !== L ? `<small class="rv-tr">${r.o === 'tr' ? 'Türkçeden çevrildi' : 'İngilizceden çevrildi'}</small>` : ''}</article>`;
    run.innerHTML = `<div class="rv-track">${REVIEWS.map(r => one(r)).join('')}${REVIEWS.map(r => one(r, 1)).join('')}</div>`;
    if (REDUCE) return; let hold = 0, seen = false, last = 0, x0 = 0, s0 = 0, drag = false, pos = 0;
    const half = () => run.scrollWidth / 2;
    const tick = t => { if (seen) requestAnimationFrame(tick); const dt = Math.min(50, t - (last || t)); last = t; if (hold || drag) { pos = run.scrollLeft; return; } pos += dt * .045; if (pos >= half()) pos -= half(); run.scrollLeft = pos; };
    new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { last = 0; pos = run.scrollLeft; requestAnimationFrame(tick); } }).observe(run);
    let to; const rest = () => { clearTimeout(to); to = setTimeout(() => { hold = 0; pos = run.scrollLeft; }, 1800); };
    run.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold = 1; });
    run.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') rest(); drag = false; run.classList.remove('dg'); });
    run.addEventListener('touchstart', () => { hold = 1; clearTimeout(to); }, { passive: true }); run.addEventListener('touchend', rest, { passive: true });
    run.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; drag = true; x0 = e.clientX; s0 = run.scrollLeft; run.classList.add('dg'); });
    addEventListener('pointermove', e => { if (drag) { run.scrollLeft = s0 - (e.clientX - x0); if (run.scrollLeft >= half()) { run.scrollLeft -= half(); s0 -= half(); } else if (run.scrollLeft <= 0) { run.scrollLeft += half(); s0 += half(); } } });
    addEventListener('pointerup', () => { if (drag) { drag = false; run.classList.remove('dg'); pos = run.scrollLeft; } });
  };
  /* the name at the bottom writes itself, letter by letter, while it is on screen */
  const pen = $('.pen'); $$('path', pen).forEach((p, i) => { p.setAttribute('pathLength', 1); p.style.setProperty('--i', i); });
  new IntersectionObserver(([e]) => pen.classList.toggle('go', e.isIntersecting), { threshold: .35 }).observe(pen);
  /* phone header: the emblem gives the name out, leaves, then comes back and takes it in again */
  const br = $('.brand'), mk = $('.mark', br), wd = $('.word', br), mq = matchMedia('(max-width:1179px)'); let tl;
  const loop = () => {
    if (tl) { tl.kill(); tl = null; } [mk, wd].forEach(e => e.removeAttribute('style')); if (!mq.matches || REDUCE || !window.gsap) return;
    const w = wd.getBoundingClientRect().width / 2 - 11, v = { x: 0 }, side = RTL ? 1 : -1;       // the name opens from the side it is read from
    const put = () => { mk.style.transform = `translate(-50%,-50%) translateX(${v.x}px)`; const c = ((w + v.x) / (2 * w) * 100).toFixed(2); wd.style.clipPath = side > 0 ? `inset(-4px 0 -4px ${c}%)` : `inset(-4px ${(100 - c).toFixed(2)}% -4px 0)`; };
    gsap.set(wd, { opacity: 0 }); put();
    tl = gsap.timeline({ repeat: -1 }).to({}, { duration: 1.3 })
      .to(v, { x: w * side, duration: .45, ease: 'power2.inOut', onUpdate: put }).set(wd, { opacity: 1 })
      .to(v, { x: -w * side, duration: 1, ease: 'power1.inOut', onUpdate: put }).to(mk, { opacity: 0, duration: .3 }, '-=.18')
      .to({}, { duration: 5 })
      .to(mk, { opacity: 1, duration: .3 }).to(v, { x: w * side, duration: .9, ease: 'power1.inOut', onUpdate: put }, '-=.1').set(wd, { opacity: 0 })
      .to(v, { x: 0, duration: .45, ease: 'power2.inOut', onUpdate: put });
  };
  mq.addEventListener('change', loop); addEventListener('load', loop);
  hydrate(document);
})();
