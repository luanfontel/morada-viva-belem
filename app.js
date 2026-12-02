(() => {
'use strict';
const CFG = window.MV_CONFIG || {};
const BAIRROS = window.MV_BAIRROS;
const CENTER = [-1.4500, -48.4830];
const TIPOS = ['Casa', 'Apartamento', 'Kitnet', 'Sobrado', 'Comercial', 'Terreno'];
const $ = s => document.querySelector(s);

/* ---------- dados ---------- */
function rng(seed){let s=(seed*9973)%2147483647||7;return()=>(s=s*16807%2147483647)/2147483647}
const IM = window.MV_IMOVEIS.map((x, id) => {
  const r = rng(id + 5), [la, lo] = BAIRROS[x.b];
  return {...x, id, lat: la + (r() - .5) * .007, lng: lo + (r() - .5) * .007, cod: 'MV-' + String(1001 + id)};
});

const brl = n => n.toLocaleString('pt-BR', {style:'currency', currency:'BRL', maximumFractionDigits:0});
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const total = x => x.p + x.c + x.i;
const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);
function short(x){
  if (x.op === 'aluguel') return x.p < 1000 ? 'R$ ' + x.p : 'R$ ' + (x.p/1000).toFixed(1).replace('.', ',').replace(',0', '') + ' mil';
  return x.p >= 1e6 ? 'R$ ' + (x.p/1e6).toFixed(2).replace('.', ',').replace(/0$/, '') + ' mi' : 'R$ ' + Math.round(x.p/1000) + ' mil';
}

/* ---------- ilustrações (no lugar de fotos) ---------- */
let uid = 0;
function art(x){
  const r = rng(x.id * 7 + 3), pick = a => a[Math.floor(r() * a.length)], g = 'g' + (uid++);
  if (x.tipo === 'Terreno') {
    return `<svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="240" fill="#bfe0f2"/><rect y="120" width="320" height="120" fill="#7cb35b"/><path d="M0 120h320v10H0z" fill="#5d9a45"/><rect x="0" y="104" width="320" height="16" fill="#d8d2c8"/>${[30,90,250].map(t=>`<rect x="${t}" y="60" width="8" height="60" fill="#6b4a32"/><circle cx="${t+4}" cy="58" r="26" fill="#3f8f4b"/>`).join('')}<rect x="140" y="140" width="70" height="44" fill="#fff" stroke="#1d2433" stroke-width="3"/><text x="175" y="160" text-anchor="middle" font-size="12" font-weight="700" font-family="Poppins">VENDE-SE</text><text x="175" y="176" text-anchor="middle" font-size="10" font-family="Poppins">10x30</text><rect x="172" y="184" width="6" height="30" fill="#6b4a32"/></svg>`;
  }
  if (x.tipo === 'Casa' || x.tipo === 'Sobrado') {
    const wall = pick(['#f2d7a6','#e8846a','#9cc5a1','#f4efe6','#a9c8e8','#f0b860']), two = x.tipo === 'Sobrado';
    const h = two ? 120 : 70, w = two ? 150 : 180, x0 = 160 - w/2, base = 196;
    let o = `<svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccbf0"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient></defs><rect width="320" height="240" fill="url(#${g})"/>`;
    o += `<rect x="250" y="70" width="8" height="${base-70}" fill="#6b4a32"/>${[0,1,2,3,4].map(k=>`<path d="M254 72 q${-30+k*15} ${-20+Math.abs(k-2)*6} ${-50+k*25} ${10-Math.abs(k-2)*4}" stroke="#3f8f4b" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}`;
    o += `<rect x="${x0}" y="${base-h}" width="${w}" height="${h}" fill="${wall}"/><rect x="${x0+w*.74}" y="${base-h}" width="${w*.26}" height="${h}" fill="#000" opacity=".1"/>`;
    o += `<path d="M${x0-12} ${base-h}L160 ${base-h-48}L${x0+w+12} ${base-h}z" fill="#b8422e"/><path d="M160 ${base-h-48}L${x0+w+12} ${base-h}h-50z" fill="#000" opacity=".15"/>`;
    o += `<rect x="${152}" y="${base-44}" width="26" height="44" fill="#6b3a26"/>`;
    const win = (wx, wy) => `<rect x="${wx}" y="${wy}" width="30" height="24" fill="#2d4a5c"/><rect x="${wx}" y="${wy}" width="30" height="8" fill="#fff" opacity=".2"/><rect x="${wx-3}" y="${wy+24}" width="36" height="4" fill="#fff" opacity=".7"/>`;
    o += win(x0+18, base-50) + win(x0+w-48, base-50);
    if (two) o += win(x0+18, base-104) + win(x0+w/2-15, base-104) + win(x0+w-48, base-104);
    o += `<rect y="${base}" width="320" height="${240-base}" fill="#9a918a"/><rect y="${base}" width="320" height="5" fill="#c4bbb3"/></svg>`;
    return o;
  }
  const wall = pick(['#e8e1d6','#dfe7ee','#efe3d3','#d9e4dc','#f1ebe4']), floor = pick(['#b88a5e','#c9a57c','#a7835f','#cbbca8']);
  const acc = pick(['#2fb3a8','#4c6ef5','#5f6b85','#c8644b','#e0b14a','#3f8f6b']);
  const wx = x.id % 2 ? 36 : 196, fx = wx === 36 ? 180 : 40;
  let o = `<svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0ef"/><stop offset="1" stop-color="#e3f2fb"/></linearGradient></defs>`;
  o += `<rect width="320" height="240" fill="${wall}"/><path d="M0 168h320v72H0z" fill="${floor}"/>`;
  for (let k = 0; k < 8; k++) o += `<path d="M${k*44} 168 ${k*60-60} 240" stroke="#000" opacity=".08"/>`;
  o += `<rect x="${wx}" y="34" width="92" height="96" fill="url(#${g})"/><rect x="${wx-4}" y="30" width="100" height="104" fill="none" stroke="#fff" stroke-width="7"/><path d="M${wx+46} 34v96M${wx} 82h92" stroke="#fff" stroke-width="4"/><path d="M${wx-10} 168h112l40 72H${wx-50}z" fill="#fff" opacity=".18"/>`;
  if (x.tipo === 'Comercial') {
    o += `<rect x="${fx}" y="128" width="120" height="8" fill="#5a4636"/><rect x="${fx+6}" y="136" width="6" height="40" fill="#5a4636"/><rect x="${fx+108}" y="136" width="6" height="40" fill="#5a4636"/><rect x="${fx+40}" y="100" width="44" height="28" rx="2" fill="#1d2433"/><rect x="${fx+43}" y="103" width="38" height="20" fill="#7b93ff"/><rect x="${fx+70}" y="140" width="34" height="26" rx="6" fill="${acc}"/>`;
  } else if (x.tipo === 'Kitnet') {
    o += `<rect x="${fx}" y="120" width="120" height="44" rx="6" fill="#f4f1ec"/><rect x="${fx}" y="112" width="20" height="52" rx="5" fill="${acc}"/><rect x="${fx+20}" y="124" width="100" height="14" rx="4" fill="${acc}" opacity=".7"/><rect x="${fx+28}" y="116" width="26" height="14" rx="5" fill="#fff"/>`;
  } else {
    o += `<ellipse cx="${fx+66}" cy="196" rx="96" ry="18" fill="#fff" opacity=".55"/><rect x="${fx-6}" y="112" width="140" height="40" rx="10" fill="${acc}"/><rect x="${fx-6}" y="140" width="140" height="30" rx="6" fill="${acc}"/><rect x="${fx-6}" y="140" width="140" height="30" rx="6" fill="#000" opacity=".12"/><rect x="${fx-14}" y="130" width="18" height="42" rx="8" fill="${acc}"/><rect x="${fx+124}" y="130" width="18" height="42" rx="8" fill="${acc}"/><rect x="${fx+14}" y="120" width="30" height="24" rx="6" fill="#fff" opacity=".8"/><rect x="${fx+86}" y="120" width="30" height="24" rx="6" fill="#f7c948"/>`;
  }
  const px = fx === 40 ? 172 : fx - 30;
  o += `<path d="M${px} 172h22l-3-26h-16z" fill="#c7b9a6"/>`;
  for (let k = 0; k < 6; k++) { const a = -1.2 + k * .48, cx = px + 11 + Math.cos(a - 1.57) * 18, cy = 140 + Math.sin(a - 1.57) * 20; o += `<ellipse cx="${cx}" cy="${cy}" rx="6" ry="16" transform="rotate(${a*57} ${cx} ${cy})" fill="${k%2?'#3f8f5b':'#5aa86a'}"/>`; }
  return o + '</svg>';
}

/* ---------- favoritos ---------- */
let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem('mv-favs') || '[]')); } catch (e) {}
function toggleFav(id){ favs.has(id) ? favs.delete(id) : favs.add(id); try { localStorage.setItem('mv-favs', JSON.stringify([...favs])); } catch (e) {} renderAll(); if (openId === id) renderDetail(id); }
const heart = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;

