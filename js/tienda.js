/* =====================================================================
   LÓGICA DE LA TIENDA: textos, catálogo, carrito, WhatsApp y la entrada.
   Los datos salen de js/config.js.
   ===================================================================== */
(function () {
  'use strict';
  const CFG = window.TIENDA, $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plata = n => '$' + Math.round(n).toLocaleString('es-AR');
  const clamp = x => Math.min(1, Math.max(0, x));
  const D3 = window.VIBRA3D;

  /* ---------- colores, logo y textos ---------- */
  Object.entries(CFG.colores).forEach(([k, v]) => document.documentElement.style.setProperty('--' + k, v));
  const dg = document.getElementById('dientes'), ang = Math.atan2(130, -67) * 180 / Math.PI;
  for (let i = 0; i <= 10; i++) {
    const t = i / 10, o = i % 2 ? 6 : -6, r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    r.setAttribute('x', -4); r.setAttribute('y', -6); r.setAttribute('width', 8); r.setAttribute('height', 12); r.setAttribute('fill', '#fff');
    r.setAttribute('transform', `translate(${219 - 67 * t + .89 * o} ${94 + 128 * t + .46 * o}) rotate(${ang})`); dg.appendChild(r);
  }
  if (CFG.logoImagen) $$('.logo-img').forEach(el => { el.innerHTML = '<img alt="" src="' + esc(CFG.logoImagen) + '">'; });
  const textos = Object.assign({ marca: CFG.marca, bajada: CFG.bajada, bajadaMay: CFG.bajada.toUpperCase(), ciudad: CFG.ciudad, envios: CFG.envios, horarios: CFG.horarios || 'Próximamente' }, CFG.textos);
  $$('[data-t]').forEach(el => { const v = textos[el.dataset.t]; if (typeof v === 'string') el.textContent = v; });
  document.title = CFG.marca + ' · ' + CFG.bajada;
  $('#pasos').innerHTML = (CFG.textos.pasos || []).map(p => '<li>' + esc(p) + '</li>').join('');
  $('#anio').textContent = '© ' + new Date().getFullYear();

  /* ---------- contacto y redes ---------- */
  const wa = String(CFG.whatsapp || '').replace(/\D/g, '');
  const redes = [
    ['WhatsApp', wa ? (CFG.whatsappTexto || '+' + wa) : '', wa ? 'https://wa.me/' + wa : ''],
    ['Email', CFG.email || '', CFG.email ? 'mailto:' + CFG.email : ''],
    ['Dirección', CFG.direccion || '', ''],
    ['Horarios', CFG.horarios || '', '']
  ];
  $('#redes').innerHTML = redes.map(([n, v, h]) => {
    if (!v) return `<div class="red vacio"><b>${n}</b><span>Próximamente</span></div>`;
    return h ? `<a class="red" href="${esc(h)}" target="_blank" rel="noopener"><b>${n}</b><span>${esc(v)}</span></a>`
             : `<div class="red"><b>${n}</b><span>${esc(v)}</span></div>`;
  }).join('');

  const ICON = {
    ig: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tt: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M16 3c.3 2.2 1.7 3.7 4 4v3a7 7 0 0 1-4-1.3V15a6 6 0 1 1-6-6h.5v3.1H10A3 3 0 1 0 13 15V3z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>',
    envio: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7z"/><circle cx="6" cy="17.5" r="1.8" fill="var(--rosa)"/><circle cx="17" cy="17.5" r="1.8" fill="var(--rosa)"/></svg>',
    cuotas: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>',
    cambio: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg>',
    atencion: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    segura: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>'
  };
  const rell = t => String(t).replace(/\{(\w+)\}/g, (m, k) => ({ marca: CFG.marca, whatsapp: wa ? (CFG.whatsappTexto || '+' + wa) : 'número de Contacto', email: CFG.email || 'nuestro email', horarios: CFG.horarios || 'nuestro horario de atención', envios: CFG.envios })[k] || m);

  /* barra de avisos */
  const av = (CFG.avisos || []).map(a => '<span>' + esc(a) + '</span>').join('');
  $('#cinta').innerHTML = av.repeat(4) + av.repeat(4);
  /* beneficios */
  $('#beneficios').innerHTML = (CFG.beneficios || []).map(b => `<div class="ben"><span class="ic">${ICON[b.icono] || ICON.segura}</span><div><b>${esc(b.titulo)}</b><small>${esc(b.texto)}</small></div></div>`).join('');
  /* redes con íconos */
  const iconos = [[CFG.instagram, 'https://instagram.com/' + encodeURIComponent(CFG.instagram || ''), ICON.ig, 'Instagram'], [CFG.tiktok, 'https://www.tiktok.com/@' + encodeURIComponent(CFG.tiktok || ''), ICON.tt, 'TikTok'], [wa, 'https://wa.me/' + wa, ICON.wa, 'WhatsApp']].filter(x => x[0]);
  $('#iconosRedes').innerHTML = iconos.length ? iconos.map(([, h, i, n]) => `<a href="${esc(h)}" target="_blank" rel="noopener" aria-label="${n}">${i}</a>`).join('') : '<small>Redes: próximamente</small>';
  /* medios de pago */
  $('#medios').innerHTML = (CFG.mediosPago || []).map(m => '<span>' + esc(m) + '</span>').join('');
  /* testimonios: solo reales, cargados en config */
  const TS = CFG.testimonios || [];
  $('#testis').innerHTML = TS.length ? TS.map(t => `<article class="testi"><div class="quien">${t.foto ? `<img alt="" src="${esc(t.foto)}">` : `<span class="ini">${esc((t.nombre || '?')[0])}</span>`}<div><b>${esc(t.nombre)}</b><div class="estrellas" aria-label="${+t.estrellas || 5} estrellas">${'★'.repeat(Math.min(5, +t.estrellas || 5))}</div></div></div><h3>${esc(t.titulo || '')}</h3><p>${esc(t.texto)}</p></article>`).join('')
    : `<div class="testi vacio"><h3>Tu opinión puede ser la primera</h3><p>¿Ya tenés tu conjunto ${esc(CFG.marca)}? Contanos qué te pareció y lo sumamos acá.</p><button class="btn primario" type="button" id="opinar">Dejar mi opinión por WhatsApp</button></div>`;
  /* preguntas frecuentes */
  $('#faq').innerHTML = (window.PREGUNTAS || []).map(([q, a]) => `<details><summary>${esc(rell(q))}</summary><p>${esc(rell(a))}</p></details>`).join('');

  /* ---------- aviso ---------- */
  let tt;
  function aviso(m) { const t = $('#toast'); t.textContent = m; t.classList.add('ver'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('ver'), 3200); }
  function abrirLink(url) { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); }
  function whatsapp(msg) {
    if (!wa) { aviso('Falta cargar el número de WhatsApp en js/config.js'); return; }
    abrirLink('https://wa.me/' + wa + '?text=' + encodeURIComponent(msg));
  }

  /* ---------- imágenes de producto ---------- */
  function dibujoPlano(p, ci) {
    const c = p.colores[ci] || p.colores[0];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300"><path d="M80 40h80l40 30-14 30-16-10v75H70V90l-16 10-14-30z" fill="${c.arriba}"/><path d="M75 180h90l6 105h-36l-15-75-15 75H69z" fill="${c.abajo}"/></svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  let visor = null;
  const fotos = {};
  function imagen(p, ci) {
    const cf = (p.colores[ci] || p.colores[0] || {}).foto;
    if (cf) return cf;
    if (p.foto) return p.foto;
    const k = p.id + ':' + ci;
    if (!fotos[k]) { try { fotos[k] = visor ? visor.foto(p, ci) : dibujoPlano(p, ci); } catch (e) { fotos[k] = dibujoPlano(p, ci); } }
    return fotos[k];
  }

  /* ---------- catálogo ---------- */
  const P = CFG.productos;

  /* ---------- stock (por producto, color y talle; se carga en config.js o en una planilla) ---------- */
  const POCO = Number(CFG.avisoPocoStock) || 3;
  function stockDe(p, ci, t) {
    const c = p.colores[ci] || {}, s = c.stock;
    if (s == null) return Infinity;              // sin dato = sin límite
    if (typeof s === 'number') return Math.max(0, s);
    return Math.max(0, Number(s[t]) || 0);       // talle que no figura = sin stock
  }
  const enCarrito = (id, ci, t, salvo) => carrito.reduce((a, x) => a + (x !== salvo && x.id === id && x.ci === ci && x.talle === t ? x.cant : 0), 0);
  const libre = (p, ci, t, salvo) => stockDe(p, ci, t) - enCarrito(p.id, ci, t, salvo);
  const colorAgotado = (p, ci) => p.talles.every(t => stockDe(p, ci, t) <= 0);
  /* sin precio o sin talles cargados: se muestra como "Muy pronto" y no se puede comprar */
  const pronto = p => !(p.precio > 0) || !p.talles.length;
  const agotado = p => !pronto(p) && p.colores.every((c, ci) => colorAgotado(p, ci));
  /* total de unidades (de un color o de todo el producto); Infinity si no se cargó stock */
  const totalColor = (p, ci) => p.talles.reduce((a, t) => a + stockDe(p, ci, t), 0);
  const totalProd = p => p.colores.reduce((a, c, ci) => a + totalColor(p, ci), 0);
  const unid = n => n === 1 ? '1 unidad' : n + ' unidades';
  /* "¡Última unidad!" con fueguito: cuando cada color que queda tiene 1 sola unidad */
  const ultima = p => !pronto(p) && !agotado(p) && p.colores.every((c, ci) => totalColor(p, ci) <= 1);
  /* remeras de hombre: se destaca el precio por transferencia y abajo queda claro el de Mercado Pago */
  const LANZ = CFG.lanzamientoHombre || {}, finLanz = Date.parse(LANZ.hasta + 'T23:59:59-03:00');
  const lanzHtml = p => !(LANZ.aumento > 0) || !(Date.now() <= finLanz) ? ''
    : `<span class="p-lanz"><b>Precio de lanzamiento</b> hasta el ${new Date(finLanz).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', timeZone: 'America/Argentina/Buenos_Aires' })}. Después, ${plata(p.precio + LANZ.aumento)}</span>`;
  const precioHtml = p => pronto(p) ? 'Consultanos el precio' : (seccionDe(p) !== 'hombre' || !dto) ? plata(p.precio)
    : `<span class="p-trf">${plata(conDto(p.precio))} <span class="p-off">${dto}% OFF</span></span><span class="p-nota">pagando por transferencia</span><span class="p-mp">${plata(p.precio)} con Mercado Pago</span>${lanzHtml(p)}`;
  function textoStock(n) {
    if (n === Infinity) return ['', ''];
    if (n <= 0) return ['Sin stock', 'sin'];
    if (n <= POCO) return [n === 1 ? '¡Última unidad!' : `¡Últimas ${n}!`, 'poco'];
    return ['Stock: ' + unid(n), ''];
  }
  /* si el stock bajó, el carrito guardado no puede pedir más de lo que hay */
  function ajustarCarrito() {
    let cambio = false;
    carrito = carrito.filter(x => {
      const p = prod(x.id), max = stockDe(p, x.ci, x.talle) - enCarrito(x.id, x.ci, x.talle, x);
      if (x.cant > max) { x.cant = Math.max(0, max); cambio = true; }
      return x.cant > 0;
    });
    return cambio;
  }
  /* planilla de Google publicada como CSV: producto | color | talle | stock */
  function leerCSV(txt) {
    return txt.split(/\r?\n/).filter(l => l.trim()).map(l => {
      const out = []; let cur = '', q = false;
      for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { out.push(cur.trim()); cur = ''; } else cur += ch; }
      out.push(cur.trim()); return out;
    });
  }
  async function stockDePlanilla() {
    if (!CFG.planillaStock) return;
    try {
      const r = await fetch(CFG.planillaStock, { cache: 'no-store' }); if (!r.ok) return;
      const filas = leerCSV(await r.text()), norm = s => String(s || '').trim().toLowerCase();
      const cab = filas.shift().map(norm), col = k => cab.indexOf(k);
      const iP = col('producto'), iC = col('color'), iT = col('talle'), iS = col('stock');
      if ([iP, iC, iT, iS].some(i => i < 0)) return;
      const tocados = new Set();
      filas.forEach(f => {
        const p = P.find(x => norm(x.id) === norm(f[iP]) || norm(x.nombre) === norm(f[iP])); if (!p) return;
        const c = p.colores.find(x => norm(x.nombre) === norm(f[iC])); if (!c) return;
        if (!tocados.has(c)) { c.stock = {}; tocados.add(c); }
        c.stock[String(f[iT]).trim().toUpperCase()] = Math.max(0, parseInt(f[iS], 10) || 0);
      });
      catalogo(); if (ajustarCarrito()) aviso('Ajustamos tu carrito al stock disponible');
      guardar(); if (sel && !$('#modal').hidden) pintarFicha();
    } catch (e) {}
  }

  /* secciones del catálogo. La dirección dice qué se ve, así funciona el botón "atrás":
     #catalogo = Mujer, #hombre = marcas de remeras de hombre, #hombre/vans = remeras de esa marca */
  const seccionDe = p => p.seccion || 'mujer';
  const clave = s => String(s || 'Otras').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
  let seccion = 'mujer', marcaSel = '';
  function leerSeccion() {
    const m = location.hash.match(/^#hombre(?:\/([\w-]+))?$/);
    if (m) { seccion = 'hombre'; marcaSel = m[1] || ''; }
    else if (location.hash === '#catalogo') { seccion = 'mujer'; marcaSel = ''; }
    return !!m;
  }
  function verSeccion(ir) {
    const esHombre = leerSeccion();
    $$('#secciones button').forEach(b => b.setAttribute('aria-pressed', b.dataset.sec === seccion));
    catalogo();
    if (ir && esHombre) $('#catalogo').scrollIntoView();
  }
  function irA(hash) { if (location.hash === hash) verSeccion(true); else location.hash = hash; }
  $('#secciones').addEventListener('click', e => { const b = e.target.closest('[data-sec]'); if (b) irA(b.dataset.sec === 'hombre' ? '#hombre' : '#catalogo'); });
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#hombre"]'); if (a) { e.preventDefault(); irA(a.getAttribute('href')); } });
  addEventListener('hashchange', () => { if (/^#(hombre|catalogo)/.test(location.hash)) verSeccion(true); });

  /* remeras de hombre: solo las disponibles, agrupadas por marca (config.js > marca) */
  function marcas() {
    const g = new Map();
    P.forEach(p => {
      if (seccionDe(p) !== 'hombre' || agotado(p)) return;
      const k = clave(p.marca); if (!g.has(k)) g.set(k, { nombre: p.marca || 'Otras', prods: [] });
      g.get(k).prods.push(p);
    });
    return g;
  }
  const cuantas = n => n === 1 ? '1 remera disponible' : n + ' remeras disponibles';
  const detalleHombre = p => esc(p.colores.map(c => c.nombre).join(', ') + (p.talles.length ? ' · Talle ' + p.talles.join(', ') : ''));

  function catalogo() {
    const g = seccion === 'hombre' ? marcas() : null, m = g && g.get(marcaSel), cab = $('#marcaCab');
    $('#grilla').classList.toggle('hombre', !!g); $('#grilla').classList.toggle('marcas', !!g && !m);
    cab.hidden = !m;
    cab.innerHTML = m ? `<h3>${esc(m.nombre)}</h3><span>${cuantas(m.prods.length)}</span><a href="#hombre">‹ Ver todas las marcas</a>` : '';
    if (g && !m) {
      $('#grilla').innerHTML = [...g].map(([k, x]) => `
      <a class="card" href="#hombre/${k}">
        <img class="foto" alt="" src="${esc(imagen(x.prods[0], 0))}">
        <div class="info"><h3>${esc(x.nombre)}</h3><div class="precio">${cuantas(x.prods.length)}</div></div>
      </a>`).join('');
      return;
    }
    $('#grilla').innerHTML = P.map((p, i) => (m ? !m.prods.includes(p) : seccionDe(p) !== 'mujer') ? '' : `
      <button class="card${agotado(p) ? ' agotada' : ''}" data-i="${i}" type="button">
        <img class="foto" alt="${esc(p.nombre)}" src="${esc(imagen(p, 0))}">
        <span class="etiqueta${agotado(p) ? ' sin-stock' : ''}">${esc(agotado(p) ? 'Sin stock' : pronto(p) ? 'Muy pronto' : (p.etiqueta || ''))}</span>
        ${ultima(p) ? '<span class="ultima-unidad">¡Última unidad!</span>' : ''}
        <div class="info"><h3>${esc(p.nombre)}</h3>${m ? `<div class="detalle">${detalleHombre(p)}</div>` : ''}<div class="precio">${precioHtml(p)}</div>
          ${ultima(p) || pronto(p) ? '' : (([t, c]) => t ? `<div class="stock-card ${c}">${esc(t)}</div>` : '')(textoStock(totalProd(p)))}
          <div class="puntos">${p.colores.map(c => `<i style="background:${esc(c.arriba)}" title="${esc(c.nombre)}"></i>`).join('')}</div></div>
      </button>`).join('');
  }
  $('#grilla').addEventListener('click', e => { const c = e.target.closest('.card[data-i]'); if (c) abrir(+c.dataset.i); });
  $('#grilla').addEventListener('pointermove', e => {
    const c = e.target.closest('.card'); if (!c || e.pointerType !== 'mouse') return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`;
  });
  $('#grilla').addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });

  /* ---------- vista del producto ---------- */
  let sel = null;
  function abrir(i) {
    const p = P[i], ci0 = p.colores.findIndex((c, k) => !colorAgotado(p, k)); sel = { p, ci: Math.max(0, ci0), talle: null, cant: 1 };
    $('#mNombre').textContent = p.nombre; $('#mPrecio').innerHTML = precioHtml(p);
    $('#mDesc').textContent = p.descripcion || ''; $('#mEtiqueta').textContent = p.etiqueta || '';
    $('#mTalles').innerHTML = p.talles.map(t => `<button type="button" data-t="${esc(t)}">${esc(t)}</button>`).join('') || '<span>Consultanos los talles</span>';
    pintarFicha();
    $('#modal').hidden = false; document.body.style.overflow = 'hidden';
    botonesModo();
    modoVisor(modoInicial());
    $('#cerrarModal').focus();
  }
  function tieneFoto() { const c = sel.p.colores[sel.ci]; return !!((c && c.foto) || sel.p.foto); }
  function videoDe() { const c = sel.p.colores[sel.ci]; return (c && c.video) || sel.p.video || ''; }
  function desfileDe() { const c = sel.p.colores[sel.ci]; return (c && c.desfile) || sel.p.desfile || ''; }
  const con3D = () => !!visor && (CFG.vista3D || !tieneFoto());
  /* orden al abrir: modelo desfilando > giro 360° > 3D > foto */
  function modoInicial() { return desfileDe() ? 'pasarela' : (videoDe() ? 'video' : (con3D() ? 'percha' : 'foto')); }
  function disponible(m) {
    /* Giro 360° y Foto están en todas las prendas (si falta el 360, se ve la foto con un aviso).
       Desfile solo aparece en las prendas que ya tienen su video de desfile. */
    return m === 'pasarela' ? !!desfileDe() : m === 'video' ? true : m === 'foto' ? tieneFoto() : con3D();
  }
  function botonesModo() {
    $$('.modos button').forEach(b => b.hidden = !disponible(b.dataset.modo));
    const vis = [...$$('.modos button')].filter(b => !b.hidden).length;
    $('.modos').hidden = vis < 2;
  }
  let modoAct = 'percha';
  function modoVisor(m) {
    modoAct = m;
    $$('.modos button').forEach(x => x.classList.toggle('activo', x.dataset.modo === m));
    const vid = $('#visorVideo'), fuente = m === 'pasarela' ? desfileDe() : (m === 'video' ? videoDe() : ''), esVideo = !!fuente;
    vid.hidden = !esVideo; vid.classList.toggle('gira', m === 'video');
    if (esVideo) { if (vid.getAttribute('src') !== fuente) vid.src = fuente; vid.play().catch(() => {}); } else vid.pause();
    const falta = !esVideo && (m === 'pasarela' || m === 'video');
    const foto = !esVideo && (m === 'foto' || falta || !visor), img = $('#visorFoto');
    img.hidden = !foto; img.classList.toggle('esperando', falta); $('#visor').style.visibility = (foto || esVideo) ? 'hidden' : 'visible';
    const pr = $('#visorPronto'); pr.hidden = !falta;
    if (falta) pr.innerHTML = `<b>${m === 'pasarela' ? 'Desfile' : 'Giro 360°'}</b><span>Muy pronto vas a ver ${m === 'pasarela' ? 'a una modelo desfilando con esta prenda' : 'esta prenda girando'}.</span>`;
    $('.arrastra').hidden = foto || m === 'pasarela';
    if (esVideo) { if (visor) visor.cerrar(); }
    else if (foto) { const l = listaFotos(); img.src = l[galIdx] || l[0]; img.alt = sel.p.nombre + ' ' + sel.p.colores[sel.ci].nombre; if (visor) visor.cerrar(); }
    else { visor.modo(m); visor.abrir(sel.p, sel.ci); }
    pintarGaleria(foto && !falta);
  }
  /* Galería: varias fotos por color (config.js > fotos: [...] en cada color). Flechas, puntitos y deslizar con el dedo. */
  let galIdx = 0, galClave = '';
  function listaFotos() {
    const c = sel.p.colores[sel.ci] || {}, clave = sel.p.id + '|' + sel.ci;
    if (clave !== galClave) { galClave = clave; galIdx = 0; }
    return [imagen(sel.p, sel.ci), ...(c.fotos || [])];
  }
  const galeria = document.createElement('div'); galeria.className = 'galeria'; galeria.hidden = true;
  galeria.innerHTML = '<button type="button" class="gal-ant" aria-label="Foto anterior">‹</button><div class="gal-puntos"></div><button type="button" class="gal-sig" aria-label="Foto siguiente">›</button>';
  $('#visorFoto').parentNode.appendChild(galeria);
  function pintarGaleria(ver) {
    const l = ver ? listaFotos() : [];
    galeria.hidden = l.length < 2; if (galeria.hidden) return;
    galeria.querySelector('.gal-puntos').innerHTML = l.map((_, k) => `<i class="${k === galIdx ? 'sel' : ''}"></i>`).join('');
  }
  function pasarFoto(d) {
    const l = listaFotos(); if (l.length < 2) return;
    galIdx = (galIdx + d + l.length) % l.length; $('#visorFoto').src = l[galIdx]; pintarGaleria(true);
  }
  galeria.querySelector('.gal-ant').onclick = () => pasarFoto(-1);
  galeria.querySelector('.gal-sig').onclick = () => pasarFoto(1);
  (function () {
    let x0 = null; const img = $('#visorFoto');
    img.addEventListener('pointerdown', e => { x0 = e.clientX; });
    img.addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) pasarFoto(e.clientX < x0 ? 1 : -1); x0 = null; });
  })();
  /* giro 360°: arrastrar sobre el video lo hace girar a mano */
  (function () {
    const vid = $('#visorVideo'); let x0 = null, t0 = 0, movio = false;
    vid.addEventListener('pointerdown', e => {
      if (modoAct !== 'video' || !vid.duration) return;
      x0 = e.clientX; t0 = vid.currentTime; movio = false; vid.pause(); vid.setPointerCapture(e.pointerId);
    });
    vid.addEventListener('pointermove', e => {
      if (x0 === null) return;
      const d = vid.duration, dx = e.clientX - x0; if (Math.abs(dx) > 3) movio = true;
      vid.currentTime = ((t0 - dx / vid.clientWidth * d * .9) % d + d) % d;
    });
    const suelta = () => { if (x0 === null) return; x0 = null; if (!movio) vid.paused ? vid.play().catch(() => {}) : vid.pause(); else vid.play().catch(() => {}); };
    vid.addEventListener('pointerup', suelta); vid.addEventListener('pointercancel', suelta);
  })();
  function pintarFicha() {
    const p = sel.p;
    $('#mColores').innerHTML = p.colores.map((c, k) => `<button type="button" class="color ${k === sel.ci ? 'sel' : ''}${!pronto(p) && colorAgotado(p, k) ? ' agotado' : ''}" data-c="${k}"${!pronto(p) && colorAgotado(p, k) ? ' title="Sin stock"' : ''}><i style="background:${esc(c.arriba)}"></i>${esc(c.nombre)}</button>`).join('');
    $('#mColorNombre').textContent = p.colores[sel.ci].nombre;
    if (sel.talle && stockDe(p, sel.ci, sel.talle) <= 0) sel.talle = null;   // al cambiar de color
    $$('#mTalles button').forEach(b => {
      const sin = stockDe(p, sel.ci, b.dataset.t) <= 0;
      b.classList.toggle('sel', b.dataset.t === sel.talle); b.classList.toggle('agotado', sin);
      b.setAttribute('aria-disabled', sin); b.title = sin ? 'Sin stock' : '';
      const n = stockDe(p, sel.ci, b.dataset.t);
      b.innerHTML = esc(b.dataset.t) + (n === Infinity ? '' : `<small>${sin ? 'sin stock' : 'quedan ' + n}</small>`);
    });
    const max = sel.talle ? libre(p, sel.ci, sel.talle) : Infinity;
    sel.cant = Math.max(1, Math.min(sel.cant, max === Infinity ? 20 : Math.max(1, max)));
    $('#mCant').textContent = sel.cant;
    $('#mas').disabled = sel.cant >= Math.min(20, max); $('#menos').disabled = sel.cant <= 1;
    const m = $('#mStock'), st = sel.talle ? stockDe(p, sel.ci, sel.talle) : null;
    let txt = '', cls = '';
    if (colorAgotado(p, sel.ci)) { txt = 'Sin stock en este color por ahora. Consultanos por WhatsApp.'; cls = 'sin'; }
    else if (st !== null && st !== Infinity) {
      if (max <= 0) { txt = 'Ya tenés en el carrito todas las que quedan de este talle.'; cls = 'sin'; }
      else if (st <= POCO) { txt = st === 1 ? '¡Queda 1 sola!' : `¡Quedan ${st}!`; cls = 'poco'; }
      else txt = 'Hay stock: ' + unid(st);
    }
    else if (st === null && totalColor(p, sel.ci) !== Infinity) txt = 'Stock en este color: ' + unid(totalColor(p, sel.ci)) + '. Elegí tu talle.';
    if (!colorAgotado(p, sel.ci) && totalColor(p, sel.ci) === 1 && !(sel.talle && max <= 0)) { txt = '¡Última unidad!'; cls = 'ultima'; }
    m.textContent = txt; m.className = 'stock-msj ' + cls;
    const ag = $('#agregar'), bloquea = colorAgotado(p, sel.ci) || (sel.talle && max <= 0);
    ag.disabled = !!bloquea; ag.textContent = colorAgotado(p, sel.ci) ? 'Sin stock' : 'Agregar al carrito';
    if (pronto(p)) { m.textContent = 'Muy pronto a la venta. Consultanos por WhatsApp.'; m.className = 'stock-msj'; ag.disabled = true; ag.textContent = 'Muy pronto'; $('#mas').disabled = true; }
  }
  function cerrar() { $('#visorVideo').pause(); $('#modal').hidden = true; document.body.style.overflow = ''; if (visor) visor.cerrar(); }
  $('#cerrarModal').onclick = cerrar;
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') cerrar(); });
  $('#mColores').addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (!b) return; sel.ci = +b.dataset.c; pintarFicha();
    botonesModo();
    if (!disponible(modoAct)) modoVisor(modoInicial());
    else if (modoAct === 'percha' || modoAct === 'desfile') visor.color(sel.p, sel.ci);
    else modoVisor(modoAct);
  });
  $('#mTalles').addEventListener('click', e => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    if (stockDe(sel.p, sel.ci, b.dataset.t) <= 0) { aviso('Ese talle no tiene stock en este color'); return; }
    sel.talle = b.dataset.t; pintarFicha();
  });
  $('#menos').onclick = () => { sel.cant = Math.max(1, sel.cant - 1); pintarFicha(); };
  $('#mas').onclick = () => {
    const max = sel.talle ? libre(sel.p, sel.ci, sel.talle) : 20;
    if (sel.cant >= max) { aviso(`Hay ${stockDe(sel.p, sel.ci, sel.talle)} de este talle`); return; }
    sel.cant = Math.min(20, sel.cant + 1); pintarFicha();
  };
  $$('.modos button').forEach(b => b.onclick = () => modoVisor(b.dataset.modo));
  $('#agregar').onclick = () => {
    if (!sel.talle) { aviso('Elegí un talle'); return; }
    const hay = libre(sel.p, sel.ci, sel.talle);
    if (hay <= 0) { aviso('No queda más stock de este talle'); return; }
    if (sel.cant > hay) sel.cant = hay;
    const ya = carrito.find(x => x.id === sel.p.id && x.ci === sel.ci && x.talle === sel.talle);
    if (ya) ya.cant += sel.cant; else carrito.push({ id: sel.p.id, ci: sel.ci, talle: sel.talle, cant: sel.cant });
    guardar(); aviso('Agregado al carrito'); cerrar();
  };
  $('#consultar').onclick = () => {
    const c = sel.p.colores[sel.ci];
    whatsapp(`¡Hola ${CFG.marca}! Quiero consultar por ${seccionDe(sel.p) === 'hombre' ? 'la' : 'el'} ${sel.p.nombre} en color ${c.nombre}${sel.talle ? ', talle ' + sel.talle : ''}.`);
  };

  /* ---------- carrito ---------- */
  let carrito = [];
  try { carrito = JSON.parse(localStorage.getItem('vibra-carrito') || '[]').filter(x => P.some(p => p.id === x.id && !pronto(p))); } catch (e) { carrito = []; }
  function guardar() { try { localStorage.setItem('vibra-carrito', JSON.stringify(carrito)); } catch (e) {} pintarCarrito(); }
  const prod = id => P.find(p => p.id === id);
  let pintarCarrito = function () {
    const n = carrito.reduce((a, x) => a + x.cant, 0); $('#cuentaCarrito').textContent = n;
    $('#items').innerHTML = carrito.length ? carrito.map((x, k) => {
      const p = prod(x.id), c = p.colores[x.ci] || p.colores[0];
      return `<div class="item"><img alt="" src="${esc(imagen(p, x.ci))}"><div><b>${esc(p.nombre)}</b><small>${esc(c.nombre)} · talle ${esc(x.talle)}</small><small>${plata(p.precio * x.cant)}</small></div>
        <div class="q"><button type="button" data-k="${k}" data-d="-1" aria-label="Menos">−</button><span>${x.cant}</span><button type="button" data-k="${k}" data-d="1" aria-label="Más"${libre(p, x.ci, x.talle) <= 0 ? ' disabled title="No hay más stock"' : ''}>+</button></div></div>`;
    }).join('') : '<p class="vacio-txt">Todavía no agregaste nada. Tocá un maniquí o una prenda del catálogo.</p>';
    $('#total').textContent = plata(carrito.reduce((a, x) => a + prod(x.id).precio * x.cant, 0));
  }
  $('#items').addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return; const x = carrito[+b.dataset.k];
    if (+b.dataset.d > 0 && libre(prod(x.id), x.ci, x.talle) <= 0) { aviso('No hay más stock de ese talle'); return; }
    x.cant += +b.dataset.d; if (x.cant < 1) carrito.splice(+b.dataset.k, 1); guardar();
  });
  function verCarrito(v) { $('#carrito').hidden = !v; $('#velo').hidden = !v; if (v) $('#cerrarCarrito').focus(); }
  $('#abrirCarrito').onclick = () => verCarrito(true);
  $('#cerrarCarrito').onclick = () => verCarrito(false);
  $('#velo').onclick = () => verCarrito(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#modal').hidden) cerrar(); verCarrito(false); } });
  /* ---------- datos de la clienta y envío ---------- */
  const CAMPOS = { nombre: '#cNombre', dni: '#cDni', tel: '#cTel', entrega: '#cEntrega', prov: '#cProv', ciudad: '#cCiudad', cp: '#cCP', sucursal: '#cSucursal', dir: '#cDir' };
  const ENVIO = { retiro: 0, mendoza: Number(CFG.envioMendoza) || 0, sucursal: Number(CFG.envioSucursal) || 0, otra: Number(CFG.envioOtraProvincia) || 0 };
  const NOMBRE_ENTREGA = { retiro: 'Retiro', mendoza: 'Envío en Mendoza', sucursal: 'Correo Argentino: retiro en sucursal', otra: 'Correo Argentino: envío a domicilio' };
  $$('#cEntrega option').forEach(o => { const c = ENVIO[o.value]; if (o.value !== 'retiro') o.textContent = NOMBRE_ENTREGA[o.value] + ' · ' + (c ? plata(c) : 'costo a coordinar'); });
  try {
    const g = JSON.parse(localStorage.getItem('vibra-cliente') || '{}');
    if (!g.nombre) g.nombre = localStorage.getItem('vibra-nombre') || '';
    Object.entries(CAMPOS).forEach(([k, sel]) => { if (g[k]) $(sel).value = g[k]; });
  } catch (e) {}
  if (!$('#cEntrega').value) $('#cEntrega').value = 'retiro';
  const datos = () => { const d = {}; Object.entries(CAMPOS).forEach(([k, sel]) => d[k] = $(sel).value.trim()); return d; };
  const conEnvio = () => $('#cEntrega').value !== 'retiro';
  const costoEnvio = () => ENVIO[$('#cEntrega').value] || 0;
  function pintarEntrega() {
    const v = $('#cEntrega').value, prov = $('#cProv');
    $('#cDireccion').hidden = !conEnvio();
    if (v === 'mendoza') { prov.value = 'Mendoza'; prov.readOnly = true; }
    else prov.readOnly = false;
    $('#lSucursal').hidden = v !== 'sucursal'; $('#lDir').hidden = v === 'sucursal';
    const nota = $('#notaEnvio'); nota.hidden = v !== 'otra' && v !== 'sucursal';
    const cEnv = ENVIO[v] || 0;
    nota.textContent = (cEnv ? `El envío por Correo Argentino cuesta ${plata(cEnv)} para paquetes de hasta 1 kg. Si el paquete pesa más, la diferencia la coordinamos por WhatsApp.`
      : 'El envío por Correo Argentino lo paga quien compra: el costo depende de tu código postal y te lo pasamos por WhatsApp antes de despachar. Acá pagás solo los productos.')
      + (v === 'sucursal' ? ' Escribí la sucursal de Correo Argentino donde querés retirar.' : '');
  }
  function guardarDatos() { try { localStorage.setItem('vibra-cliente', JSON.stringify(datos())); } catch (e) {} }
  $('#cEntrega').addEventListener('change', () => { pintarEntrega(); guardarDatos(); pintarCarrito(); });
  $('.carrito-pie').addEventListener('input', e => { if (e.target.matches('input')) { e.target.classList.remove('falta'); guardarDatos(); } });
  pintarEntrega();
  /* revisa que estén los datos para el envío antes de pagar */
  function validar() {
    const v = $('#cEntrega').value, req = ['#cNombre', '#cDni', '#cTel'].concat(v === 'sucursal' ? ['#cProv', '#cCiudad', '#cSucursal'] : conEnvio() ? ['#cProv', '#cCiudad', '#cCP', '#cDir'] : []);
    const faltan = req.filter(sel => !$(sel).value.trim());
    $$('.carrito-pie input').forEach(i => i.classList.toggle('falta', faltan.includes('#' + i.id)));
    if (faltan.length) { $(faltan[0]).focus(); aviso('Completá tus datos para el envío'); return false; }
    return true;
  }
  function datosTxt(d) {
    d = d || datos();
    let m = `\n\nNombre: ${d.nombre || '-'}\nDNI: ${d.dni || '-'}\nTeléfono: ${d.tel || '-'}\nEntrega: ${NOMBRE_ENTREGA[d.entrega] || d.entrega}`;
    if (d.entrega === 'sucursal') m += ` (${ENVIO.sucursal ? plata(ENVIO.sucursal) : 'costo a coordinar'})\nSucursal: ${d.sucursal || '-'}, ${d.ciudad || '-'}, ${d.prov || '-'}${d.cp ? ` (CP ${d.cp})` : ''}`;
    else if (d.entrega && d.entrega !== 'retiro') m += ` (${ENVIO[d.entrega] ? plata(ENVIO[d.entrega]) : 'costo a coordinar'})\nDirección: ${d.dir || '-'}, ${d.ciudad || '-'}, ${d.prov || '-'} (CP ${d.cp || '-'})`;
    return m;
  }
  const lineasPedido = c => c.map(x => { const p = prod(x.id), cc = p.colores[x.ci] || p.colores[0]; return `• ${x.cant} × ${p.nombre} (${cc.nombre}, talle ${x.talle}) ${plata(p.precio * x.cant)}`; }).join('\n');
  const totalDe = c => c.reduce((a, x) => a + (prod(x.id) ? prod(x.id).precio * x.cant : 0), 0);
  $('#enviarPedido').onclick = () => {
    if (!carrito.length) { aviso('El carrito está vacío'); return; }
    const sub = totalDe(carrito), env = costoEnvio();
    whatsapp(`¡Hola ${CFG.marca}! Tengo una consulta sobre este pedido:\n${lineasPedido(carrito)}\nProductos: ${plata(sub)}\nEnvío: ${env ? plata(env) : (conEnvio() ? 'a coordinar' : 'retiro')}\nTotal: ${plata(sub + env)}${datosTxt()}`);
  };

  /* ---------- pagos: Mercado Pago y transferencia ---------- */
  const dto = Number(CFG.descuentoTransferencia) > 0 ? Number(CFG.descuentoTransferencia) : 0;
  const conDto = n => Math.round(n * (1 - dto / 100) / 10) * 10;
  const CUOTAS = Number(CFG.cuotasSinInteres) > 1 ? Math.min(12, Math.floor(Number(CFG.cuotasSinInteres))) : 1;
  const ALIAS = String(CFG.aliasTransferencia || '').trim();
  let trfAbierto = false;
  function pintarPagos() {
    const sub = totalDe(carrito), env = sub ? costoEnvio() : 0, tot = sub + env, trf = conDto(sub) + env;
    $('#subtotal').textContent = plata(sub);
    $('#envioCosto').textContent = !conEnvio() ? 'Retiro sin cargo' : (env ? plata(env) : 'A coordinar');
    $('#total').textContent = plata(tot);
    $('#cuotasTxt').textContent = 'Dinero en cuenta, débito o crédito' + (CUOTAS > 1 && tot ? ` · hasta ${CUOTAS} cuotas sin interés de ${plata(Math.ceil(tot / CUOTAS))}` : '');
    const vt = $('#verTrf'); vt.setAttribute('aria-expanded', trfAbierto);
    vt.innerHTML = 'Pagar por transferencia' + (dto ? ` <b>${dto}% off</b> ${plata(trf)}` : '');
    const box = $('#trfBox'); box.hidden = !trfAbierto;
    if (!trfAbierto) return;
    let h = `<span>Transferí</span><div class="monto">${plata(trf)}${dto ? `<small>${plata(tot)}</small>` : ''}</div>`;
    if (dto && env) h += `<small>El ${dto}% de descuento es sobre los productos; el envío (${plata(env)}) va aparte.</small>`;
    if (ALIAS) {
      h += `<div class="ali">Alias <code>${esc(ALIAS)}</code><button class="copiar" type="button" data-copiar="${esc(ALIAS)}">Copiar alias</button></div>`;
      if (CFG.titularTransferencia || CFG.billetera) h += `<small>${CFG.titularTransferencia ? 'A nombre de ' + esc(CFG.titularTransferencia) : ''}${CFG.titularTransferencia && CFG.billetera ? ' · ' : ''}${CFG.billetera ? esc(CFG.billetera) : ''}</small>`;
    } else h += `<small>Mandanos el pedido y te pasamos el alias por WhatsApp.</small>`;
    h += `<button class="btn primario" type="button" id="enviarTrf">Enviar pedido por WhatsApp</button>`;
    h += `<small>Después mandanos el comprobante por el mismo chat. Si algo se agotó, te avisamos y te devolvemos esa parte.</small>`;
    box.innerHTML = h;
  }
  const pintarCarritoBase = pintarCarrito;
  pintarCarrito = function () { pintarCarritoBase(); pintarPagos(); };
  $('#verTrf').onclick = () => {
    if (!carrito.length) { aviso('El carrito está vacío'); return; }
    trfAbierto = !trfAbierto; pintarPagos(); if (trfAbierto) $('#trfBox').scrollIntoView({ block: 'nearest' });
  };
  $('#trfBox').addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.copiar) { const v = t.dataset.copiar; (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => { t.textContent = '¡Copiado!'; }).catch(() => { t.textContent = v; }); return; }
    if (t.id === 'enviarTrf') {
      if (!validar()) return;
      const sub = totalDe(carrito), env = costoEnvio();
      let m = `¡Hola ${CFG.marca}! Quiero hacer este pedido y pagar por transferencia:\n${lineasPedido(carrito)}\nProductos: ${plata(sub)}`;
      if (dto) m += ` (con ${dto}% off: ${plata(conDto(sub))})`;
      m += `\nEnvío: ${env ? plata(env) : (conEnvio() ? 'a coordinar' : 'retiro')}\nTotal a transferir: ${plata(conDto(sub) + env)}`;
      m += datosTxt();
      m += ALIAS ? `\n\nTransfiero al alias ${ALIAS} y te mando el comprobante por acá.` : `\n\n¿Me pasás el alias para transferir?`;
      whatsapp(m);
    }
  });
  async function pagarMP(btn) {
    if (!carrito.length) { aviso('El carrito está vacío'); return; }
    if (!validar()) return;
    const api = String(CFG.apiPago || '').trim();
    if (!api) {
      if (CFG.mercadoPagoLink) { abrirLink(CFG.mercadoPagoLink); return; }
      aviso('El pago con Mercado Pago se activa cuando publiquemos la tienda. Por ahora, mandanos el pedido por WhatsApp.'); return;
    }
    const txt = btn.querySelector('span');
    btn.setAttribute('aria-busy', 'true'); txt.textContent = 'Abriendo Mercado Pago…';
    try {
      const items = carrito.map(x => { const p = prod(x.id), cc = p.colores[x.ci] || p.colores[0]; return { nombre: p.nombre, detalle: `${cc.nombre}, talle ${x.talle}`, cantidad: x.cant }; });
      const r = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, envio: $('#cEntrega').value }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.url) throw Object.assign(new Error(d.error || ''), { deServidor: true });
      try { localStorage.setItem('vibra-pago-mp', JSON.stringify({ carrito, datos: datos(), envio: costoEnvio() })); } catch (e) {}
      location.href = d.url;
    } catch (err) {
      btn.removeAttribute('aria-busy'); txt.textContent = 'Pagar con Mercado Pago';
      aviso(err.deServidor && err.message ? err.message : 'No pudimos abrir Mercado Pago. Probá de nuevo o mandanos el pedido por WhatsApp.');
    }
  }
  $('#pagarMP').onclick = e => pagarMP(e.currentTarget);
  pintarPagos();

  /* vuelta desde Mercado Pago (?pago=ok | pendiente | error) */
  function vueltaMP() {
    const qs = new URLSearchParams(location.search), vuelta = qs.get('pago');
    if (!vuelta) return;
    const nro = qs.get('payment_id') || qs.get('collection_id') || '';
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
    let g = null; try { g = JSON.parse(localStorage.getItem('vibra-pago-mp') || 'null'); } catch (e) {}
    const c = (g && g.carrito) || carrito, ok = vuelta === 'ok', pend = vuelta === 'pendiente';
    $('#docTitulo').textContent = ok ? '¡Gracias por tu compra!' : pend ? 'Tu pago quedó pendiente' : 'El pago no se completó';
    $('#docTexto').innerHTML = '<p>' + (ok ? 'Tu pago se aprobó. Mandanos un WhatsApp para coordinar el envío o el retiro.'
      : pend ? 'Mercado Pago nos avisa apenas se acredite. Mandanos un WhatsApp para coordinar la entrega.'
      : 'No se te cobró nada. Tu carrito sigue guardado: podés intentarlo de nuevo o pagar por transferencia.') + '</p>';
    const b = $('#docBoton');
    if (ok || pend) {
      b.hidden = false; b.textContent = 'Avisar por WhatsApp';
      const lineas = lineasPedido(c.filter(x => prod(x.id)));
      b.onclick = () => whatsapp(`¡Hola ${CFG.marca}! ${ok ? 'Ya pagué' : 'Hice el pago'} con Mercado Pago${nro ? ` (operación N° ${nro})` : ''}${ok ? '' : ', quedó pendiente'}.${lineas ? `\n${lineas}\nTotal: ${plata(totalDe(c) + ((g && g.envio) || 0))}` : ''}${g && g.datos ? datosTxt(g.datos) : ''}\n\n¿Coordinamos la entrega?`);
      carrito = []; guardar();
      try { localStorage.removeItem('vibra-pago-mp'); } catch (e) {}
    } else { b.hidden = false; b.textContent = 'Volver al carrito'; b.onclick = () => { $('#doc').hidden = true; verCarrito(true); }; }
    $('#doc').hidden = false;
  }

  /* ---------- políticas (se abren con #politica-...) ---------- */
  const POL = window.POLITICAS || {};
  function verDoc() {
    const k = location.hash.slice(1), d = POL[k];
    if (!d) { $('#doc').hidden = true; return; }
    $('#docTitulo').textContent = d.titulo;
    $('#docTexto').innerHTML = d.texto.map(t => t.startsWith('## ') ? '<h3>' + esc(rell(t.slice(3))) + '</h3>' : '<p>' + esc(rell(t)) + '</p>').join('');
    const b = $('#docBoton'); b.hidden = !d.boton; b.textContent = d.boton || '';
    b.onclick = () => whatsapp(`Hola ${CFG.marca}, quiero arrepentirme de mi compra (botón de arrepentimiento). Mi nombre es: `);
    $('#doc').hidden = false; $('#cerrarDoc').focus();
  }
  function cerrarDoc() { $('#doc').hidden = true; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; } }
  $('#cerrarDoc').onclick = cerrarDoc;
  $('#doc').addEventListener('click', e => { if (e.target.id === 'doc') cerrarDoc(); });
  addEventListener('hashchange', verDoc); verDoc();
  vueltaMP();
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#doc').hidden) cerrarDoc(); });
  $('#waFlotante').onclick = () => whatsapp(`¡Hola ${CFG.marca}! Tengo una consulta.`);
  const op = $('#opinar'); if (op) op.onclick = () => whatsapp(`¡Hola ${CFG.marca}! Quiero dejar mi opinión: `);

  /* ---------- 3D ---------- */
  let show = null;
  if (D3) {
    try { visor = D3.Visor($('#visor')); } catch (e) { visor = null; }
    try { show = D3.Showroom($('#showroom'), $('#etiquetas'), abrir); } catch (e) { show = null; }
  }
  if (!show) { $('#sin3d').classList.add('ver'); $('#pista2').textContent = 'Mirá los conjuntos en el catálogo'; }
  ajustarCarrito(); verSeccion(); guardar(); if (/^#hombre/.test(location.hash)) setTimeout(() => $('#catalogo').scrollIntoView(), 0); stockDePlanilla();

  /* ---------- entrada: la persiana sube y entramos al local ---------- */
  const entrada = $('#entrada'), fach = $('#fachada'), pers = $('#persiana');
  function origen() {
    const prev = fach.style.transform; fach.style.transform = 'none';
    const h = $('#hueco').getBoundingClientRect(), f = fach.getBoundingClientRect();
    fach.style.transformOrigin = `${h.left - f.left + h.width / 2}px ${h.top - f.top + h.height / 2}px`;
    /* la pared de los costados no tapa la puerta: así, al subir la persiana, se ve el local adentro */
    const pa = $('.fach-pared'), mr = $('.fach-marco').getBoundingClientRect(), l = mr.left - f.left + 3, r = mr.right - f.left - 3;
    pa.style.webkitMaskImage = pa.style.maskImage = `linear-gradient(90deg,#000 ${l}px,transparent ${l}px,transparent ${r}px,#000 ${r}px)`;
    fach.style.transform = prev;
  }
  function alScroll() {
    const total = entrada.offsetHeight - innerHeight;
    const p = clamp(-entrada.getBoundingClientRect().top / (total * .78));
    const sube = clamp((p - .04) / .42), zoom = clamp((p - .5) / .45), ez = zoom * zoom * (3 - 2 * zoom);
    pers.style.transform = `translateY(${-sube * 101}%)`;
    fach.style.transform = `scale(${1 + ez * ez * 7})`;
    fach.style.opacity = zoom > .65 ? 1 - (zoom - .65) / .35 : 1;
    fach.classList.toggle('fuera', zoom > .9);
    $('#pista').style.opacity = p > .03 ? 0 : 1;
    $('#pista2').style.opacity = p > .97 ? 1 : 0;
    if (show) show.setIntro(p);
  }
  addEventListener('scroll', alScroll, { passive: true });
  addEventListener('resize', () => { origen(); alScroll(); });
  origen(); alScroll();
  if (document.fonts) document.fonts.ready.then(origen);
  $('.fach-img').addEventListener('load', origen);
  /* estira el borde de la foto del frente para que la pared ocupe todo el ancho */
  function paredes() {
    const im = $('.fach-img'); if (!im.naturalWidth) return;
    const tira = x => { try {
      const c = document.createElement('canvas'); c.width = 1; c.height = im.naturalHeight;
      c.getContext('2d').drawImage(im, x, 0, 40, im.naturalHeight, 0, 0, 1, im.naturalHeight); return `url(${c.toDataURL()})`;
    } catch (e) { return 'none'; } };
    const m = $('.fach-pared');
    m.style.setProperty('--paredIzq', tira(2)); m.style.setProperty('--paredDer', tira(im.naturalWidth - 42));
  }
  if ($('.fach-img').complete) paredes(); $('.fach-img').addEventListener('load', paredes);
})();
