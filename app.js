(() => {
'use strict';
const CFG = window.MV_CONFIG || {};
const BAIRROS = window.MV_BAIRROS;
const CENTER = [-1.4500, -48.4830];
const TIPOS = ['Apartamento', 'Cobertura', 'Casa', 'Comercial'];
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

/* ---------- 4 fotos ilustrativas por imóvel ---------- */
const SVG0 = '<svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
function sky(g){ return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccbf0"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient></defs><rect width="320" height="240" fill="url(#${g})"/>`; }
function mango(x, base, s){ return `<rect x="${x-4*s}" y="${base-50*s}" width="${8*s}" height="${50*s}" fill="#6b4a32"/><circle cx="${x}" cy="${base-62*s}" r="${30*s}" fill="#3f8f4b"/><circle cx="${x+18*s}" cy="${base-72*s}" r="${18*s}" fill="#56a65e"/><circle cx="${x-16*s}" cy="${base-70*s}" r="${16*s}" fill="#4a9a52"/>`; }
function roomBase(r, g){
  const pick = a => a[Math.floor(r() * a.length)];
  const wall = pick(['#e8e1d6','#dfe7ee','#efe3d3','#d9e4dc','#f1ebe4']), floor = pick(['#b88a5e','#c9a57c','#a7835f','#cbbca8']);
  const acc = pick(['#2fb3a8','#4c6ef5','#5f6b85','#c8644b','#e0b14a','#3f8f6b']), wx = r() > .5 ? 30 : 200;
  const o = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0ef"/><stop offset="1" stop-color="#e3f2fb"/></linearGradient></defs><rect width="320" height="240" fill="${wall}"/><path d="M0 172h320v68H0z" fill="${floor}"/>${[0,1,2,3,4,5,6,7].map(k => `<path d="M${k*44} 172 ${k*60-60} 240" stroke="#000" opacity=".08"/>`).join('')}<rect x="${wx}" y="34" width="90" height="92" fill="url(#${g})"/><rect x="${wx-4}" y="30" width="98" height="100" fill="none" stroke="#fff" stroke-width="7"/><path d="M${wx+45} 34v92M${wx} 80h90" stroke="#fff" stroke-width="4"/>`;
  return {o, acc, wx, other: wx === 30 ? 160 : 24};
}
function photo(x, k){
  if (x.fotos) { const f = x.fotos[k] || x.fotos[0]; return `<img src="${f[0]}" alt="${esc(f[1])}" loading="lazy" decoding="async">`; }
  const r = rng(x.id * 13 + k * 101 + 7), g = 'p' + (uid++), T = x.tipo;
  const kinds = {Casa:['fachada','sala','quarto','cozinha'], Sobrado:['fachada','sala','quarto','cozinha'], Apartamento:['predio','sala','quarto','cozinha'], Cobertura:['predio','sala','quarto','cozinha'], Kitnet:['predio','kitnet','cozinha','banheiro'], Comercial:['loja','escritorio','copa','banheiro'], Terreno:['terreno','aereo','muro','planta']}[T];
  const kind = kinds[k];
  if (kind === 'fachada' || kind === 'terreno' || kind === 'kitnet' || kind === 'escritorio') return art(x);
  if (kind === 'sala') return art({...x, tipo:'Apartamento'});
  if (kind === 'predio') {
    const small = T === 'Kitnet', w = small ? 130 : 120, h = small ? 120 : 200, x0 = 160 - w/2, base = 205, cols = small ? 3 : 4, rows = Math.floor((h - 20) / 28);
    const col = ['#e9e4dc','#d6e2ec','#efd9c4','#cfd8d0'][Math.floor(r()*4)];
    let o = SVG0 + sky(g) + `<rect x="${x0+w+14}" y="${base-h*.7}" width="70" height="${h*.7}" fill="#c5d7e3"/><rect x="${x0-80}" y="${base-h*.55}" width="66" height="${h*.55}" fill="#c5d7e3"/>`;
    o += `<rect x="${x0}" y="${base-h}" width="${w}" height="${h}" fill="${col}"/><rect x="${x0+w*.72}" y="${base-h}" width="${w*.28}" height="${h}" fill="#000" opacity=".1"/><rect x="${x0-4}" y="${base-h-6}" width="${w+8}" height="6" fill="#5f6b85"/>`;
    for (let j = 0; j < rows; j++) for (let c = 0; c < cols; c++) { const wx = x0 + 10 + c * (w - 20) / cols, wy = base - h + 12 + j * 28; o += `<rect x="${wx}" y="${wy}" width="${(w-20)/cols-8}" height="15" fill="${r() > .75 ? '#ffe9a8' : '#2d4a5c'}"/><rect x="${wx-2}" y="${wy+15}" width="${(w-20)/cols-4}" height="3" fill="#fff" opacity=".8"/>`; }
    o += `<rect x="${x0+w/2-14}" y="${base-24}" width="28" height="24" fill="#2d4a5c"/>` + mango(40, base, .9) + mango(285, base, .7);
    return o + `<rect y="${base}" width="320" height="${240-base}" fill="#9a918a"/><rect y="${base}" width="320" height="5" fill="#c4bbb3"/></svg>`;
  }
  if (kind === 'loja') {
    let o = SVG0 + sky(g) + `<rect x="40" y="70" width="240" height="135" fill="#e9e4dc"/><rect x="40" y="62" width="240" height="10" fill="#5f6b85"/><rect x="70" y="80" width="180" height="28" fill="#1d2433"/><rect x="80" y="88" width="160" height="12" fill="#f7c948" opacity=".9"/>`;
    o += `<path d="M44 118h232l-10 22H54z" fill="#c8644b"/>${[0,1,2,3,4,5].map(k => `<path d="M${54+k*36} 140h18l2-22h-18z" fill="#fff" opacity=".5"/>`).join('')}<rect x="60" y="146" width="200" height="59" fill="#bfe3f5"/><path d="M60 146l60 59h-60z" fill="#fff" opacity=".3"/><rect x="146" y="150" width="28" height="55" fill="#7fb6d6"/>`;
    return o + `<rect y="205" width="320" height="35" fill="#9a918a"/><rect y="205" width="320" height="5" fill="#c4bbb3"/></svg>`;
  }
  if (kind === 'quarto') {
    const b = roomBase(r, g), bx = b.other, bl = ['#c6d3ff','#f2c4b0','#bfe3d0','#f7e2a8'][Math.floor(r()*4)];
    let o = SVG0 + b.o + `<rect x="${bx}" y="96" width="130" height="50" rx="6" fill="${b.acc}"/><rect x="${bx-4}" y="138" width="138" height="34" rx="6" fill="#fff"/><rect x="${bx-4}" y="150" width="138" height="30" rx="6" fill="${bl}"/><rect x="${bx+10}" y="124" width="44" height="18" rx="7" fill="#fff"/><rect x="${bx+72}" y="124" width="44" height="18" rx="7" fill="#fff"/>`;
    const nx = bx === 24 ? 168 : bx - 40;
    o += `<rect x="${nx}" y="140" width="32" height="34" fill="#a7835f"/><rect x="${nx+12}" y="112" width="6" height="28" fill="#5a4636"/><path d="M${nx+2} 112h28l-6-18h-16z" fill="#f7c948"/>`;
    return o + `<ellipse cx="${bx+66}" cy="208" rx="90" ry="16" fill="#fff" opacity=".45"/></svg>`;
  }
  if (kind === 'cozinha' || kind === 'copa') {
    const b = roomBase(r, g), cx = b.other, cab = ['#ffffff','#2d4a5c','#3f8f6b','#e9e4dc'][Math.floor(r()*4)];
    let o = SVG0 + b.o + `<rect x="${cx}" y="40" width="130" height="40" fill="${cab}" stroke="#00000022"/><path d="M${cx+43} 40v40M${cx+87} 40v40" stroke="#00000033"/>`;
    o += `<rect x="${cx}" y="128" width="130" height="50" fill="${cab}" stroke="#00000022"/><rect x="${cx-4}" y="122" width="138" height="8" fill="#cbbca8"/><rect x="${cx+14}" y="116" width="36" height="8" rx="3" fill="#9aa3b8"/><path d="M${cx+32} 116v-14h8" fill="none" stroke="#9aa3b8" stroke-width="3"/>`;
    o += `<rect x="${cx+80}" y="116" width="40" height="8" fill="#1d2433"/><circle cx="${cx+90}" cy="120" r="3" fill="#c8644b"/><circle cx="${cx+110}" cy="120" r="3" fill="#c8644b"/><path d="M${cx+43} 128v50M${cx+87} 128v50" stroke="#00000033"/>`;
    if (kind === 'cozinha') { const fx = cx === 24 ? 160 : cx - 46; o += `<rect x="${fx}" y="70" width="40" height="106" rx="4" fill="#dfe3ea"/><path d="M${fx} 108h40" stroke="#9aa3b8" stroke-width="2"/><rect x="${fx+32}" y="80" width="3" height="18" fill="#9aa3b8"/>`; }
    return o + `<path d="M${cx+65} 0v18" stroke="#1d2433" stroke-width="2"/><path d="M${cx+55} 18h20l-4 10h-12z" fill="#f7c948"/></svg>`;
  }
  if (kind === 'banheiro') {
    let o = SVG0 + `<rect width="320" height="240" fill="#eef1f4"/>`;
    for (let i = 0; i < 16; i++) o += `<path d="M${i*20} 0v172" stroke="#d5dbe3"/>`;
    for (let j = 0; j < 9; j++) o += `<path d="M0 ${j*20}h320" stroke="#d5dbe3"/>`;
    o += `<path d="M0 172h320v68H0z" fill="#cbbca8"/><rect x="40" y="40" width="70" height="56" rx="6" fill="#bfe3f5" stroke="#9aa3b8" stroke-width="3"/><path d="M50 90l40-44" stroke="#fff" stroke-width="5" opacity=".6"/>`;
    o += `<rect x="30" y="118" width="90" height="12" rx="3" fill="#fff" stroke="#c9ced6"/><rect x="36" y="130" width="78" height="44" fill="#a7835f"/><path d="M75 118v-10h8" fill="none" stroke="#9aa3b8" stroke-width="3"/>`;
    o += `<rect x="150" y="128" width="34" height="44" rx="6" fill="#fff" stroke="#c9ced6"/><ellipse cx="167" cy="168" rx="22" ry="8" fill="#fff" stroke="#c9ced6"/>`;
    o += `<rect x="215" y="20" width="90" height="155" fill="#bfe3f5" opacity=".45" stroke="#9aa3b8" stroke-width="2"/><path d="M260 30v14M248 44h24" stroke="#5f6b85" stroke-width="4"/>${[0,1,2,3,4].map(i => `<path d="M${252+i*4} 52v${30+i*6}" stroke="#7fb6d6" stroke-width="1.5" opacity=".7"/>`).join('')}`;
    return o + '</svg>';
  }
  if (kind === 'aereo') {
    let o = SVG0 + `<rect width="320" height="240" fill="#8cbf6a"/><rect y="190" width="320" height="50" fill="#9a918a"/><path d="M0 214h320" stroke="#fff" stroke-dasharray="14 10" stroke-width="3"/>`;
    o += `<rect x="20" y="30" width="80" height="150" fill="#c8644b"/><path d="M20 30l40 75 40-75M20 180l40-75 40 75" stroke="#00000022" fill="none"/><rect x="220" y="30" width="80" height="150" fill="#5f6b85"/>`;
    o += `<rect x="115" y="30" width="90" height="150" fill="#a3cf7c" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>${[[140,70,16],[180,120,20],[150,150,12]].map(([a,b,c]) => `<circle cx="${a}" cy="${b}" r="${c}" fill="#3f8f4b"/>`).join('')}`;
    return o + '</svg>';
  }
  if (kind === 'muro') {
    let o = SVG0 + sky(g) + mango(120, 150, 1.1) + mango(240, 150, .9) + `<rect x="0" y="120" width="320" height="80" fill="#e9e4dc"/><rect x="0" y="114" width="320" height="8" fill="#c9c1b6"/>`;
    o += `<rect x="190" y="130" width="90" height="70" fill="#5f6b85"/>${[0,1,2,3,4,5,6,7].map(i => `<path d="M${198+i*10} 134v62" stroke="#3f4a5e" stroke-width="3"/>`).join('')}`;
    return o + `<rect y="200" width="320" height="40" fill="#9a918a"/><rect y="200" width="320" height="5" fill="#c4bbb3"/></svg>`;
  }
  if (kind === 'planta') {
    return SVG0 + `<rect width="320" height="240" fill="#f7f9fc"/>${[...Array(17)].map((_, i) => `<path d="M${i*20} 0v240M0 ${i*20}h320" stroke="#e4e8f1"/>`).join('')}<rect x="110" y="30" width="100" height="180" fill="#e8ecff" stroke="#4c6ef5" stroke-width="3"/><text x="160" y="24" text-anchor="middle" font-family="Poppins" font-size="13" font-weight="600" fill="#1d2433">10 m</text><text x="222" y="124" font-family="Poppins" font-size="13" font-weight="600" fill="#1d2433">30 m</text><text x="160" y="126" text-anchor="middle" font-family="Poppins" font-size="15" font-weight="700" fill="#4c6ef5">300 m²</text><path d="M60 60l10-24 10 24-10-6z" fill="#1d2433"/><text x="70" y="78" text-anchor="middle" font-family="Poppins" font-size="12" fill="#1d2433">N</text></svg>`;
  }
  return art(x);
}
const PHOTO_LBL = {Casa:['Fachada','Sala','Quarto','Cozinha'], Sobrado:['Fachada','Sala','Quarto','Cozinha'], Apartamento:['Prédio','Sala','Quarto','Cozinha'], Cobertura:['Prédio','Living','Suíte','Cozinha'], Kitnet:['Prédio','Ambiente','Cozinha','Banheiro'], Comercial:['Fachada','Sala','Copa','Banheiro'], Terreno:['Vista da rua','Vista aérea','Muro e portão','Medidas']};
function slider(x){
  const lbl = x.fotos ? x.fotos.map(f => f[1]) : PHOTO_LBL[x.tipo], ks = lbl.map((_, k) => k);
  return `<div class="slider" data-slider data-n="${ks.length}"><div class="slides">${ks.map(k => `<div class="slide">${photo(x, k)}<span class="slbl">${esc(lbl[k])}</span></div>`).join('')}</div>
    <button class="sl-nav prev" type="button" data-sl="-1" aria-label="Foto anterior"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button class="sl-nav next" type="button" data-sl="1" aria-label="Próxima foto"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="dots">${ks.map(k => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div><span class="sl-tags">${x.fotos ? '<span class="sl-tag real">Fotos reais</span>' : '<span class="sl-tag">Imagem ilustrativa</span>'}${x.modelo ? `<a class="sl-3d" href="${x.modelo}" target="_blank" rel="noopener" onclick="event.stopPropagation()" aria-label="Ver modelo 3D do apartamento">Ver em 3D</a>` : ''}</span></div>`;
}
function initSliders(root){
  root.querySelectorAll('[data-slider]').forEach(s => {
    if (s.dataset.ready) return; s.dataset.ready = 1;
    const tr = s.querySelector('.slides'), dots = s.querySelectorAll('.dots i');
    tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); dots.forEach((d, k) => d.classList.toggle('on', k === i)); }, {passive:true});
    s.querySelectorAll('[data-sl]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const i = Math.round(tr.scrollLeft / tr.clientWidth) + +b.dataset.sl; const n = +s.dataset.n || 4; tr.scrollTo({left: ((i + n) % n) * tr.clientWidth, behavior:'smooth'}); }));
  });
}

/* ---------- características em círculos ---------- */
const IC = {
  pet:'<path d="M8.5 13.5c-2 1.6-3 3.4-2 4.8 1 1.3 3 .7 5.5.7s4.5.6 5.5-.7c1-1.4 0-3.2-2-4.8-1.9-1.5-5.1-1.5-7 0Z"/><circle cx="6" cy="9.5" r="1.8"/><circle cx="9.5" cy="6.5" r="1.8"/><circle cx="14.5" cy="6.5" r="1.8"/><circle cx="18" cy="9.5" r="1.8"/>',
  mob:'<path d="M4 11a2 2 0 0 1 4 0v2h8v-2a2 2 0 0 1 4 0v6H4z"/><path d="M7 8V7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 17v2M18 17v2" stroke="currentColor" stroke-width="2"/>',
  ok:'<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  pool:'<path d="M3 17c2 0 2-1.2 4.5-1.2S9.5 17 12 17s2-1.2 4.5-1.2S19 17 21 17M3 20.5c2 0 2-1.2 4.5-1.2s2 1.2 4.5 1.2 2-1.2 4.5-1.2 2.5 1.2 4.5 1.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 15V5a2 2 0 0 1 4 0M14 15V5a2 2 0 0 1 4 0M8 9h6" fill="none" stroke="currentColor" stroke-width="2"/>'
};
function feats(x){
  const f = [];
  f.push({n:x.a, l:'m²'});
  if (x.q) f.push({n:x.q, l:x.q === 1 ? 'quarto' : 'quartos'});
  if (x.su) f.push({n:x.su, l:x.su === 1 ? 'suíte' : 'suítes'});
  if (x.ba) f.push({n:x.ba, l:x.ba === 1 ? 'banheiro' : 'banheiros'});
  if (x.v) f.push({n:x.v, l:x.v === 1 ? 'garagem' : 'garagens'});
  if (/piscina/i.test(x.t + x.d)) f.push({i:'pool', l:'Piscina'});
  if (x.pet) f.push({i:'pet', l:'Aceita pet'});
  if (x.mob) f.push({i:'mob', l:'Mobiliado'});
  if (x.op === 'venda' && x.tipo !== 'Terreno') f.push({i:'ok', l:'Financia'});
  if (x.op === 'aluguel' && !x.c) f.push({i:'ok', l:'Sem cond.'});
  return `<div class="feats">${f.map(o => `<div class="ft"><span class="circ${o.i ? ' ic' : ''}">${o.i ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${IC[o.i]}</svg>` : o.n}</span><small>${o.l}</small></div>`).join('')}</div>`;
}

/* ---------- favoritos ---------- */
let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem('mv-favs') || '[]')); } catch (e) {}
function toggleFav(id){ favs.has(id) ? favs.delete(id) : favs.add(id); try { localStorage.setItem('mv-favs', JSON.stringify([...favs])); } catch (e) {} renderAll(); if (openId === id) renderDetail(id); document.querySelectorAll(`#destaques [data-fav="${id}"]`).forEach(b => { b.setAttribute('aria-pressed', favs.has(id)); b.innerHTML = heart(favs.has(id)); }); }
const heart = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;

/* ---------- card ---------- */
function card(x, sel){
  const al = x.op === 'aluguel';
  const specs = [x.a + ' m²', x.q ? plural(x.q, 'quarto', 'quartos') : '', x.v ? plural(x.v, 'vaga', 'vagas') : ''].filter(Boolean).join(' · ');
  return `<div class="card${sel ? ' on' : ''}" data-id="${x.id}" role="button" tabindex="0"><div class="thumb">${photo(x, 0)}<span class="op">${al ? 'Aluguel' : 'Venda'}</span></div><div class="info">
    <h3>${esc(x.t)}</h3><div class="meta"><b>${esc(x.tipo)}</b> · ${esc(x.b)}</div><div class="meta">${specs}</div>
    <div class="price">${brl(x.p)}${al ? ' <small>/mês</small>' : ''}</div>${al && total(x) !== x.p ? `<div class="meta">Total ${brl(total(x))}/mês</div>` : ''}
  </div><button class="fav" type="button" data-fav="${x.id}" aria-pressed="${favs.has(x.id)}" aria-label="Favoritar">${heart(favs.has(x.id))}</button></div>`;
}

/* ---------- estado e filtros ---------- */
const S = {op:'aluguel', tipo:'', q:'', quartos:0, max:0, vaga:0, pet:0, mob:0, ord:'rel', sel:null};
const MAXR = {aluguel:{min:5000, max:30000, step:500}, venda:{min:800000, max:6000000, step:50000}};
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
function waLink(x){ const msg = x ? `Olá! Tenho interesse no imóvel ${x.cod}: ${x.t} (${x.b}), ${brl(x.p)}${x.op === 'aluguel' ? '/mês' : ''}.` : 'Olá! Vim pelo site da Fênix Imobiliária.'; return 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(msg); }
function renderDetail(id){
  const x = IM[id]; if (!x) return; openId = id; const ven = x.op === 'venda', d = $('#detail');
  const extras = [x.pet && 'Aceita pet', x.mob && 'Mobiliado', x.v && 'Garagem', ven && x.tipo !== 'Terreno' && 'Aceita financiamento'].filter(Boolean);
  d.innerHTML = `<div class="d-img">${slider(x)}<div class="d-top"><button class="round" type="button" data-back aria-label="Voltar"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="round" type="button" data-fav="${x.id}" aria-pressed="${favs.has(x.id)}" aria-label="Favoritar"><span style="width:20px;height:20px;display:block">${heart(favs.has(x.id))}</span></button></div></div>
  <div class="d-body">
    <div><div class="meta">${esc(x.tipo)} ${ven ? 'à venda' : 'para alugar'} · ${esc(x.b)}, Belém · ${x.cod}</div><h1 style="margin-top:4px">${esc(x.t)}</h1></div>
    <div class="d-price">${brl(x.p)}${ven ? '' : '<span class="meta" style="font-size:14px"> /mês</span>'}</div>
    ${feats(x)}
    ${ven ? `<div class="cost"><div><span>Preço por m²</span><b>${brl(Math.round(x.p / x.a))}</b></div><div><span>Condomínio</span><span>${x.c == null ? 'A consultar' : x.c ? brl(x.c) : 'Não tem'}</span></div><div><span>IPTU mensal</span><span>${x.i == null ? 'A consultar' : brl(x.i)}</span></div></div>
      ${x.tipo !== 'Terreno' ? `<div class="cost"><h3>Simular financiamento</h3><label class="meta">Entrada: <b id="eTxt"></b><input type="range" id="ent" min="20" max="80" step="5" value="30"></label><label class="meta">Prazo: <b id="pTxt"></b><input type="range" id="prz" min="10" max="35" step="5" value="30"></label><div class="tot"><span>1ª parcela (SAC)</span><span id="parc"></span></div><div class="meta">Estimativa com juros de 11,5% ao ano, sem seguros e taxas.</div></div>` : ''}`
    : `<div class="cost"><div><span>Aluguel</span><span>${brl(x.p)}</span></div><div><span>Condomínio</span><span>${x.c ? brl(x.c) : x.incl ? 'Incluso' : 'Não tem'}</span></div><div><span>IPTU mensal</span><span>${x.i ? brl(x.i) : 'Incluso'}</span></div><div class="tot"><span>Total por mês</span><span>${brl(total(x))}</span></div></div>
      <div class="meta">Garantias: caução de 3 meses, seguro-fiança ou fiador. Renda sugerida: ${brl(total(x) * 3)}.</div>`}
    <div><h3 style="margin-bottom:4px">Sobre o imóvel</h3><p style="margin:0;color:var(--soft)">${esc(x.d)}</p>${x.end ? `<p class="meta" style="margin:8px 0 0">Endereço: <b>${esc(x.end)}</b>, ${esc(x.b)}</p>` : ''}</div>
    ${x.lazer ? `<div><h3 style="margin-bottom:8px">Lazer do condomínio</h3><div class="chips-lz">${x.lazer.map(l => `<span>${esc(l)}</span>`).join('')}</div></div>` : ''}
    ${x.ig ? `<a class="btn ghost" href="${x.ig}" target="_blank" rel="noopener">Ver vídeo no Instagram</a>` : ''}
    ${x.modelo ? `<a class="btn" href="${x.modelo}" target="_blank" rel="noopener">Ver modelo 3D do apartamento</a>` : ''}
    <div><h3 style="margin-bottom:6px">Localização aproximada · ${esc(x.b)}</h3><div class="minimap"><iframe title="Mapa do Google: ${esc(x.b)}" src="https://maps.google.com/maps?q=${x.lat.toFixed(5)},${x.lng.toFixed(5)}&z=16&hl=pt-BR&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
      <a class="btn ghost" style="margin-top:8px" href="https://www.google.com/maps/search/?api=1&query=${x.lat.toFixed(5)},${x.lng.toFixed(5)}" target="_blank" rel="noopener">Abrir no Google Maps</a></div>
    <form class="form" id="visita"><h3>Agendar visita</h3><div class="row2"><label>Nome<input id="vNome" required autocomplete="name"></label><label>WhatsApp<input id="vTel" type="tel" required autocomplete="tel"></label></div><button class="btn ghost" type="submit">Pedir visita</button><div class="ok" id="vOk" hidden></div></form>
    <p class="note">${x.real ? 'Fotos tiradas do vídeo do imóvel. Veja o vídeo completo no Instagram.' : 'Anúncio ilustrativo para demonstração.'}</p>
  </div>
  <div class="d-cta"><a class="btn wa" href="${waLink(x)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn" href="tel:+${CFG.whatsapp}">Ligar</a></div>`;
  d.hidden = false; d.scrollTop = 0; initSliders(d);
  if (ven && x.tipo !== 'Terreno') { const sim = () => { const e = +d.querySelector('#ent').value, n = +d.querySelector('#prz').value, pv = x.p * (1 - e / 100), i = Math.pow(1.115, 1 / 12) - 1; d.querySelector('#eTxt').textContent = `${e}% (${brl(x.p * e / 100)})`; d.querySelector('#pTxt').textContent = `${n} anos`; d.querySelector('#parc').textContent = brl(pv / (n * 12) + pv * i); }; d.querySelectorAll('input[type=range]').forEach(r => r.oninput = sim); sim(); }
  d.querySelector('#visita').onsubmit = e => { e.preventDefault(); const ok = d.querySelector('#vOk'); ok.textContent = `Pedido de visita registrado para ${d.querySelector('#vNome').value}. Demonstração: nada foi enviado. Para falar agora, use o botão do WhatsApp.`; ok.hidden = false; };
  d.querySelector('[data-back]').onclick = () => history.length > 1 ? history.back() : (location.hash = '');
}

/* ---------- formulários ---------- */
$('#waTab').href = waLink(); $('#telTxt').textContent = CFG.telefone || '';

/* ---------- página inicial ---------- */
function renderHome(){
  const D = IM.filter(x => x.dest).sort((a, b) => (a.real ? 0 : 1) - (b.real ? 0 : 1) || (a.op === b.op ? b.p - a.p : a.op === 'venda' ? -1 : 1));
  const H = D.find(x => x.op === 'venda' && x.tipo === 'Apartamento') || D[0];
  const hi = $('#heroImg'); if (H && hi) hi.innerHTML = photo(H, 1);
  $('#destCount').textContent = plural(D.length, 'imóvel', 'imóveis');
  $('#destaques').innerHTML = D.map(x => { const al = x.op === 'aluguel'; return `<article class="feat" data-id="${x.id}">
    ${slider(x)}<button class="fav onimg" type="button" data-fav="${x.id}" aria-pressed="${favs.has(x.id)}" aria-label="Favoritar">${heart(favs.has(x.id))}</button><span class="badge-op ${al ? 'al' : 've'}">${al ? 'Aluguel' : 'Venda'}</span>
    <div class="feat-b"><div class="price">${brl(x.p)}${al ? ' <small>/mês</small>' : ''}</div>
      <h3>${esc(x.t)}</h3><div class="meta"><b>${esc(x.tipo)}</b> · ${esc(x.b)}, Belém</div>
      ${feats(x)}
      <div class="feat-cta"><a class="btn ghost" href="#imovel-${x.id}">Ver detalhes</a><a class="btn wa" href="${waLink(x)}" target="_blank" rel="noopener">WhatsApp</a></div>
    </div></article>`; }).join('');
  initSliders($('#destaques'));
  const Q = [['venda','Cobertura','Coberturas à venda'],['venda','Apartamento','Apartamentos à venda'],['venda','Casa','Casas à venda'],['aluguel','Cobertura','Coberturas para alugar'],['aluguel','Apartamento','Apartamentos para alugar'],['aluguel','Casa','Casas para alugar']];
  $('#quick').innerHTML = Q.map(([op, t, l]) => `<button type="button" class="qk" data-op="${op}" data-t="${t}"><b>${l}</b><span>${IM.filter(x => x.op === op && x.tipo === t).length} no mapa</span></button>`).join('');
}
function goMap(op, tipo){ S.op = op; S.tipo = tipo || ''; S.max = 0; location.hash = 'mapa'; setTimeout(() => renderAll(true), 60); }
$('#scr-inicio').addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) return goMap(g.dataset.go);
  const q = e.target.closest('.qk'); if (q) return goMap(q.dataset.op, q.dataset.t);
  if (e.target.closest('a,button')) return;
  const f = e.target.closest('.feat'); if (f) location.hash = 'imovel-' + f.dataset.id;
});
const hs = $('#heroSearch'); if (hs) hs.addEventListener('submit', e => { e.preventDefault(); S.op = $('#heroOp').value; S.q = $('#heroQ').value; S.quartos = +$('#heroQuartos').value; $('#q').value = S.q; location.hash = 'mapa'; setTimeout(() => renderAll(true), 60); });
renderHome();

/* ---------- rotas (abas) ---------- */
const SCREENS = ['inicio', 'lista', 'favoritos'];
function route(){
  const h = location.hash.slice(1) || 'inicio';
  const m = h.match(/^imovel-(\d+)$/);
  if (!m) SCREENS.forEach(s => $('#scr-' + s).hidden = s !== h);
  if (m) renderDetail(+m[1]); else { $('#detail').hidden = true; $('#detail').innerHTML = ''; openId = null; }
  const tab = SCREENS.includes(h) ? h : 'mapa';
  if (!m) document.querySelectorAll('.tabbar a[data-tab]').forEach(a => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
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