/* ---------- card ---------- */
function card(x, sel){
  const al = x.op === 'aluguel';
  const specs = [x.a + ' m²', x.q ? plural(x.q, 'quarto', 'quartos') : '', x.v ? plural(x.v, 'vaga', 'vagas') : ''].filter(Boolean).join(' · ');
  return `<div class="card${sel ? ' on' : ''}" data-id="${x.id}" role="button" tabindex="0"><div class="thumb">${art(x)}<span class="op">${al ? 'Aluguel' : 'Venda'}</span></div><div class="info">
    <h3>${esc(x.t)}</h3><div class="meta"><b>${esc(x.tipo)}</b> · ${esc(x.b)}</div><div class="meta">${specs}</div>
    <div class="price">${brl(x.p)}${al ? ' <small>/mês</small>' : ''}</div>${al && total(x) !== x.p ? `<div class="meta">Total ${brl(total(x))}/mês</div>` : ''}
  </div><button class="fav" type="button" data-fav="${x.id}" aria-pressed="${favs.has(x.id)}" aria-label="Favoritar">${heart(favs.has(x.id))}</button></div>`;
}

/* ---------- estado e filtros ---------- */
const S = {op:'aluguel', tipo:'', q:'', quartos:0, max:0, vaga:0, pet:0, mob:0, ord:'rel', sel:null};
const MAXR = {aluguel:{min:500, max:6000, step:100}, venda:{min:100000, max:1200000, step:10000}};
function filtered(){
  const q = norm(S.q.trim());
  let r = IM.filter(x => x.op === S.op && (!S.tipo || x.tipo === S.tipo) && (!q || norm(x.b + ' ' + x.t + ' ' + x.tipo).includes(q))
    && x.q >= S.quartos && (!S.max || x.p <= S.max) && (!S.vaga || x.v) && (!S.pet || x.pet) && (!S.mob || x.mob));
  if (S.ord === 'asc') r.sort((a, b) => a.p - b.p);
  if (S.ord === 'desc') r.sort((a, b) => b.p - a.p);
  if (S.ord === 'm2') r.sort((a, b) => b.a - a.a);
  return r;
}

