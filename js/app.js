(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SPR = 'aversev/local/templates/aversev_ru_dev/img/icons/sprite.svg';
const METRO = { blue: '#2B60C6', red: '#D62E2E', green: '#2E9E4F' };
const DAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const PAGE = 6;
const MAIN_CITIES = ['Минск', 'Брест', 'Витебск', 'Гомель', 'Гродно', 'Могилёв'];
const state = { city: 'Минск', q: '', f: new Set(), sort: 'open', shown: PAGE, view: 'list', active: null, gi: 0,
  mine: (() => { try { return JSON.parse(localStorage.getItem('av-pickup')); } catch (_) { return null; } })() };

/* ---------- тестовые «живые» данные: рейтинг, отзывы, выдачи ---------- */
const rnd = (seed) => { let x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x); };
const REVIEWS = [
  ['Ольга', 'Забрала через 2 дня после заказа, на кассе нашли сразу по номеру.'],
  ['Андрей', 'Удобно, что рядом с метро. Фото входа помогло — сам бы не нашёл.'],
  ['Наталья', 'Заказывала пособия для двоих детей, всё упаковано, ничего не помялось.'],
  ['Ирина', 'Продавец подсказал, где выдача, очереди не было.'],
  ['Дмитрий', 'Бесплатно и недалеко от дома — теперь только так и заказываю.'],
  ['Марина', 'SMS пришла вечером, утром уже забрала. Быстро.'],
];
P.forEach(p => {
  const r = rnd(p.id + 1);
  p.rating = (4.6 + Math.round(r * 4) / 10).toFixed(1).replace('.', ',');
  p.votes = 40 + Math.round(rnd(p.id + 7) * 260);
  p.issued = 80 + Math.round(rnd(p.id + 3) * 900);
  p.avgDays = p.city === 'Минск' ? 2 : 5 + Math.round(rnd(p.id + 5) * 6);
  p.reviews = [REVIEWS[p.id % 6], REVIEWS[(p.id + 2) % 6]];
});

/* ---------- время работы ---------- */
const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const dayKey = d => d === 0 ? 'sun' : d === 6 ? 'sat' : 'wd';
const slot = (p, d) => p.hours[dayKey(d)];
const rng = s => s ? `${s[0]}–${s[1]}` : 'выходной';
function status(p, now = new Date()) {
  const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes(), s = slot(p, d), br = p.hours.br;
  if (s) {
    const o = toMin(s[0]), c = toMin(s[1]);
    if (m >= o && m < c) {
      if (br && d > 0 && d < 6 && m >= toMin(br[0]) && m < toMin(br[1])) return { cls: 'cl', open: false, txt: `Перерыв до ${br[1]}` };
      if (c - m <= 45) return { cls: 'cl', open: true, txt: `Закроется в ${s[1]}` };
      return { cls: 'op', open: true, txt: `Открыто до ${s[1]}` };
    }
    if (m < o) return { cls: 'cl', open: false, txt: `Откроется в ${s[0]}` };
  }
  for (let i = 1; i <= 7; i++) { const nd = (d + i) % 7, ns = slot(p, nd); if (ns) return { cls: 'cl', open: false, txt: `Откроется ${i === 1 ? 'завтра' : DAYS[nd].toLowerCase()} в ${ns[0]}` }; }
  return { cls: 'cl', open: false, txt: 'Закрыто' };
}
function hoursShort(p) {
  const h = p.hours, wd = rng(h.wd), sa = rng(h.sat), su = rng(h.sun);
  let o = wd === sa && sa === su ? `Ежедневно ${wd}` : sa === su ? `Пн–Пт ${wd}<br>Сб–Вс ${sa}` : `Пн–Пт ${wd}<br>Сб ${sa}, Вс ${su}`;
  if (h.br) o += `<br>Перерыв ${rng(h.br)}`;
  return o;
}

