(() => {
  const T = [['', 'Tüm ilanlar'], ['sale', 'Satılık'], ['rent', 'Kiralık']];
  const H = { '': 'Başakşehir’deki ilanlarımız', sale: 'Satılık', rent: 'Kiralık' };
  let t = new URLSearchParams(location.search).get('t') || ''; if (!(t in H)) t = '';
  $('#app').innerHTML = `<section class="pg-top"><div class="wrap"><h1 class="gt"></h1><p class="pg-p" data-ty>Fotoğraflar ve detaylar tek yerde. Fiyatı talep üzerine gönderiyoruz.</p><div class="seg" role="group" aria-label="İlan tipi">${T.map(x => `<button type="button" data-t="${x[0]}">${x[1]}</button>`).join('')}</div></div></section><section class="wrap" style="padding-bottom:clamp(80px,9vw,140px)"><div class="duo" id="list"></div></section>`;
  const draw = () => {
    const h = $('h1'), n = h.cloneNode(); n.textContent = H[t]; n.className = 'gt'; n.dataset.k = 1.8; n.dataset.now = ''; h.replaceWith(n); motion(n); live(n.parentNode); document.title = H[t] + ' | Toprak Gayrimenkul'; $$('.seg button').forEach(b => { b.classList.toggle('on', b.dataset.t === t); b.setAttribute('aria-pressed', b.dataset.t === t); });
    const l = PROJECTS.filter(p => !t || p.status === t); $('#list').innerHTML = l.map(card).join('') + (t !== 'rent' ? slotCard('Satılık') : '') + (t !== 'sale' ? slotCard('Kiralık') : ''); hydrate($('#list'));
  };
  $('.seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; t = b.dataset.t; history.replaceState(null, '', 'projects.html' + (t ? '?t=' + t : '')); draw(); });
  draw(); hydrate($('.pg-top'));
})();
