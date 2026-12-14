(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const METRO = { blue: '#2B60C6', red: '#D62E2E', green: '#2E9E4F' };
const DAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const PAGE = 6;

const state = { city: 'Минск', q: '', f: new Set(), sort: 'open', shown: PAGE, active: null, gi: 0 };

/* ---------- время работы ---------- */
const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const dayKey = d => d === 0 ? 'sun' : d === 6 ? 'sat' : 'wd';
const slot = (p, d) => p.hours[dayKey(d)];
function status(p, now = new Date()) {
  const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  const s = slot(p, d), br = p.hours.br;
  if (s) {
    const o = toMin(s[0]), c = toMin(s[1]);
    if (m >= o && m < c) {
      if (br && d !== 0 && d !== 6 && m >= toMin(br[0]) && m < toMin(br[1])) return { cls: 'cl', open: false, txt: `Перерыв до ${br[1]}` };
      if (c - m <= 45) return { cls: 'cl', open: true, txt: `Закроется в ${s[1]}` };
      return { cls: 'op', open: true, txt: `Открыто до ${s[1]}` };
    }
    if (m < o) return { cls: 'cl', open: false, txt: `Закрыто · откроется в ${s[0]}` };
  }
  for (let i = 1; i <= 7; i++) {
    const nd = (d + i) % 7, ns = slot(p, nd);
    if (ns) return { cls: 'cl', open: false, txt: `Закрыто · откроется ${i === 1 ? 'завтра' : DAYS[nd].toLowerCase()} в ${ns[0]}` };
  }
  return { cls: 'cl', open: false, txt: 'Закрыто' };
}
const rng = s => s ? `${s[0]}–${s[1]}` : 'выходной';
function hoursShort(p) {
  const h = p.hours, wd = rng(h.wd), sa = rng(h.sat), su = rng(h.sun);
  let out;
  if (wd === sa && sa === su) out = `Ежедневно ${wd}`;
  else if (sa === su) out = `Пн–Пт ${wd}<br>Сб–Вс ${sa}`;
  else out = `Пн–Пт ${wd}<br>Сб ${sa}, Вс ${su}`;
  if (h.br) out += `<br>Перерыв ${h.br[0]}–${h.br[1]}`;
  return out;
}
const worksWeekend = p => !!(p.hours.sat || p.hours.sun);

/* ---------- города ---------- */
const cities = {};
P.forEach(p => cities[p.city] = (cities[p.city] || 0) + 1);
const cityList = Object.keys(cities).sort((a, b) => cities[b] - cities[a] || a.localeCompare(b, 'ru'));
const TOP = cityList.slice(0, 6);
$$('.js-total').forEach(e => e.innerHTML = `${P.length}&nbsp;пунктов в&nbsp;${cityList.length}&nbsp;городах`);
$$('.js-total2').forEach(e => e.textContent = `${P.length} магазинов-партнёров в ${cityList.length} городах Беларуси`);

function renderCities() {
  const chips = [['Все', P.length], ...TOP.map(c => [c, cities[c]])];
  if (state.city !== 'Все' && !TOP.includes(state.city)) chips.push([state.city, cities[state.city]]);
  const rest = cityList.length - TOP.length;
  $('#cityChips').innerHTML = chips.map(([c, n]) => `<span class="chip${state.city === c ? ' on' : ''}" data-c="${c}">${c} <i>${n}</i></span>`).join('')
    + `<span class="chip" data-more="1" style="border-style:dashed">Ещё ${rest} городов</span>`;
  $('#cityName').textContent = state.city === 'Все' ? 'Все города' : state.city;
  $('#cityMenu').innerHTML = `<div data-c="Все" class="${state.city === 'Все' ? 'on' : ''}">Все города <i>${P.length}</i></div><div class="grp">Областные центры</div>`
    + cityList.slice(0, 6).map(c => `<div data-c="${c}" class="${state.city === c ? 'on' : ''}">${c} <i>${cities[c]}</i></div>`).join('')
    + `<div class="grp">Другие города</div>`
    + cityList.slice(6).sort((a, b) => a.localeCompare(b, 'ru')).map(c => `<div data-c="${c}" class="${state.city === c ? 'on' : ''}">${c} <i>${cities[c]}</i></div>`).join('');
}

/* ---------- фильтрация ---------- */
const norm = s => s.toLowerCase().replace(/ё/g, 'е');
function filtered() {
  const q = norm(state.q.trim());
  let r = P.filter(p => {
    if (state.city !== 'Все' && p.city !== state.city) return false;
    if (q && !norm([p.name, p.addr, p.type, p.city, p.metro ? p.metro[1] : p.near].join(' ')).includes(q)) return false;
    if (state.f.has('open') && !status(p).open) return false;
    if (state.f.has('weekend') && !worksWeekend(p)) return false;
    if (state.f.has('metro') && !(p.metro && p.metro[2] <= 7)) return false;
    if (state.f.has('mall') && !p.mall) return false;
    return true;
  });
  const byName = (a, b) => a.name.replace(/[«»"]/g, '').localeCompare(b.name.replace(/[«»"]/g, ''), 'ru');
  if (state.sort === 'name') r.sort(byName);
  if (state.sort === 'open') r.sort((a, b) => (status(b).open - status(a).open) || byName(a, b));
  if (state.sort === 'metro') r.sort((a, b) => ((a.metro ? a.metro[2] : 99) - (b.metro ? b.metro[2] : 99)) || byName(a, b));
  return r;
}
const hl = s => { const q = state.q.trim(); if (!q) return s; const i = norm(s).indexOf(norm(q)); return i < 0 ? s : s.slice(0, i) + '<mark>' + s.slice(i, i + q.length) + '</mark>' + s.slice(i + q.length); };
const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? b : c; };