/* ---------- MAPA: Google Maps (com chave) ou OpenStreetMap ---------- */
let MAP = null;
function pinEl(x){ const b = document.createElement('button'); b.className = 'pin ' + x.op; b.type = 'button'; b.textContent = short(x); b.dataset.pin = x.id; return b; }

function leafletMap(el, opts = {}){
  const m = L.map(el, {zoomControl:false, attributionControl:true, dragging:!opts.static, scrollWheelZoom:!opts.static, touchZoom:!opts.static, doubleClickZoom:!opts.static, tap:false}).setView(opts.center || CENTER, opts.zoom || 14);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);
  const marks = new Map(); let me = null;
  return {
    kind:'osm',
    set(items, onClick){
      marks.forEach(o => o.mk.remove()); marks.clear();
      items.forEach(x => {
        const el = pinEl(x); const w = document.createElement('div'); w.className = 'lpin'; w.appendChild(el);
        const mk = L.marker([x.lat, x.lng], {icon:L.divIcon({className:'mv-icon', html:w, iconSize:null}), keyboard:false}).addTo(m);
        el.addEventListener('click', e => { e.stopPropagation(); onClick && onClick(x.id); });
        marks.set(x.id, {mk, el});
      });
    },
    select(id){ marks.forEach((o, k) => { o.el.classList.toggle('on', k === id); o.mk.setZIndexOffset(k === id ? 1000 : 0); }); },
    fit(items, pad){ if (!items.length) return; if (items.length === 1) { m.setView([items[0].lat, items[0].lng], 16); return; } m.fitBounds(items.map(x => [x.lat, x.lng]), {paddingTopLeft:[30, pad.top], paddingBottomRight:[30, pad.bottom], maxZoom:16}); },
    pan(x, dy){ const p = m.project([x.lat, x.lng], m.getZoom()).add([0, dy]); m.panTo(m.unproject(p, m.getZoom()), {animate:true}); },
    me(lat, lng){ if (me) me.remove(); me = L.marker([lat, lng], {icon:L.divIcon({className:'mv-icon', html:'<div class="lpin" style="transform:translate(-50%,-50%)"><div class="me"></div></div>', iconSize:null})}).addTo(m); m.setView([lat, lng], 15); },
    resize(){ m.invalidateSize(); }
  };
}