/* ---------- города ---------- */
const cities = {}; P.forEach(p => cities[p.city] = (cities[p.city] || 0) + 1);
const others = Object.keys(cities).filter(c => !MAIN_CITIES.includes(c)).sort((a, b) => a.localeCompare(b, 'ru'));
$$('.js-total').forEach(e => e.innerHTML = `${P.length}&nbsp;пунктов в&nbsp;${Object.keys(cities).length}&nbsp;городах`);
function renderBadges() {
  const isOther = state.city !== 'Все' && !MAIN_CITIES.includes(state.city);
  $('#cityBadges').innerHTML = ['Все', ...MAIN_CITIES].map(c =>
    `<a class="popular-badges__item${state.city === c ? ' active' : ''}" data-c="${c}">${c === 'Все' ? 'Вся Беларусь' : c}<i>${c === 'Все' ? P.length : cities[c]}</i></a>`).join('')
    + `<span style="position:relative"><a class="popular-badges__item${isOther ? ' active' : ''}" id="otherBtn">${isOther ? state.city : 'Другой город'}<svg width="12" height="12" style="margin-left:6px;transform:rotate(180deg);fill:currentColor"><use xlink:href="${SPR}#arrow-up"></use></svg></a>
       <div class="dd" id="otherDd" style="left:0;right:auto;top:48px;max-height:320px;overflow:auto">${others.map(c => `<div data-c="${c}" class="${state.city === c ? 'on' : ''}">${c} <span class="muted">${cities[c]}</span></div>`).join('')}</div></span>`;
}