const I = {
  tel: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
  map: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  cam: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M9 6l1.5-2h3L15 6"/></svg>',
  route: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h8"/></svg>',
  pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
};
const mapUrl = p => `https://yandex.by/maps/?text=${encodeURIComponent(p.city + ', ' + p.addr.split(',').slice(0, 2).join(','))}`;
const lm = p => p.metro
  ? `<span class="metro" style="background:${METRO[p.metro[0]]}">М</span>${hl(p.metro[1])} · ${p.metro[2]} мин пешком`
  : `${I.pin}${state.city === 'Все' ? p.city + ', ' : ''}${hl(p.near)}`;

function renderList() {
  const r = filtered();
  const parts = [];
  parts.push(state.city === 'Все' ? 'вся Беларусь' : state.city);
  if (state.f.has('open')) parts.push('открыто сейчас');
  if (state.f.has('weekend')) parts.push('в выходные');
  if (state.f.has('metro')) parts.push('у метро');
  if (state.f.has('mall')) parts.push('в ТЦ');
  $('#foundTxt').innerHTML = `Найдено <b>${r.length} ${plural(r.length, 'пункт', 'пункта', 'пунктов')}</b> · ${parts.join(' · ')}`;
  const list = $('#list');
  if (!r.length) {
    list.innerHTML = `<div class="empty"><b>Ничего не нашлось</b><p>${state.q ? `По запросу «${state.q}» ` : ''}пунктов с такими условиями нет. Попробуйте убрать фильтры или выбрать другой город.</p>
      <div class="row"><a class="btn btn-s sm" id="reset">Сбросить фильтры</a><a class="btn btn-o sm" data-go="europost">Доставка Европочтой</a></div></div>`;
    $('#moreWrap').style.display = 'none';
    return;
  }
  list.innerHTML = r.slice(0, state.shown).map(p => {
    const st = status(p);
    return `<div class="pt${state.active === p.id ? ' active' : ''}" data-id="${p.id}">
  <div class="ph"><img src="img/${p.img}.jpg" alt="Вход в магазин ${p.name}" loading="lazy"><span class="more">${I.cam}3 фото</span></div>
  <div>
    <div class="nm"><h3>${hl(p.name)}</h3><span class="tag">${p.type}</span></div>
    <div class="ad">${hl(p.addr)}</div>
    <div class="lm">${lm(p)}</div>
    <a class="tel" href="tel:${p.tel.replace(/[^+\d]/g, '')}" data-stop>${I.tel}${p.tel}</a>
  </div>
  <div><div class="st ${st.cls}">${st.txt}</div><div class="hrs">${hoursShort(p)}</div></div>
  <div class="acts"><a class="btn btn-s sm" data-open="${p.id}" data-g="1">${I.route}Как пройти</a><a class="lnk" href="${mapUrl(p)}" target="_blank" rel="noopener" data-stop>${I.map}На карте</a></div>
</div>`;
  }).join('');
  const left = r.length - state.shown;
  $('#moreWrap').style.display = left > 0 ? 'flex' : 'none';
  $('#more').textContent = `Показать ещё ${Math.min(left, PAGE)} из ${left}`;
}
function render() { renderCities(); renderList(); $('#allMap').href = `https://yandex.by/maps/?text=${encodeURIComponent((state.city === 'Все' ? '' : state.city + ' ') + 'книжный магазин')}`; }