/* OpenFreeMap (gratuito, sem chave) com MapLibre GL */
function freeMap(el){
  const m = new maplibregl.Map({container:el, style:'https://tiles.openfreemap.org/styles/liberty', center:[CENTER[1], CENTER[0]], zoom:13.5, attributionControl:{compact:true}, pitchWithRotate:false, dragRotate:false});
  m.touchZoomRotate.disableRotation();
  const marks = new Map(); let me = null;
  return {
    kind:'openfreemap',
    set(items, onClick){
      marks.forEach(o => o.mk.remove()); marks.clear();
      items.forEach(x => {
        const el = pinEl(x);
        const w = document.createElement('div'); w.appendChild(el);
        const mk = new maplibregl.Marker({element:w, anchor:'bottom'}).setLngLat([x.lng, x.lat]).addTo(m);
        el.addEventListener('click', e => { e.stopPropagation(); onClick && onClick(x.id); });
        marks.set(x.id, {mk, el, w});
      });
    },
    select(id){ marks.forEach((o, k) => { o.el.classList.toggle('on', k === id); o.w.style.zIndex = k === id ? 10 : 1; }); },
    fit(items, pad){ if (!items.length) return; if (items.length === 1) { m.jumpTo({center:[items[0].lng, items[0].lat], zoom:16}); return; } const b = new maplibregl.LngLatBounds(); items.forEach(x => b.extend([x.lng, x.lat])); m.fitBounds(b, {padding:{top:pad.top, bottom:pad.bottom, left:30, right:30}, maxZoom:16, duration:0}); },
    pan(x, dy){ m.easeTo({center:[x.lng, x.lat], offset:[0, -dy], duration:400}); },
    me(lat, lng){ const d = document.createElement('div'); d.className = 'me'; if (me) me.remove(); me = new maplibregl.Marker({element:d}).setLngLat([lng, lat]).addTo(m); m.easeTo({center:[lng, lat], zoom:15}); },
    resize(){ m.resize(); }
  };
}
const canWebGL = () => { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } };

function googleMap(el, opts = {}){
  const g = google.maps;
  const m = new g.Map(el, {center:{lat:(opts.center||CENTER)[0], lng:(opts.center||CENTER)[1]}, zoom:opts.zoom || 14, mapId:CFG.googleMapId || 'DEMO_MAP_ID', disableDefaultUI:true, clickableIcons:false, gestureHandling:opts.static ? 'none' : 'greedy'});
  const marks = new Map(); let me = null;
  return {
    kind:'google',
    set(items, onClick){
      marks.forEach(o => o.mk.map = null); marks.clear();
      items.forEach(x => {
        const el = pinEl(x);
        const mk = new g.marker.AdvancedMarkerElement({map:m, position:{lat:x.lat, lng:x.lng}, content:el});
        el.addEventListener('click', e => { e.stopPropagation(); onClick && onClick(x.id); });
        marks.set(x.id, {mk, el});
      });
    },
    select(id){ marks.forEach((o, k) => { o.el.classList.toggle('on', k === id); o.mk.zIndex = k === id ? 1000 : 0; }); },
    fit(items, pad){ if (!items.length) return; if (items.length === 1) { m.setCenter({lat:items[0].lat, lng:items[0].lng}); m.setZoom(16); return; } const b = new g.LatLngBounds(); items.forEach(x => b.extend({lat:x.lat, lng:x.lng})); m.fitBounds(b, {top:pad.top, bottom:pad.bottom, left:30, right:30}); },
    pan(x, dy){ m.panTo({lat:x.lat, lng:x.lng}); m.panBy(0, dy); },
    me(lat, lng){ const d = document.createElement('div'); d.className = 'me'; if (me) me.map = null; me = new g.marker.AdvancedMarkerElement({map:m, position:{lat, lng}, content:d}); m.setCenter({lat, lng}); m.setZoom(15); },
    resize(){}
  };
}