/* ---------- фильтрация ---------- */
const norm = s => s.toLowerCase().replace(/ё/g, 'е');
const nameKey = p => p.name.replace(/[«»"]/g, '');
function filtered() {
  const q = norm(state.q.trim());
  const r = P.filter(p => {
    if (state.city !== 'Все' && p.city !== state.city) return false;
    if (q && !norm([p.name, p.addr, p.type, p.city, p.metro ? p.metro[1] : p.near].join(' ')).includes(q)) return false;
    if (state.f.has('open') && !status(p).open) return false;
    if (state.f.has('weekend') && !(p.hours.sat || p.hours.sun)) return false;
    if (state.f.has('metro') && !(p.metro && p.metro[2] <= 7)) return false;
    if (state.f.has('mall') && !p.mall) return false;
    return true;
  });
  const byName = (a, b) => nameKey(a).localeCompare(nameKey(b), 'ru');
  const mineFirst = (a, b) => (b.id === state.mine) - (a.id === state.mine);
  if (state.sort === 'name') r.sort((a, b) => mineFirst(a, b) || byName(a, b));
  if (state.sort === 'open') r.sort((a, b) => mineFirst(a, b) || (status(b).open - status(a).open) || byName(a, b));
  if (state.sort === 'metro') r.sort((a, b) => mineFirst(a, b) || ((a.metro ? a.metro[2] : 99) - (b.metro ? b.metro[2] : 99)) || byName(a, b));
  return r;
}
const hl = s => { const q = state.q.trim(); if (!q) return s; const i = norm(s).indexOf(norm(q)); return i < 0 ? s : s.slice(0, i) + '<mark>' + s.slice(i, i + q.length) + '</mark>' + s.slice(i + q.length); };
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; };
const mapUrl = p => `https://yandex.by/maps/?text=${encodeURIComponent(p.city + ', ' + p.addr.split(',').slice(0, 2).join(','))}`;
const tel = p => 'tel:' + p.tel.replace(/[^+\d]/g, '');
const star = '<svg width="13" height="13" viewBox="0 0 24 24" style="fill:#F2A900;flex:none"><path d="M12 2l3 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.6 5.6 21.2l1.6-7.1L1.8 9.3 9 8.6z"/></svg>';
const lm = p => p.metro
  ? `<span class="metro" style="background:${METRO[p.metro[0]]}">М</span>${hl(p.metro[1])} · ${p.metro[2]} мин пешком`
  : `${state.city === 'Все' ? p.city + ' · ' : ''}${hl(p.near)}`;

function renderList() {
  const r = filtered();
  const place = state.city === 'Все' ? 'Вся Беларусь' : state.city;
  $('#ptitle').innerHTML = `${place} (${r.length})`;
  const list = $('#plist');
  $('#pmap').hidden = state.view !== 'map'; list.hidden = state.view === 'map';
  if (state.view === 'map') {
    const q = (state.city === 'Все' ? 'Беларусь' : state.city) + ' книжный магазин';
    const src = `https://yandex.by/map-widget/v1/?text=${encodeURIComponent(q)}&z=${state.city === 'Все' ? 7 : 12}`;
    if ($('#pmapFrame').getAttribute('src') !== src) $('#pmapFrame').setAttribute('src', src);
    $('#pmore').style.display = 'none'; return;
  }
  if (!r.length) {
    list.innerHTML = `<div class="pempty"><b>Ничего не нашлось</b><p>${state.q ? `По запросу «${state.q}» ` : ''}пунктов с такими условиями нет. Уберите фильтры или выберите другой город.</p>
      <button class="base-btn" id="preset">Сбросить фильтры</button></div>`;
    $('#pmore').style.display = 'none'; return;
  }
  list.innerHTML = r.slice(0, state.shown).map(p => {
    const st = status(p), mine = p.id === state.mine;
    return `<div class="pshop${state.active === p.id ? ' active' : ''}" data-id="${p.id}">
  <div class="pshop__media"><div class="pshop__ph" data-open="${p.id}" data-g="0"><img src="img/${p.img}.jpg" alt="Вход: ${p.name}" loading="lazy"></div>
    <div class="pshop__mini">${gallery(p).map((x, k) => `<button class="pshop__th" data-open="${p.id}" data-g="${k}" aria-label="${x.cap}">${x.html}</button>`).join('')}</div></div>
  <div class="pshop__info">
    ${mine ? '<div style="display:inline-block;background:#002F87;color:#fff;font-size:12px;line-height:16px;font-weight:600;padding:2px 8px;margin-bottom:6px">Ваш пункт</div>' : ''}
    <div class="pshop__n">${hl(p.name)}<em>${p.type}</em></div>
    <div class="pshop__a">${hl(p.addr)}</div>
    <div class="pshop__l">${lm(p)}</div>
    <div class="pshop__l" style="margin-top:6px;color:#00091a">${star}<b style="font-weight:600">${p.rating}</b><span class="muted">· ${p.votes} ${plural(p.votes, 'оценка', 'оценки', 'оценок')} · выдано ${p.issued} заказов</span></div>
  </div>
  <div class="pshop__side">
    <div class="st ${st.cls}">${st.txt}</div>
    <div class="pshop__h">${hoursShort(p)}</div>
    <div class="pshop__act"><button class="base-btn base-btn--revert" data-open="${p.id}" data-g="1">Как пройти</button>
      <a class="lnk" href="${mapUrl(p)}" target="_blank" rel="noopener" data-stop>На карте ↗</a></div>
  </div>
</div>`;
  }).join('');
  const left = r.length - state.shown;
  $('#pmore').style.display = left > 0 ? 'block' : 'none';
  $('#pmore').textContent = `Показать ещё ${Math.min(left, PAGE)} ${plural(Math.min(left, PAGE), 'пункт', 'пункта', 'пунктов')}`;
}
const render = () => { renderBadges(); renderList(); };

/* ---------- события ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const ob = t.closest('#otherBtn'); if (ob) { $('#otherDd').classList.toggle('open'); return; }
  const od = t.closest('#otherDd [data-c]'); if (od) { state.city = od.dataset.c; state.shown = PAGE; render(); return; }
  if ($('#otherDd') && !t.closest('#otherDd')) $('#otherDd').classList.remove('open');
  const b = t.closest('#cityBadges [data-c]'); if (b) { state.city = b.dataset.c; state.shown = PAGE; render(); return; }
  const sd = t.closest('#psortDd [data-s]');
  if (sd) { state.sort = sd.dataset.s; $$('#psortDd div').forEach(d => d.classList.toggle('on', d === sd)); $('#psortName').textContent = sd.textContent; $('#psortDd').classList.remove('open'); renderList(); e.stopPropagation(); return; }
  if (t.closest('#psort')) { $('#psortDd').classList.toggle('open'); return; }
  $('#psortDd').classList.remove('open');
  const mt = t.closest('.mapToggle__type'); if (mt) { setView(mt.dataset.type); return; }
  if (t.closest('#pmore')) { state.shown += PAGE; renderList(); return; }
  if (t.closest('#preset')) { state.f.clear(); state.q = ''; $('#q').value = ''; $('#psearch').classList.remove('has'); $$('#pfilters input').forEach(i => i.checked = false); renderList(); return; }
  if (t.closest('[data-stop]')) return;
  const op = t.closest('[data-open]'); if (op) { openDrawer(+op.dataset.open, +op.dataset.g || 0); return; }
  const ps = t.closest('.pshop'); if (ps) { openDrawer(+ps.dataset.id, 0); return; }
  const go = t.closest('[data-go]'); if (go) { setMethod(go.dataset.go); scrollTo({ top: $('#dmethods').getBoundingClientRect().top + scrollY - 24, behavior: 'smooth' }); return; }
  const dm = t.closest('.dmethod'); if (dm) { setMethod(dm.dataset.m); return; }
  const at = t.closest('.faq .accordeon__title'); if (at) { at.classList.toggle('active'); at.nextElementSibling.classList.toggle('active'); return; }
});
function setView(v) { state.view = v; $('#viewToggle').checked = v === 'list'; $$('.mapToggle__type').forEach(x => x.classList.toggle('active', x.dataset.type === v)); renderList(); }
$('#viewToggle').addEventListener('change', e => setView(e.target.checked ? 'list' : 'map'));
$('#q').addEventListener('input', e => { state.q = e.target.value; state.shown = PAGE; $('#psearch').classList.toggle('has', !!state.q); renderList(); });
$('#qclr').addEventListener('click', () => { state.q = ''; $('#q').value = ''; $('#psearch').classList.remove('has'); renderList(); $('#q').focus(); });
$$('#pfilters input').forEach(i => i.addEventListener('change', () => { const k = i.dataset.f; i.checked ? state.f.add(k) : state.f.delete(k); state.shown = PAGE; renderList(); }));

/* ---------- способы доставки ---------- */
const TITLES = { tomorrow: 'Сегодня на завтра', partners: 'Самовывоз из магазинов партнёров', europost: 'Доставка до отделения Европочты', courier: 'Доставка курьером' };
/* быстрые переходы под заголовком: находка с созвона — поиск по улице не замечали */
document.addEventListener('click', e => {
  const j = e.target.closest('[data-jump]'); if (!j) return;
  if (!$('.dmethod.active') || $('.dmethod.active').dataset.m !== 'partners') setMethod('partners');
  const id = j.dataset.jump === 'search' ? 'psearch' : j.dataset.jump;
  const el = document.getElementById(id); if (!el) return;
  const bar = $('.jumps'); const top = el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(bar).top) || 0) - bar.offsetHeight - 24;
  scrollTo({ top, behavior: 'smooth' });
  if (id === 'psearch') { setTimeout(() => { $('#q').focus({ preventScroll: true }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); }, 450); }
});
/* меню прилипает под шапкой сайта и подсвечивает текущий раздел */
(() => {
  const bar = $('.jumps'); if (!bar) return;
  const hdr = [...document.querySelectorAll('header, .header, .header-mobile')].find(h => ['fixed','sticky'].includes(getComputedStyle(h).position));
  const setTop = () => bar.style.setProperty('--jt', (hdr ? hdr.getBoundingClientRect().height : 0) + 'px');
  const map = [['search','points'],['how','how'],['compare','compare'],['faq','faq']];
  const spy = () => {
    const off = (hdr ? hdr.getBoundingClientRect().height : 0) + bar.offsetHeight + 40;
    let cur = null;
    let best = -Infinity;
    for (const [k, id] of map) { const el = document.getElementById(id); if (!el || !el.offsetParent) continue; const t = el.getBoundingClientRect().top; if (t <= off && t > best) { best = t; cur = k; } }
    bar.querySelectorAll('.jump').forEach(j => j.classList.toggle('on', j.dataset.jump === cur));
    bar.classList.toggle('stuck', bar.getBoundingClientRect().top <= parseFloat(getComputedStyle(bar).top) + 1 && scrollY > 0);
  };
  setTop(); spy(); addEventListener('resize', setTop); addEventListener('scroll', spy, { passive: true });
})();
function setMethod(m) {
  $$('.dmethod').forEach(x => x.classList.toggle('active', x.dataset.m === m));
  $$('.dpanel').forEach(x => x.classList.toggle('active', x.dataset.p === m));
  const last = $$('.breadcrumbs__item').pop(); if (last) last.querySelector('span').textContent = TITLES[m];
  history.replaceState(null, '', '#' + m);
}