/* ---------- события списка ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const chip = t.closest('#cityChips .chip');
  if (chip) {
    if (chip.dataset.more) { $('#citySel').classList.add('open'); e.stopPropagation(); return; }
    state.city = chip.dataset.c; state.shown = PAGE; render(); return;
  }
  const mi = t.closest('#cityMenu [data-c]');
  if (mi) { state.city = mi.dataset.c; state.shown = PAGE; $('#citySel').classList.remove('open'); render(); return; }
  if (t.closest('#citySel')) { $('#citySel').classList.toggle('open'); return; }
  if (!t.closest('#cityMenu')) $('#citySel').classList.remove('open');

  const sm = t.closest('#sortMenu [data-s]');
  if (sm) { state.sort = sm.dataset.s; $$('#sortMenu div').forEach(d => d.classList.toggle('on', d === sm)); $('#sortName').textContent = sm.textContent; $('#sortw').classList.remove('open'); renderList(); e.stopPropagation(); return; }
  if (t.closest('#sortw')) { $('#sortw').classList.toggle('open'); return; }
  $('#sortw').classList.remove('open');

  const f = t.closest('#filters .chip');
  if (f) { const k = f.dataset.f; state.f.has(k) ? state.f.delete(k) : state.f.add(k); f.classList.toggle('on'); state.shown = PAGE; renderList(); return; }
  if (t.closest('#more')) { state.shown += PAGE; renderList(); return; }
  if (t.closest('#reset')) { state.f.clear(); state.q = ''; $('#q').value = ''; $('#inpWrap').classList.remove('has'); $$('#filters .chip').forEach(c => c.classList.remove('on')); renderList(); return; }

  if (t.closest('[data-stop]')) return;
  const op = t.closest('[data-open]');
  if (op) { openDrawer(+op.dataset.open, +op.dataset.g || 0); return; }
  const pt = t.closest('.pt');
  if (pt) { openDrawer(+pt.dataset.id, 0); return; }

  const go = t.closest('[data-go]');
  if (go) { setMethod(go.dataset.go); window.scrollTo({ top: $('#tabs').getBoundingClientRect().top + scrollY - 24, behavior: 'smooth' }); return; }
  const sc = t.closest('[data-scroll]');
  if (sc) { window.scrollTo({ top: $('#' + sc.dataset.scroll).getBoundingClientRect().top + scrollY - 24, behavior: 'smooth' }); return; }

  const tab = t.closest('.tab');
  if (tab) { setMethod(tab.dataset.m); return; }
  const qh = t.closest('.q .qh');
  if (qh) { qh.parentElement.classList.toggle('on'); return; }
});

$('#q').addEventListener('input', e => { state.q = e.target.value; state.shown = PAGE; $('#inpWrap').classList.toggle('has', !!state.q); renderList(); });
$('#clr').addEventListener('click', e => { e.preventDefault(); state.q = ''; $('#q').value = ''; $('#inpWrap').classList.remove('has'); renderList(); $('#q').focus(); });

/* ---------- способы доставки ---------- */
const TITLES = { tomorrow: 'Сегодня на завтра', partners: 'Самовывоз из магазинов партнёров', europost: 'Доставка до отделения Европочты', courier: 'Доставка курьером' };
function setMethod(m) {
  $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.m === m));
  $$('.panel').forEach(p => p.classList.toggle('on', p.dataset.p === m));
  $('#crumb').textContent = TITLES[m];
  history.replaceState(null, '', '#' + m);
}

/* ---------- схема прохода ---------- */
function scheme(p) {
  const street = p.addr.split(',')[0];
  return `<svg class="sch" viewBox="0 0 520 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="11">
<rect width="520" height="300" fill="#F2F4F9"/>
<rect x="0" y="236" width="520" height="64" fill="#E0E6F1"/><text x="20" y="276" fill="#80848C" font-weight="600">${street}</text>
<rect x="60" y="40" width="400" height="180" fill="#fff" stroke="#CCD5E7" stroke-width="2"/>
<rect x="60" y="40" width="120" height="180" fill="#F7F9FD" stroke="#CCD5E7" stroke-width="2"/><text x="84" y="132" fill="#80848C">${p.mall ? 'Эскалатор' : 'Соседний вход'}</text>
<rect x="340" y="60" width="100" height="60" rx="4" fill="#002F87"/><text x="352" y="86" fill="#fff" font-weight="700">Пункт выдачи</text><text x="352" y="104" fill="#B9C7E6">у кассы</text>
<rect x="200" y="70" width="110" height="18" fill="#E0E6F1"/><rect x="200" y="110" width="110" height="18" fill="#E0E6F1"/><rect x="200" y="150" width="110" height="18" fill="#E0E6F1"/><text x="200" y="60" fill="#80848C">стеллажи</text>
<rect x="226" y="214" width="48" height="8" fill="#004DE5"/><text x="234" y="254" fill="#002F87" font-weight="700">ВХОД</text>
<path d="M250 230 V190 H325 V95 H336" fill="none" stroke="#004DE5" stroke-width="3" stroke-dasharray="7 5"/><path d="M332 89 l8 6 -8 6" fill="#004DE5"/>
<circle cx="250" cy="232" r="6" fill="#004DE5"/></svg>`;
}
const gallery = p => [
  { cap: 'Вход в магазин', html: `<img src="img/${p.img}.jpg" alt="">` },
  { cap: 'Схема прохода', html: scheme(p) },
  { cap: 'Пункт выдачи', html: `<img src="img/p1in.jpg" alt="">` },
];