const makeMap = (el, opts) => (window.google && google.maps && google.maps.marker) ? googleMap(el, opts) : leafletMap(el, opts);

function loadGoogle(){
  return new Promise(res => {
    if (!CFG.googleMapsKey) return res(false);
    let done = false; const fin = ok => { if (!done) { done = true; res(ok); } };
    window.gm_authFailure = () => { toast('A chave do Google Maps foi recusada. Usando o OpenStreetMap.'); swapToOSM(); };
    window.__mvGmaps = () => fin(true);
    const s = document.createElement('script');
    s.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(CFG.googleMapsKey) + '&v=weekly&loading=async&libraries=marker&language=pt-BR&region=BR&callback=__mvGmaps';
    s.async = true; s.onerror = () => fin(false); document.head.appendChild(s);
    setTimeout(() => fin(false), 8000);
  });
}
function swapToOSM(){ if (window.google) delete window.google; const el = $('#map'); el.replaceWith(Object.assign(document.createElement('div'), {id:'map'})); $('#app').prepend($('#map')); MAP = leafletMap($('#map')); renderAll(true); }

/* ---------- render ---------- */
const carousel = $('#carousel');
function pads(){ return {top: $('.top').offsetHeight + 20, bottom: $('.peek').offsetHeight + 30}; }
function selectId(id, from){
  S.sel = id; MAP && MAP.select(id);
  document.querySelectorAll('.card').forEach(c => c.classList.toggle('on', +c.dataset.id === id));
  const x = IM[id];
  if (from !== 'carousel') { const c = carousel.querySelector(`[data-id="${id}"]`); if (c) { lock = true; c.scrollIntoView({behavior:'smooth', inline:'center', block:'nearest'}); setTimeout(() => lock = false, 600); } }
  if (MAP && x) MAP.pan(x, ($('.peek').offsetHeight - $('.top').offsetHeight) / 2);
}
function renderAll(refit){
  const r = filtered();
  const lbl = S.op === 'aluguel' ? 'para alugar' : 'à venda';
  $('#count').textContent = plural(r.length, 'imóvel', 'imóveis') + ' ' + lbl;
  $('#listTitle').textContent = (S.tipo ? S.tipo + (S.op === 'aluguel' ? ' para alugar' : ' à venda') : 'Imóveis ' + lbl) + ' em Belém';
  if (!r.some(x => x.id === S.sel)) S.sel = r.length ? r[0].id : null;
  carousel.innerHTML = r.length ? r.map(x => card(x, x.id === S.sel)).join('') : `<div class="empty">Nenhum imóvel com esses filtros. <button class="link" type="button" data-clear>Limpar filtros</button></div>`;
  $('#list').innerHTML = r.length ? r.map(x => card(x)).join('') : `<div class="empty">Nenhum imóvel com esses filtros. <button class="link" type="button" data-clear>Limpar filtros</button></div>`;
  const fv = IM.filter(x => favs.has(x.id));
  $('#favs').innerHTML = fv.length ? fv.map(x => card(x)).join('') : `<div class="empty">Toque no coração de um anúncio para guardá-lo aqui.</div>`;
  if (MAP) { MAP.set(r, id => selectId(id)); MAP.select(S.sel); if (refit) MAP.fit(r, pads()); }
  document.querySelectorAll('#tipos .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.t === S.tipo));
  document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-selected', b.dataset.op === S.op));
  const n = (S.quartos ? 1 : 0) + (S.max ? 1 : 0) + S.vaga + S.pet + S.mob;
  $('#fCount').hidden = !n; $('#fCount').textContent = n;
  document.documentElement.style.setProperty('--toph', $('.top').offsetHeight + 'px');
}

/* carrossel -> mapa */
let lock = false, st;
carousel.addEventListener('scroll', () => {
  if (lock) return; clearTimeout(st);
  st = setTimeout(() => {
    const mid = carousel.scrollLeft + carousel.clientWidth / 2; let best = null, bd = 1e9;
    carousel.querySelectorAll('.card').forEach(c => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = +c.dataset.id; } });
    if (best != null && best !== S.sel) selectId(best, 'carousel');
  }, 140);
}, {passive:true});