/* ---------- схема прохода ---------- */
function scheme(p) {
  const street = p.addr.split(',')[0];
  return `<svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="11">
<rect width="520" height="300" fill="#F2F4F9"/><rect x="0" y="236" width="520" height="64" fill="#E0E6F1"/><text x="20" y="276" fill="#80848C" font-weight="600">${street}</text>
<rect x="60" y="40" width="400" height="180" fill="#fff" stroke="#CCD5E7" stroke-width="2"/><rect x="60" y="40" width="120" height="180" fill="#F7F9FD" stroke="#CCD5E7" stroke-width="2"/><text x="84" y="132" fill="#80848C">${p.mall ? 'Эскалатор' : 'Соседний вход'}</text>
<rect x="340" y="60" width="100" height="60" fill="#002F87"/><text x="352" y="86" fill="#fff" font-weight="700">Пункт выдачи</text><text x="352" y="104" fill="#B9C7E6">у кассы</text>
<rect x="200" y="70" width="110" height="18" fill="#E0E6F1"/><rect x="200" y="110" width="110" height="18" fill="#E0E6F1"/><rect x="200" y="150" width="110" height="18" fill="#E0E6F1"/><text x="200" y="60" fill="#80848C">стеллажи</text>
<rect x="226" y="214" width="48" height="8" fill="#004DE6"/><text x="234" y="254" fill="#002F87" font-weight="700">ВХОД</text>
<path d="M250 230 V190 H325 V95 H336" fill="none" stroke="#004DE6" stroke-width="3" stroke-dasharray="7 5"/><path d="M332 89 l8 6 -8 6" fill="#004DE6"/><circle cx="250" cy="232" r="6" fill="#004DE6"/></svg>`;
}
const gallery = p => [{ cap: 'Вход в магазин', html: `<img src="img/${p.img}.jpg" alt="">` }, { cap: 'Схема прохода', html: scheme(p) }, { cap: 'Пункт выдачи', html: `<img src="img/p1in.jpg" alt="">` }];

