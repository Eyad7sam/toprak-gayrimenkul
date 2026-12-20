(() => {
  if ($('#stack')) {

  /* ---------- projects: full cards that stack over each other ---------- */
  $('#stack').innerHTML = PROJECTS.map((p, i) => `<a class="sc" href="project.html?id=${p.id}"><div class="sc-in"><div class="sc-im"><img ${pic(p.cover)} alt="${p.name}" loading="lazy" data-par><span class="st ${p.status}">${p.statusTxt}</span>${p.ex ? '<span class="exm">Örnek</span>' : ''}</div><div class="sc-t"><span class="sc-n" dir="ltr" aria-hidden="true">0${i + 1}</span><h3 class="gt">${p.name}</h3><p>${p.line}</p><div class="sc-p"><small>${p.statusTxt}</small><b>${p.priceTxt}</b></div><ul class="pk">${p.key.filter(k => !k[0].includes('$')).slice(0, 3).map(k => `<li><b>${k[0]}</b><span>${k[1]}</span></li>`).join('')}</ul><span class="btn btn-main">İlan detayları</span></div></div></a>`).join('');
  hydrate($('#stack'));
  if (!REDUCE) $$('.sc').forEach((e, i, a) => { if (i < a.length - 1) gsap.to($('.sc-in', e), { scale: .93, ease: 'none', scrollTrigger: { trigger: a[i + 1], start: 'top 85%', end: 'top 12%', scrub: true } }); });
  }

  /* ---------- offers ---------- */
  const ol = $('#ofList'); if (ol) { ol.innerHTML = OFFERS.filter(o => !ol.dataset.only || o.cz).map(o => `<a class="of rv" href="${o.href || waLink('Şu ilan hakkında bilgi istiyorum: ' + o.wa + '.')}"${o.href ? '' : ' target="_blank" rel="noopener"'}><span class="op" dir="ltr" data-reel>${o.price}</span><span class="tag">${o.tag}</span><div class="ot"><h3>${o.t}</h3><p>${o.d}</p></div><span class="go">${o.href ? 'Detaylar' : 'Bilgi al'}${ICO.next}</span></a>`).join(''); hydrate(ol); }

  /* ---------- tour video ---------- */
  const v = $('#tourV'); if (v) film(v, $('#tourP'));
})();