/* cliques gerais */
document.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]'); if (f) { e.stopPropagation(); toggleFav(+f.dataset.fav); return; }
  if (e.target.closest('[data-clear]')) { clearFilters(); return; }
  const c = e.target.closest('.card'); if (c) location.hash = 'imovel-' + c.dataset.id;
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('card')) location.hash = 'imovel-' + e.target.dataset.id; });

/* topo */
$('#bairros').innerHTML = Object.keys(BAIRROS).map(b => `<option value="${esc(b)}">`).join('');
$('#tipos').innerHTML = `<button class="chip" type="button" data-t="">Todos</button>` + TIPOS.map(t => `<button class="chip" type="button" data-t="${t}">${t}</button>`).join('');
$('#tipos').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; S.tipo = b.dataset.t; renderAll(true); });
document.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => { if (S.op === b.dataset.op) return; S.op = b.dataset.op; S.max = 0; renderAll(true); }));
let qt; $('#q').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { S.q = e.target.value; renderAll(true); }, 200); });
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
$('#btnLista').addEventListener('click', () => location.hash = 'lista');
$('#ord').addEventListener('change', e => { S.ord = e.target.value; renderAll(); });

/* filtros */
function openFiltros(open){ $('#filtros').hidden = !open; $('#filtrosBg').hidden = !open; if (open) syncFiltros(); }
function syncFiltros(){
  $('#fQ').innerHTML = [0,1,2,3,4].map(n => `<button type="button" class="chip" data-q="${n}" aria-pressed="${S.quartos === n}">${n ? n + '+' : 'Qualquer'}</button>`).join('');
  $('#fExtras').innerHTML = [['vaga','Com vaga'],['pet','Aceita pet'],['mob','Mobiliado']].map(([k, l]) => `<button type="button" class="chip" data-k="${k}" aria-pressed="${!!S[k]}">${l}</button>`).join('');
  const R = MAXR[S.op], f = $('#fMax'); f.min = R.min; f.max = R.max; f.step = R.step; f.value = S.max || R.max;
  $('#fMaxLbl').textContent = S.op === 'aluguel' ? 'Aluguel máximo' : 'Preço máximo';
  showMax();
}
function showMax(){ const R = MAXR[S.op], v = +$('#fMax').value; $('#fMaxTxt').textContent = v >= R.max ? 'Sem limite' : 'Até ' + brl(v) + (S.op === 'aluguel' ? '/mês' : ''); }
$('#fMax').addEventListener('input', showMax);
$('#fQ').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; S.quartos = +b.dataset.q; syncFiltrosKeep(); });
$('#fExtras').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; S[b.dataset.k] = S[b.dataset.k] ? 0 : 1; syncFiltrosKeep(); });
function syncFiltrosKeep(){ const v = $('#fMax').value; syncFiltros(); $('#fMax').value = v; showMax(); $('#fAplicar').textContent = 'Ver ' + plural(filteredWith(+v).length, 'imóvel', 'imóveis'); }
function filteredWith(v){ const R = MAXR[S.op], old = S.max; S.max = v >= R.max ? 0 : v; const r = filtered(); S.max = old; return r; }
$('#btnFiltros').addEventListener('click', () => { openFiltros(true); $('#fAplicar').textContent = 'Ver ' + plural(filtered().length, 'imóvel', 'imóveis'); });
$('#filtrosBg').addEventListener('click', () => openFiltros(false));
$('#filtros').addEventListener('submit', e => { e.preventDefault(); const R = MAXR[S.op], v = +$('#fMax').value; S.max = v >= R.max ? 0 : v; openFiltros(false); renderAll(true); });
function clearFilters(){ Object.assign(S, {tipo:'', q:'', quartos:0, max:0, vaga:0, pet:0, mob:0}); $('#q').value = ''; openFiltros(false); renderAll(true); }
$('#fLimpar').addEventListener('click', clearFilters);