/* ---------- боковая панель ---------- */
document.body.insertAdjacentHTML('beforeend', `
<div class="pov" id="pov"></div>
<aside class="pdr" id="pdr" aria-hidden="true">
  <div class="pdr__h"><div><div style="display:flex;gap:12px;align-items:center"><span class="muted" style="font-size:14px" id="dType"></span><span class="st" id="dSt"></span></div>
    <h2 id="dName"></h2><div style="font-size:16px;line-height:22px" id="dAddr"></div><div class="pshop__l" id="dLm"></div></div>
    <span class="pdr__x" id="dClose"><svg width="16" height="16"><use xlink:href="${SPR}#close"></use></svg></span></div>
  <div class="pdr__b">
    <div class="gal" id="gal"><div id="galImg"></div><span class="gal__cap" id="gCap"></span>
      <span class="gal__nav" style="left:12px" data-d="-1"><svg width="8" height="12" viewBox="0 0 8 12"><path d="M7 1L2 6l5 5" stroke="#00091a" fill="none" stroke-width="1.6"/></svg></span>
      <span class="gal__nav" style="right:12px" data-d="1"><svg width="8" height="12" viewBox="0 0 8 12"><path d="M1 1l5 5-5 5" stroke="#00091a" fill="none" stroke-width="1.6"/></svg></span></div>
    <div class="thumbs" id="thumbs"></div>
    <div class="how"><b>Как найти.</b> <span id="dHow"></span></div>
    <div class="pdr__cols">
      <div><div class="pdr__k">Режим работы</div><div class="wk" id="dWk"></div></div>
      <div><div class="pdr__k">Телефон магазина</div><a class="lnk" style="font-size:16px" id="dTel"></a>
        <div class="muted" style="font-size:13px;line-height:18px;margin-top:4px">Позвоните, если не успеваете забрать заказ</div>
        <div class="pdr__k" style="margin-top:20px">Обычно заказ едет сюда</div><div style="font-size:16px;font-weight:600" id="dAvg"></div>
        <div class="pdr__k" style="margin-top:20px">Что взять с собой</div><div style="font-size:14px">Номер заказа из SMS</div></div>
    </div>
    <div style="margin-top:28px"><div style="display:flex;justify-content:space-between;align-items:baseline"><div class="pdr__k" style="margin:0">Отзывы о пункте</div><div style="display:flex;gap:6px;align-items:center;font-size:14px" id="dRate"></div></div><div id="dRev"></div></div>
  </div>
  <div class="pdr__f"><button class="base-btn" id="dPick"></button><a class="base-btn base-btn--revert" id="dMap" target="_blank" rel="noopener">Открыть на карте</a><button class="base-btn base-btn--revert" id="dCopy" style="flex:0 0 auto">Копировать адрес</button></div>
</aside>
<div class="lb" id="lb"><div class="lb__im" id="lbImg"></div><span class="lb__x" id="lbX"><svg width="16" height="16" style="fill:#fff;stroke:#fff"><use xlink:href="${SPR}#close"></use></svg></span>
  <span class="gal__nav" style="left:32px;top:50%" data-d="-1"><svg width="8" height="12" viewBox="0 0 8 12"><path d="M7 1L2 6l5 5" stroke="#00091a" fill="none" stroke-width="1.6"/></svg></span>
  <span class="gal__nav" style="right:32px;top:50%" data-d="1"><svg width="8" height="12" viewBox="0 0 8 12"><path d="M1 1l5 5-5 5" stroke="#00091a" fill="none" stroke-width="1.6"/></svg></span><div class="lb__cap" id="lbCap"></div></div>
<div class="toast" id="toast"></div>`);