/* ---------- drawer ---------- */
function renderGal() {
  const p = P[state.active], g = gallery(p), i = state.gi;
  $('#galImg').innerHTML = g[i].html;
  $('#cap').textContent = `${g[i].cap} · ${i + 1} из ${g.length}`;
  $('#thumbs').innerHTML = g.map((x, k) => `<div class="th${k === i ? ' on' : ''}" data-gi="${k}">${x.html}<span>${x.cap.replace(' в магазин', '')}</span></div>`).join('');
  if ($('#lb').classList.contains('on')) { $('#lbImg').innerHTML = g[i].html; $('#lbCap').textContent = `${p.name} · ${g[i].cap} · ${i + 1} из ${g.length}`; }
}
function openDrawer(id, gi) {
  const p = P[id], st = status(p), today = new Date().getDay();
  state.active = id; state.gi = gi;
  $('#dTag').textContent = p.type;
  $('#dSt').className = 'st ' + st.cls; $('#dSt').textContent = st.txt;
  $('#dName').textContent = p.name;
  $('#dAddr').textContent = `${p.city}, ${p.addr}`;
  $('#dLm').innerHTML = p.metro ? `<span class="metro" style="background:${METRO[p.metro[0]]}">М</span>${p.metro[1]} · ${p.metro[2]} минут пешком` : `${I.pin}${p.near}`;
  $('#dHow').textContent = p.how;
  const order = [1, 2, 3, 4, 5, 6, 0];
  $('#dWk').innerHTML = order.map(d => {
    const s = slot(p, d);
    return `<div class="${d === today ? 'today' : ''}${s ? '' : ' closed'}"><span>${DAYS[d]}${d === today ? ', сегодня' : ''}</span><span>${s ? rng(s) : 'выходной'}</span></div>`;
  }).join('') + (p.hours.br ? `<div class="closed"><span>Перерыв (пн–пт)</span><span>${rng(p.hours.br)}</span></div>` : '');
  $('#dTel').textContent = p.tel; $('#dTel').href = 'tel:' + p.tel.replace(/[^+\d]/g, '');
  $('#dMap').href = mapUrl(p);
  renderGal();
  document.body.classList.add('open'); $('#dr').setAttribute('aria-hidden', 'false');
  $$('.pt').forEach(e => e.classList.toggle('active', +e.dataset.id === id));
}
function closeDrawer() { document.body.classList.remove('open'); $('#dr').setAttribute('aria-hidden', 'true'); closeLb(); }
const step = d => { state.gi = (state.gi + d + 3) % 3; renderGal(); };
function openLb() { $('#lb').classList.add('on'); renderGal(); }
function closeLb() { $('#lb').classList.remove('on'); }

$('#ov').addEventListener('click', closeDrawer);
$('#dClose').addEventListener('click', closeDrawer);
$('#gal').addEventListener('click', e => { const n = e.target.closest('.nav'); if (n) return step(+n.dataset.d); openLb(); });
$('#thumbs').addEventListener('click', e => { const th = e.target.closest('.th'); if (th) { state.gi = +th.dataset.gi; renderGal(); } });
$('#lb').addEventListener('click', e => { const n = e.target.closest('.nav'); if (n) return step(+n.dataset.d); if (e.target.closest('#lbClose') || e.target === $('#lb')) closeLb(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('#lb').classList.contains('on')) closeLb(); else closeDrawer(); }
  if (document.body.classList.contains('open') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) step(e.key === 'ArrowRight' ? 1 : -1);
});
let tt;
function toast(msg) { $('#toastTxt').textContent = msg; $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 2000); }
$('#dCopy').addEventListener('click', async () => {
  const p = P[state.active], txt = `${p.city}, ${p.addr} — ${p.name}`;
  try { await navigator.clipboard.writeText(txt); } catch (_) {}
  toast('Адрес скопирован');
});

/* ---------- init ---------- */
const h = location.hash.slice(1);
if (TITLES[h]) setMethod(h);
render();
setInterval(renderList, 60000); // статусы «открыто/закрыто» обновляются раз в минуту
})();