/* localização */
$('#btnLocate').addEventListener('click', () => {
  if (!navigator.geolocation) return toast('Seu navegador não permite localização.');
  navigator.geolocation.getCurrentPosition(p => MAP && MAP.me(p.coords.latitude, p.coords.longitude), () => toast('Não foi possível obter sua localização.'), {enableHighAccuracy:true, timeout:8000});
});

/* toast */
let tt; function toast(m){ const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 3200); }

/* ---------- detalhe ---------- */
let openId = null, mini = null;
function waLink(x){ const msg = x ? `Olá! Tenho interesse no imóvel ${x.cod}: ${x.t} (${x.b}), ${brl(x.p)}${x.op === 'aluguel' ? '/mês' : ''}.` : 'Olá! Vim pelo site da Morada Viva.'; return 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(msg); }
function renderDetail(id){
  const x = IM[id]; if (!x) return; openId = id; const ven = x.op === 'venda', d = $('#detail');
  const extras = [x.pet && 'Aceita pet', x.mob && 'Mobiliado', x.v && 'Garagem', ven && x.tipo !== 'Terreno' && 'Aceita financiamento'].filter(Boolean);
  d.innerHTML = `<div class="d-img">${art(x)}<span class="tagimg">Imagem ilustrativa</span><div class="d-top"><button class="round" type="button" data-back aria-label="Voltar"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="round" type="button" data-fav="${x.id}" aria-pressed="${favs.has(x.id)}" aria-label="Favoritar"><span style="width:20px;height:20px;display:block">${heart(favs.has(x.id))}</span></button></div></div>
  <div class="d-body">
    <div><div class="meta">${esc(x.tipo)} ${ven ? 'à venda' : 'para alugar'} · ${esc(x.b)}, Belém · ${x.cod}</div><h1 style="margin-top:4px">${esc(x.t)}</h1></div>
    <div class="d-price">${brl(x.p)}${ven ? '' : '<span class="meta" style="font-size:14px"> /mês</span>'}</div>
    <div class="specs"><div><b>${x.a}</b>m²</div><div><b>${x.q}</b>${x.q === 1 ? 'quarto' : 'quartos'}</div><div><b>${x.ba}</b>${x.ba === 1 ? 'banheiro' : 'banheiros'}</div><div><b>${x.v}</b>${x.v === 1 ? 'vaga' : 'vagas'}</div></div>
    ${extras.length ? `<div class="tags">${extras.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
    ${ven ? `<div class="cost"><div><span>Preço por m²</span><b>${brl(Math.round(x.p / x.a))}</b></div><div><span>Condomínio</span><span>${x.c ? brl(x.c) : 'Não tem'}</span></div><div><span>IPTU mensal</span><span>${brl(x.i)}</span></div></div>
      ${x.tipo !== 'Terreno' ? `<div class="cost"><h3>Simular financiamento</h3><label class="meta">Entrada: <b id="eTxt"></b><input type="range" id="ent" min="20" max="80" step="5" value="30"></label><label class="meta">Prazo: <b id="pTxt"></b><input type="range" id="prz" min="10" max="35" step="5" value="30"></label><div class="tot"><span>1ª parcela (SAC)</span><span id="parc"></span></div><div class="meta">Estimativa com juros de 11,5% ao ano, sem seguros e taxas.</div></div>` : ''}`
    : `<div class="cost"><div><span>Aluguel</span><span>${brl(x.p)}</span></div><div><span>Condomínio</span><span>${x.c ? brl(x.c) : 'Não tem'}</span></div><div><span>IPTU mensal</span><span>${x.i ? brl(x.i) : 'Incluso'}</span></div><div class="tot"><span>Total por mês</span><span>${brl(total(x))}</span></div></div>
      <div class="meta">Garantias: caução de 3 meses, seguro-fiança ou fiador. Renda sugerida: ${brl(total(x) * 3)}.</div>`}
    <div><h3 style="margin-bottom:4px">Sobre o imóvel</h3><p style="margin:0;color:var(--soft)">${esc(x.d)}</p></div>
    <div><h3 style="margin-bottom:6px">Localização aproximada · ${esc(x.b)}</h3><div class="minimap"><iframe title="Mapa do Google: ${esc(x.b)}" src="https://maps.google.com/maps?q=${x.lat.toFixed(5)},${x.lng.toFixed(5)}&z=16&hl=pt-BR&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
      <a class="btn ghost" style="margin-top:8px" href="https://www.google.com/maps/search/?api=1&query=${x.lat.toFixed(5)},${x.lng.toFixed(5)}" target="_blank" rel="noopener">Abrir no Google Maps</a></div>
    <form class="form" id="visita"><h3>Agendar visita</h3><div class="row2"><label>Nome<input id="vNome" required autocomplete="name"></label><label>WhatsApp<input id="vTel" type="tel" required autocomplete="tel"></label></div><button class="btn ghost" type="submit">Pedir visita</button><div class="ok" id="vOk" hidden></div></form>
    <p class="note">Anúncio ilustrativo para demonstração.</p>
  </div>
  <div class="d-cta"><a class="btn wa" href="${waLink(x)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn" href="tel:+${CFG.whatsapp}">Ligar</a></div>`;
  d.hidden = false; d.scrollTop = 0;
  if (ven && x.tipo !== 'Terreno') { const sim = () => { const e = +d.querySelector('#ent').value, n = +d.querySelector('#prz').value, pv = x.p * (1 - e / 100), i = Math.pow(1.115, 1 / 12) - 1; d.querySelector('#eTxt').textContent = `${e}% (${brl(x.p * e / 100)})`; d.querySelector('#pTxt').textContent = `${n} anos`; d.querySelector('#parc').textContent = brl(pv / (n * 12) + pv * i); }; d.querySelectorAll('input[type=range]').forEach(r => r.oninput = sim); sim(); }
  d.querySelector('#visita').onsubmit = e => { e.preventDefault(); const ok = d.querySelector('#vOk'); ok.textContent = `Pedido de visita registrado para ${d.querySelector('#vNome').value}. Demonstração: nada foi enviado. Para falar agora, use o botão do WhatsApp.`; ok.hidden = false; };
  d.querySelector('[data-back]').onclick = () => history.length > 1 ? history.back() : (location.hash = '');
}

/* ---------- formulários ---------- */
$('#anTipo').innerHTML = TIPOS.map(t => `<option>${t}</option>`).join('');
$('#formAnuncio').addEventListener('submit', e => { e.preventDefault(); const ok = $('#anOk'); ok.innerHTML = `Pedido registrado, ${esc($('#anNome').value)}. Demonstração: nada foi enviado. <a href="${waLink()}" target="_blank" rel="noopener">Falar no WhatsApp</a>`; ok.hidden = false; });
$('#waGeral').href = waLink(); $('#telGeral').href = 'tel:+' + CFG.whatsapp; $('#telTxt').textContent = CFG.telefone || '';

/* ---------- rotas (abas) ---------- */
const SCREENS = ['lista', 'favoritos', 'anunciar', 'contato'];
function route(){
  const h = location.hash.slice(1);
  const m = h.match(/^imovel-(\d+)$/);
  SCREENS.forEach(s => $('#scr-' + s).hidden = s !== h);
  if (m) renderDetail(+m[1]); else { $('#detail').hidden = true; $('#detail').innerHTML = ''; openId = null; }
  const tab = SCREENS.includes(h) ? h : 'mapa';
  if (!m) document.querySelectorAll('.tabbar a').forEach(a => a.toggleAttribute('aria-current', a.dataset.tab === tab));
  document.querySelectorAll('.tabbar a[aria-current]').forEach(a => a.setAttribute('aria-current', 'page'));
  if (tab === 'mapa' && MAP) setTimeout(() => MAP.resize(), 30);
}
addEventListener('hashchange', route);

/* ---------- início ---------- */
(async () => {
  renderAll();
  const g = await loadGoogle();
  if (CFG.googleMapsKey && !g) toast('Não foi possível carregar o Google Maps. Usando o OpenStreetMap.');
  MAP = g ? googleMap($('#map')) : (window.maplibregl && canWebGL()) ? freeMap($('#map')) : leafletMap($('#map'));
  renderAll(true);
  route();
})();
})();