function renderGal() {
  const p = P[state.active], g = gallery(p), i = state.gi;
  $('#galImg').innerHTML = g[i].html; $('#gCap').textContent = `${g[i].cap} · ${i + 1} из ${g.length}`;
  $('#thumbs').innerHTML = g.map((x, k) => `<div class="th${k === i ? ' on' : ''}" data-gi="${k}">${x.html}<span>${x.cap.replace(' в магазин', '')}</span></div>`).join('');
  if ($('#lb').classList.contains('on')) { $('#lbImg').innerHTML = g[i].html; $('#lbCap').textContent = `${p.name} · ${g[i].cap} · ${i + 1} из ${g.length}`; }
}
function renderPick() { const mine = state.active === state.mine; $('#dPick').textContent = mine ? '✓ Ваш пункт' : 'Выбрать для заказа'; $('#dPick').classList.toggle('base-btn--revert', mine); }
function openDrawer(id, gi) {
  const p = P[id], st = status(p), today = new Date().getDay();
  state.active = id; state.gi = gi;
  $('#dType').textContent = p.type; $('#dSt').className = 'st ' + st.cls; $('#dSt').textContent = st.txt;
  $('#dName').textContent = p.name; $('#dAddr').textContent = `${p.city}, ${p.addr}`;
  $('#dLm').innerHTML = p.metro ? `<span class="metro" style="background:${METRO[p.metro[0]]}">М</span>${p.metro[1]} · ${p.metro[2]} ${plural(p.metro[2],'минута','минуты','минут')} пешком` : p.near;
  $('#dHow').textContent = p.how;
  $('#dWk').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => { const s = slot(p, d); return `<div class="${d === today ? 'today' : ''}${s ? '' : ' off'}"><span>${DAYS[d]}${d === today ? ', сегодня' : ''}</span><span>${rng(s)}</span></div>`; }).join('')
    + (p.hours.br ? `<div class="off"><span>Перерыв пн–пт</span><span>${rng(p.hours.br)}</span></div>` : '');
  $('#dTel').textContent = p.tel; $('#dTel').href = tel(p);
  $('#dAvg').textContent = `${p.avgDays} ${plural(p.avgDays, 'рабочий день', 'рабочих дня', 'рабочих дней')}`;
  $('#dRate').innerHTML = `${star}<b>${p.rating}</b><span class="muted">· ${p.votes} ${plural(p.votes, 'оценка', 'оценки', 'оценок')}</span>`;
  $('#dRev').innerHTML = p.reviews.map(([n, t]) => `<div style="border:1px solid #CCD5E7;padding:12px 14px;margin-top:8px;font-size:14px;line-height:20px"><div style="display:flex;justify-content:space-between"><b style="font-weight:600">${n}</b><span style="color:#F2A900;letter-spacing:1px">★★★★★</span></div><div style="color:#333;margin-top:4px">${t}</div></div>`).join('');
  $('#dMap').href = mapUrl(p);
  renderGal(); renderPick();
  document.body.classList.add('pdr-open'); $('#pdr').setAttribute('aria-hidden', 'false');
  $$('.pshop').forEach(x => x.classList.toggle('active', +x.dataset.id === id));
}
const closeLb = () => $('#lb').classList.remove('on');
function closeDrawer() { document.body.classList.remove('pdr-open'); $('#pdr').setAttribute('aria-hidden', 'true'); closeLb(); }
const step = d => { state.gi = (state.gi + d + 3) % 3; renderGal(); };
$('#pov').addEventListener('click', closeDrawer); $('#dClose').addEventListener('click', closeDrawer);
$('#gal').addEventListener('click', e => { const n = e.target.closest('.gal__nav'); if (n) return step(+n.dataset.d); $('#lb').classList.add('on'); renderGal(); });
$('#thumbs').addEventListener('click', e => { const th = e.target.closest('.th'); if (th) { state.gi = +th.dataset.gi; renderGal(); } });
$('#lb').addEventListener('click', e => { const n = e.target.closest('.gal__nav'); if (n) return step(+n.dataset.d); if (e.target.closest('#lbX') || e.target.id === 'lb') closeLb(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { $('#lb').classList.contains('on') ? closeLb() : closeDrawer(); }
  if (document.body.classList.contains('pdr-open') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) step(e.key === 'ArrowRight' ? 1 : -1);
});
let tt; const toast = m => { $('#toast').textContent = m; $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 2400); };
$('#dCopy').addEventListener('click', async () => { const p = P[state.active]; try { await navigator.clipboard.writeText(`${p.city}, ${p.addr} — ${p.name}`); } catch (_) {} toast('Адрес скопирован'); });
$('#dPick').addEventListener('click', () => {
  if (state.mine === state.active) { state.mine = null; localStorage.removeItem('av-pickup'); toast('Пункт больше не выбран'); }
  else { state.mine = state.active; localStorage.setItem('av-pickup', JSON.stringify(state.mine)); toast(`«${P[state.active].name.replace(/[«»]/g, '')}» подставим в корзине при оформлении`); }
  renderPick(); renderList();
});

/* ---------- init ---------- */
const h = location.hash.slice(1); if (TITLES[h]) setMethod(h);
if (state.mine != null && P[state.mine]) state.city = P[state.mine].city;
document.querySelectorAll('.ext table.table').forEach(t => { const h = [...t.querySelectorAll('thead th')].map(x => x.textContent.trim()); t.querySelectorAll('tbody tr').forEach(r => [...r.children].forEach((c, i) => c.dataset.l = h[i] || '')); });
render();
setInterval(renderList, 60000);
{ const q = new URLSearchParams(location.search); if (q.has('open')) setTimeout(() => openDrawer(+q.get('open'), +(q.get('g') || 0)), 300); }
})();
