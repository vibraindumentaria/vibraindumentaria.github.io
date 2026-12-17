/* =====================================================================
   ESCENAS 3D (three.js): showroom con maniquíes y visor del conjunto.
   No hace falta tocar este archivo para cambiar productos o colores:
   todo sale de js/config.js.
   ===================================================================== */
(function () {
  'use strict';
  if (!window.THREE) { window.VIBRA3D = null; return; }
  const T = THREE;
  const CFG = window.TIENDA;
  const C = CFG.colores;
  const PI = Math.PI;
  const col = h => new T.Color(h);

  /* ---------- dibujo del logo en canvas (para texturas) ---------- */
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function icono(ctx, x, y, s) {
    const k = s / 300; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = C.rosa; ctx.beginPath(); ctx.arc(150, 150, 145, 0, PI * 2); ctx.fill();
    ctx.strokeStyle = C.marino; ctx.lineWidth = 22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(80, 76); ctx.lineTo(150, 224); ctx.stroke();
    const ang = Math.atan2(130, -67);
    ctx.fillStyle = '#fff';
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, px = 219 - 67 * t, py = 94 + 128 * t, o = (i % 2 ? 6 : -6);
      ctx.save(); ctx.translate(px + 0.89 * o, py + 0.46 * o); ctx.rotate(ang); ctx.fillRect(-4, -6, 8, 12); ctx.restore();
    }
    ctx.fillStyle = C.marino; rr(ctx, 205, 36, 28, 52, 14); ctx.fill();
    ctx.fillStyle = C.rosa; ctx.beginPath(); ctx.arc(219, 55, 6.5, 0, PI * 2); ctx.fill();
    ctx.restore();
  }
  function texturaCartel() {
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 460;
    const tx = new T.CanvasTexture(cv); tx.encoding = T.sRGBEncoding;
    const pintar = () => {
      const c = cv.getContext('2d'); c.clearRect(0, 0, 1024, 460);
      icono(c, 30, 70, 300);
      c.fillStyle = C.crema; c.font = '400 210px Yellowtail, cursive'; c.textBaseline = 'alphabetic';
      c.fillText(CFG.marca, 365, 285);
      c.fillStyle = C.rosa; c.font = '600 34px Inter, sans-serif';
      c.fillText(CFG.bajada.toUpperCase().split('').join(String.fromCharCode(8202)), 380, 365);
      tx.needsUpdate = true;
    };
    pintar();
    if (document.fonts) document.fonts.load('100px Yellowtail').then(pintar).catch(() => {});
    return tx;
  }
  let _texIcono;
  function texturaIcono() {
    if (_texIcono) return _texIcono;
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    icono(cv.getContext('2d'), 0, 0, 256);
    _texIcono = new T.CanvasTexture(cv); _texIcono.encoding = T.sRGBEncoding; return _texIcono;
  }
  function texturaRadial(color) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const c = cv.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(cv);
  }

  /* ---------- el conjunto (persona invisible o maniquí) ---------- */
  const tela = h => new T.MeshStandardMaterial({ color: col(h), roughness: .9, side: T.DoubleSide });
  function malla(padre, geo, mat, x, y, z) {
    const m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = true; m.receiveShadow = true; padre.add(m); return m;
  }
  const cil = (rt, rb, h, abierto) => new T.CylinderGeometry(rt, rb, h, 28, 1, !!abierto);
  const aro = (r, t) => { const g = new T.TorusGeometry(r, t, 8, 36); g.rotateX(PI / 2); return g; };

  function armarConjunto(p, ci, maniqui) {
    const c = p.colores[ci] || p.colores[0];
    const mA = tela(c.arriba), mB = tela(c.abajo);
    const mF = c.franja ? new T.MeshStandardMaterial({ color: col(c.franja), roughness: .8 }) : null;
    const piel = maniqui ? new T.MeshStandardMaterial({ color: 0xf6f2ef, roughness: .3, metalness: .05 }) : null;
    const zapa = new T.MeshStandardMaterial({ color: 0xfbf7f2, roughness: .6 });
    const suela = new T.MeshStandardMaterial({ color: 0xe6e3de, roughness: .6 });
    const g = new T.Group(), piernas = [], brazos = [];

    /* abajo */
    const corto = p.abajo === 'short', jog = p.abajo === 'jogger', ancho = p.abajo === 'ancho', conPant = p.abajo !== 'ninguno';
    const cad = new T.Group(); cad.scale.z = .74; g.add(cad);
    if (conPant) {
      malla(cad, aro(.168, .026), mB, 0, 1.0, 0);
      malla(cad, cil(.168, .19, .2, true), mB, 0, .9, 0);
    }
    if (piel) malla(cad, cil(.16, .175, .2), piel, 0, .9, 0);
    [-1, 1].forEach(s => {
      const pv = new T.Group(); pv.position.set(s * .095, .82, 0); g.add(pv); piernas.push(pv);
      const largo = corto ? .24 : (ancho ? .78 : .8), rb = jog ? .058 : (corto ? .108 : (ancho ? .13 : .09));
      if (conPant) {
      malla(pv, cil(.1, rb, largo, true), mB, 0, -largo / 2, 0);
      if (jog) malla(pv, aro(.058, .02), mB, 0, -largo + .01, 0);
      }
      if (mF && conPant) {
        const f = malla(pv, new T.BoxGeometry(.016, largo, .014), mF, s * ((.1 + rb) / 2 + .003), -largo / 2, 0);
        f.rotation.z = -s * Math.atan((.1 - rb) / largo);
      }
      if (piel) { malla(pv, cil(.06, .04, .78), piel, 0, -.39, 0); }
      malla(pv, new T.BoxGeometry(.095, .06, .23), zapa, 0, -.78, .045);
      malla(pv, new T.BoxGeometry(.1, .022, .24), suela, 0, -.81, .045);
    });

    /* arriba */
    const tipo = p.arriba, tor = new T.Group(); tor.scale.z = .72; g.add(tor);
    if (piel) {
      malla(tor, cil(.17, .15, .6), piel, 0, 1.2, 0);
      malla(g, cil(.045, .05, .14), piel, 0, 1.57, 0);
      const cab = malla(g, new T.SphereGeometry(.1, 24, 18), piel, 0, 1.72, 0); cab.scale.set(.85, 1.1, .95);
    }
    let rSup = .2, yPecho = 1.32;
    if (tipo === 'ninguno') {
      /* solo parte de abajo */
    } else if (tipo === 'top') {
      rSup = .168;
      malla(tor, cil(.17, .165, .26, true), mA, 0, 1.26, 0);
      malla(tor, aro(.165, .018), mA, 0, 1.13, 0);
      [-1, 1].forEach(s => [-1, 1].forEach(z => {
        const b = malla(tor, new T.BoxGeometry(.04, .2, .02), mA, s * .09, 1.46, z * .13); b.rotation.x = -z * .25;
      }));
    } else {
      const polo = tipo === 'polo', bajo = tipo === 'remera' ? .86 : (polo ? 1.08 : .92), alto = 1.47, h = alto - bajo;
      malla(tor, cil(.2, tipo === 'remera' ? .205 : (polo ? .185 : .19), h, true), mA, 0, bajo + h / 2, 0);
      malla(tor, cil(.075, .2, .07, true), mA, 0, 1.505, 0);
      if (tipo !== 'remera') malla(tor, aro(polo ? .185 : .19, polo ? .014 : .026), mA, 0, bajo, 0);
      if (polo) {
        const mC = c.cuello ? tela(c.cuello) : mA, mz = mF || mA;
        const cue = malla(g, cil(.085, .13, .07, true), mC, 0, 1.55, 0); cue.scale.z = .85;
        malla(tor, new T.BoxGeometry(.012, .16, .02), mz, 0, 1.4, .2);
        if (mF) malla(tor, aro(.186, .008), mF, 0, bajo + .02, 0);
      } else if (tipo === 'campera') {
        malla(g, cil(.085, .088, .09, true), mA, 0, 1.57, 0);
        const mz = mF || new T.MeshStandardMaterial({ color: col(C.bordo) });
        malla(tor, new T.BoxGeometry(.014, h + .02, .02), mz, 0, bajo + h / 2, .199);
        malla(g, new T.BoxGeometry(.026, .05, .012), mz, 0, 1.52, .095);
      } else {
        malla(g, aro(.074, .016), mA, 0, 1.535, 0);
      }
      [-1, 1].forEach(s => {
        const pv = new T.Group(); pv.position.set(s * .215, 1.45, 0); pv.rotation.z = s * .12; g.add(pv); brazos.push(pv);
        const corta = tipo === 'remera' || tipo === 'polo', largo = corta ? .22 : .57;
        malla(pv, cil(.078, corta ? .085 : .055, largo, true), mA, 0, -largo / 2, 0);
        if (!corta) malla(pv, aro(.055, .018), mA, 0, -largo + .01, 0);
        if (mF) malla(pv, new T.BoxGeometry(.016, largo, .014), mF, s * (corta ? .08 : .068), -largo / 2, 0);
        if (piel) { malla(pv, cil(.045, .034, .6), piel, 0, -.3, 0); malla(pv, new T.SphereGeometry(.042, 12, 10), piel, 0, -.63, 0); }
      });
    }
    if (!piel && tipo === 'top') { /* espacio vacío entre top y pantalón: efecto persona invisible */ }
    if (!brazos.length) {
      if (piel) [-1, 1].forEach(s => {
        const pv = new T.Group(); pv.position.set(s * .2, 1.45, 0); pv.rotation.z = s * .1; g.add(pv); brazos.push(pv);
        malla(pv, cil(.045, .034, .6), piel, 0, -.3, 0); malla(pv, new T.SphereGeometry(.042, 12, 10), piel, 0, -.63, 0);
      });
    }
    return { g, piernas, brazos };
  }
  function caminar(o, t) {
    o.piernas.forEach((p, i) => { p.rotation.x = Math.sin(t + i * PI) * .42; });
    o.brazos.forEach((b, i) => { b.rotation.x = -Math.sin(t + i * PI) * .32; });
    o.g.position.y = Math.abs(Math.cos(t)) * .025;
  }
  function quieto(o) {
    o.piernas.forEach(p => p.rotation.x = 0); o.brazos.forEach(b => b.rotation.x = 0); o.g.position.y = 0;
  }
  function liberar(obj) {
    obj.traverse(m => {
      if (m.geometry) m.geometry.dispose();
      if (m.material) [].concat(m.material).forEach(x => x.dispose());
    });
  }
  function renderer(canvas, alpha) {
    const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: !!alpha });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    return r;
  }
  const sinMov = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- panel con la foto real del producto ---------- */
  const cargador = new T.TextureLoader();
  let _texDorso;
  function texturaDorso() {
    if (_texDorso) return _texDorso;
    const cv = document.createElement('canvas'); cv.width = 384; cv.height = 512;
    const c = cv.getContext('2d'); c.fillStyle = C.marino; c.fillRect(0, 0, 384, 512);
    icono(c, 92, 100, 200);
    c.fillStyle = C.crema; c.font = '400 92px Yellowtail, cursive'; c.textAlign = 'center'; c.fillText(CFG.marca, 192, 420);
    _texDorso = new T.CanvasTexture(cv); _texDorso.encoding = T.sRGBEncoding; return _texDorso;
  }
  function panelFoto(url, video) {
    const g = new T.Group(), alto = 1.75, y0 = .42;
    const mFrente = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const frente = new T.Mesh(new T.PlaneGeometry(1, 1), mFrente);
    const dorso = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: texturaDorso(), toneMapped: false }));
    dorso.rotation.y = PI;
    const marco = new T.Mesh(new T.BoxGeometry(1, 1, .04), new T.MeshStandardMaterial({ color: col(C.crema), roughness: .5 }));
    marco.castShadow = true;
    const poste = new T.Mesh(cil(.025, .025, y0), new T.MeshStandardMaterial({ color: col(C.crema), metalness: .6, roughness: .3 }));
    poste.position.y = .16 + y0 / 2 - .08;
    g.add(poste, marco, frente, dorso);
    const ajustar = asp => {
      const an = alto * asp;
      frente.scale.set(an, alto, 1); dorso.scale.set(an, alto, 1); marco.scale.set(an + .08, alto + .08, 1);
      const yc = .16 + y0 + alto / 2;
      frente.position.set(0, yc, .022); dorso.position.set(0, yc, -.022); marco.position.set(0, yc, 0);
    };
    ajustar(.75);
    const ponerFoto = () => { if (url) cargador.load(url, tx => { tx.encoding = T.sRGBEncoding; mFrente.map = tx; mFrente.needsUpdate = true; ajustar(tx.image.width / tx.image.height); }); };
    if (video) {
      const v = document.createElement('video');
      v.src = video; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.autoplay = true; v.preload = 'auto';
      v.addEventListener('loadeddata', () => {
        const tx = new T.VideoTexture(v); tx.encoding = T.sRGBEncoding;
        mFrente.map = tx; mFrente.needsUpdate = true; ajustar(v.videoWidth / v.videoHeight);
      }, { once: true });
      v.addEventListener('error', ponerFoto, { once: true });
      const play = () => v.play().catch(() => {});
      play(); document.addEventListener('pointerdown', play, { once: true }); document.addEventListener('scroll', play, { once: true, passive: true });
    } else ponerFoto();
    return g;
  }

  /* Cartel "modelo recortada": foto de la modelo sin fondo (PNG/WebP con transparencia) parada sobre la base que gira.
     Se activa con cartel: "img/carteles/...webp" en el producto (config.js). */
  function panelRecorte(url) {
    const g = new T.Group(), alto = 1.95;
    const mat = new T.MeshBasicMaterial({ transparent: true, alphaTest: .4, side: T.DoubleSide, toneMapped: false, opacity: 0 });
    const plano = new T.Mesh(new T.PlaneGeometry(1, 1), mat);
    plano.castShadow = true; g.add(plano);
    cargador.load(url, tx => {
      tx.encoding = T.sRGBEncoding; mat.map = tx; mat.opacity = 1; mat.needsUpdate = true;
      plano.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: tx, alphaTest: .4 });
      const an = alto * tx.image.width / tx.image.height;
      plano.scale.set(an, alto, 1); plano.position.y = .16 + alto / 2;
    });
    return g;
  }

  /* =================== LOCAL REALISTA (interior del showroom) ===================
     Todo se dibuja acá con texturas generadas: piso de madera, paredes de yeso,
     techo con spots, percheros con ropa, estantes, espejo y plantas. */
  function ruido(c, w, h, n, a, tono) {
    for (let i = 0; i < n; i++) {
      c.fillStyle = `rgba(${tono},${Math.random() * a})`;
      c.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
  }
  function texPiso(R) {
    const S = 1024, cv = document.createElement('canvas'); cv.width = cv.height = S;
    const c = cv.getContext('2d'), filas = 8, alto = S / filas;
    for (let f = 0; f < filas; f++) {
      let x = -Math.random() * 500;
      while (x < S) {
        const largo = 380 + Math.random() * 420, l = 50 + Math.random() * 10, s = 26 + Math.random() * 10;
        c.fillStyle = `hsl(${28 + Math.random() * 6},${s}%,${l}%)`; c.fillRect(x, f * alto, largo, alto);
        for (let k = 0; k < 26; k++) {   // vetas de la madera
          const y0 = f * alto + Math.random() * alto, amp = 1 + Math.random() * 5, fr = .004 + Math.random() * .01;
          c.strokeStyle = `rgba(120,80,45,${.04 + Math.random() * .09})`; c.lineWidth = .6 + Math.random() * 1.6;
          c.beginPath();
          for (let xx = x; xx <= x + largo; xx += 12) { const yy = y0 + Math.sin(xx * fr + k) * amp; xx === x ? c.moveTo(xx, yy) : c.lineTo(xx, yy); }
          c.stroke();
        }
        if (Math.random() < .5) { // nudo suave
          const nx = x + Math.random() * largo, ny = f * alto + alto * (.3 + Math.random() * .4);
          const g = c.createRadialGradient(nx, ny, 0, nx, ny, 14); g.addColorStop(0, 'rgba(110,70,40,.35)'); g.addColorStop(1, 'rgba(110,70,40,0)');
          c.fillStyle = g; c.fillRect(nx - 16, ny - 16, 32, 32);
        }
        c.fillStyle = 'rgba(70,45,25,.55)'; c.fillRect(x, f * alto, 2, alto);   // junta de punta
        x += largo;
      }
      c.fillStyle = 'rgba(70,45,25,.5)'; c.fillRect(0, f * alto, S, 2);       // junta lateral
    }
    ruido(c, S, S, 9000, .05, '60,40,20');
    const tx = new T.CanvasTexture(cv); tx.encoding = T.sRGBEncoding; tx.wrapS = tx.wrapT = T.RepeatWrapping;
    tx.anisotropy = R.capabilities.getMaxAnisotropy(); return tx;
  }
  function texYeso(base, R) {
    const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S;
    const c = cv.getContext('2d'); c.fillStyle = base; c.fillRect(0, 0, S, S);
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * S, y = Math.random() * S, r = 40 + Math.random() * 120, g = c.createRadialGradient(x, y, 0, x, y, r);
      const o = Math.random() < .5 ? '255,255,255' : '0,0,0'; g.addColorStop(0, `rgba(${o},.035)`); g.addColorStop(1, `rgba(${o},0)`);
      c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ruido(c, S, S, 7000, .04, '0,0,0');
    const tx = new T.CanvasTexture(cv); tx.encoding = T.sRGBEncoding; tx.wrapS = tx.wrapT = T.RepeatWrapping;
    tx.anisotropy = R.capabilities.getMaxAnisotropy(); return tx;
  }
  function texAlfombra() {
    const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S;
    const c = cv.getContext('2d'); c.fillStyle = '#d9cbb6'; c.fillRect(0, 0, S, S);
    ruido(c, S, S, 30000, .09, '120,100,80');
    c.strokeStyle = 'rgba(190,150,140,.55)'; c.lineWidth = 10;
    [0.9, 0.78].forEach(k => { c.beginPath(); c.arc(S / 2, S / 2, S / 2 * k, 0, PI * 2); c.stroke(); });
    const tx = new T.CanvasTexture(cv); tx.encoding = T.sRGBEncoding; return tx;
  }
  /* luz ambiente "de estudio" para reflejos suaves y realistas */
  function ambienteLocal(R) {
    const s = new T.Scene(), caja = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ color: 0xbfb6ad, side: T.BackSide, roughness: 1 }));
    caja.scale.set(16, 6, 18); caja.position.y = 3; s.add(caja);
    s.add(new T.HemisphereLight(0xffffff, 0x8a7a6a, 1.2));
    const panel = (x, y, z, w, d, k) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ color: new T.Color(1, .93, .85).multiplyScalar(k), side: T.DoubleSide }));
      m.rotation.x = PI / 2; m.position.set(x, y, z); s.add(m);
    };
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) panel(i * 4, 5.9, j * 4, 1.6, 1.6, 6);
    const p = new T.PMREMGenerator(R), env = p.fromScene(s, .03).texture; p.dispose();
    s.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); });
    return env;
  }
  function prendaColgada(color, ancho, largo, manga) {
    const sh = new T.Shape(), a = ancho / 2, h = largo;
    sh.moveTo(-.05, 0); sh.lineTo(-a * .9, -.04);
    if (manga) { sh.lineTo(-a - .09, -.07); sh.lineTo(-a - .05, -.3); sh.lineTo(-a * .92, -.26); }
    sh.lineTo(-a * .95, -h); sh.lineTo(a * .95, -h);
    if (manga) { sh.lineTo(a * .92, -.26); sh.lineTo(a + .05, -.3); sh.lineTo(a + .09, -.07); }
    sh.lineTo(a * .9, -.04); sh.lineTo(.05, 0);
    const geo = new T.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: true, bevelThickness: .02, bevelSize: .015, bevelSegments: 3, curveSegments: 4 });
    geo.translate(0, 0, -.015);
    const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: col(color), roughness: .92 }));
    m.castShadow = true; m.receiveShadow = true; return m;
  }
  function armarLocal(esc, R, cfgLocal) {
    const ANCHO = 12.4, X = ANCHO / 2, FONDO = -5.6, TECHO = 4.6, LARGO = 20, ZC = FONDO + LARGO / 2;
    esc.background = col('#ece6de');
    esc.environment = ambienteLocal(R);

    /* luces: cálidas, como un local de verdad */
    esc.add(new T.HemisphereLight(0xfff4e8, 0x9c8572, .3));
    const sol = new T.DirectionalLight(0xfff0e0, .7); sol.position.set(1.5, 9, 5); sol.castShadow = true;
    sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0004; sol.shadow.radius = 6;
    Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 25 }); esc.add(sol);
    [-4.5, 0, 4.5].forEach(x => {   // bañadores de pared sobre el fondo
      const s = new T.SpotLight(0xffe3c4, 1.2, 9, .6, .9, 1.5); s.position.set(x, TECHO - .1, FONDO + 1.6);
      s.target.position.set(x, 1.2, FONDO); esc.add(s, s.target);
    });
    [[-3, -.6], [0, -1.6], [3, -.6], [0, 4]].forEach(([x, z]) => {   // spots de techo que dejan charcos de luz en el piso
      const s = new T.SpotLight(0xffe6cc, .9, 9, .5, .8, 1.2); s.position.set(x, TECHO - .1, z);
      s.target.position.set(x, 0, z); esc.add(s, s.target);
    });

    /* piso de madera */
    const tPiso = texPiso(R); tPiso.repeat.set(ANCHO / 1.6, LARGO / 1.6);
    const piso = new T.Mesh(new T.PlaneGeometry(ANCHO, LARGO), new T.MeshStandardMaterial({ map: tPiso, roughness: .5, metalness: 0, envMapIntensity: .55 }));
    piso.rotation.x = -PI / 2; piso.position.z = ZC; piso.receiveShadow = true; esc.add(piso);
    /* alfombra redonda */
    const alf = new T.Mesh(new T.CircleGeometry(2.6, 64), new T.MeshStandardMaterial({ map: texAlfombra(), roughness: 1, envMapIntensity: .3 }));
    alf.rotation.x = -PI / 2; alf.position.set(0, .006, -1.3); alf.receiveShadow = true; esc.add(alf);

    /* paredes y techo */
    const yeso = texYeso('#f1ece5', R); yeso.repeat.set(3, 1);
    const mPared = new T.MeshStandardMaterial({ map: yeso, roughness: .95, envMapIntensity: .5 });
    const fondo = new T.Mesh(new T.PlaneGeometry(ANCHO, TECHO), mPared); fondo.position.set(0, TECHO / 2, FONDO); fondo.receiveShadow = true; esc.add(fondo);
    [-1, 1].forEach(s => {
      const p = new T.Mesh(new T.PlaneGeometry(LARGO, TECHO), mPared); p.rotation.y = -s * PI / 2; p.position.set(s * X, TECHO / 2, ZC); p.receiveShadow = true; esc.add(p);
      const z = new T.Mesh(new T.BoxGeometry(.03, .12, LARGO), new T.MeshStandardMaterial({ color: 0xf7f3ee, roughness: .6 })); z.position.set(s * (X - .015), .06, ZC); esc.add(z);
    });
    const zf = new T.Mesh(new T.BoxGeometry(ANCHO, .12, .03), new T.MeshStandardMaterial({ color: 0xf7f3ee, roughness: .6 })); zf.position.set(0, .06, FONDO + .015); esc.add(zf);
    const techo = new T.Mesh(new T.PlaneGeometry(ANCHO, LARGO), new T.MeshStandardMaterial({ color: 0xf6f3ef, roughness: 1, envMapIntensity: .4 }));
    techo.rotation.x = PI / 2; techo.position.set(0, TECHO, ZC); esc.add(techo);
    const mSpot = new T.MeshBasicMaterial({ color: 0xfff6e6, toneMapped: false }), mAro = new T.MeshStandardMaterial({ color: 0xdedad5, metalness: .6, roughness: .3 });
    for (let x = -4.5; x <= 4.5; x += 3) for (let z = FONDO + 1.6; z < 12; z += 3) {
      const d = new T.Mesh(new T.CircleGeometry(.07, 24), mSpot); d.rotation.x = PI / 2; d.position.set(x, TECHO - .005, z); esc.add(d);
      const a = new T.Mesh(new T.RingGeometry(.07, .1, 24), mAro); a.rotation.x = PI / 2; a.position.set(x, TECHO - .006, z); esc.add(a);
    }

    /* pared del fondo: paño marino con el cartel iluminado */
    const paño = new T.Mesh(new T.BoxGeometry(6.4, TECHO - .5, .06), new T.MeshStandardMaterial({ map: texYeso(C.marino, R), roughness: .9, envMapIntensity: .4 }));
    paño.position.set(0, (TECHO - .5) / 2 + .5, FONDO + .03); paño.receiveShadow = true; esc.add(paño);
    const cartel = new T.Mesh(new T.PlaneGeometry(4.6, 2.07), new T.MeshBasicMaterial({ map: texturaCartel(), transparent: true, toneMapped: false }));
    cartel.position.set(0, 3.35, FONDO + .07); esc.add(cartel);
    const zoc = new T.Mesh(new T.BoxGeometry(6.4, .5, .5), new T.MeshStandardMaterial({ color: 0xe8e2da, roughness: .7 })); // banco/zócalo de exhibición
    zoc.position.set(0, .25, FONDO + .25); zoc.castShadow = zoc.receiveShadow = true; esc.add(zoc);

    /* percheros en las paredes laterales con ropa colgada */
    const metal = new T.MeshStandardMaterial({ color: 0xc9b38a, metalness: 1, roughness: .28 });
    const madera = new T.MeshStandardMaterial({ color: 0xc8a57e, roughness: .6, map: tPiso });
    const paleta = cfgLocal.length ? cfgLocal : [C.marino, C.rosa, C.crema, '#1b1c22', '#7f9fc4', C.bordo];
    [-1, 1].forEach(s => {
      const xr = s * (X - .45);
      [[-3.6, 2.6], [1.2, 3.4]].forEach(([z0, largo], j) => {
        const barra = new T.Mesh(cil(.014, .014, largo), metal); barra.rotation.x = PI / 2; barra.position.set(xr, 1.72, z0 + largo / 2); esc.add(barra);
        [0, largo].forEach(dz => { const sop = new T.Mesh(cil(.012, .012, .45), metal); sop.rotation.z = PI / 2; sop.position.set(xr + s * .225, 1.72, z0 + dz); esc.add(sop); });
        const cant = Math.floor(largo / .16);
        for (let k = 0; k < cant; k++) {
          const z = z0 + .12 + k * (largo - .24) / (cant - 1), tono = paleta[(k + j * 3 + (s > 0 ? 2 : 0)) % paleta.length];
          const larga = (k + j) % 3 === 0, p = prendaColgada(tono, .44, larga ? 1.05 : .66, true);
          const g = new T.Group(); g.add(p); p.position.y = -.07;
          const gancho = new T.Mesh(new T.TorusGeometry(.03, .004, 6, 14, PI * 1.3), metal); gancho.position.y = 0; g.add(gancho);
          g.rotation.y = s * PI / 2 + (Math.random() - .5) * .12; g.position.set(xr, 1.7, z); esc.add(g);
        }
      });
      /* estantes con ropa doblada */
      [1.0, 1.45].forEach(y => {
        const tabla = new T.Mesh(new T.BoxGeometry(.42, .04, 1.6), madera); tabla.position.set(s * (X - .21), y + 1.0, 5.6); tabla.castShadow = tabla.receiveShadow = true; esc.add(tabla);
        for (let k = 0; k < 3; k++) {
          const tono = paleta[(k + (y > 1.2 ? 2 : 0)) % paleta.length];
          for (let n = 0; n < 4; n++) {
            const b = new T.Mesh(new T.BoxGeometry(.32, .055, .34), new T.MeshStandardMaterial({ color: col(tono), roughness: .95 }));
            b.position.set(s * (X - .22) + (Math.random() - .5) * .02, y + 1.02 + .03 + n * .058, 5.05 + k * .55); b.castShadow = b.receiveShadow = true; esc.add(b);
          }
        }
      });
    });

    /* espejo de pie con marco dorado */
    const espejo = new T.Group();
    const vidrio = new T.Mesh(new T.PlaneGeometry(.8, 1.9), new T.MeshStandardMaterial({ color: 0xdfe4e6, metalness: 1, roughness: .04, envMapIntensity: 1.2 }));
    const marco = new T.Mesh(new T.BoxGeometry(.9, 2.0, .04), metal);
    vidrio.position.set(0, 1.05, .025); marco.position.set(0, 1.05, 0); marco.castShadow = true;
    espejo.add(marco, vidrio); espejo.rotation.y = PI / 2 - .2; espejo.rotation.z = .03; espejo.position.set(-X + .35, 0, -.6); esc.add(espejo);

    /* plantas como las de la entrada */
    const mMaceta = new T.MeshStandardMaterial({ color: 0xf2efe9, roughness: .55 }), mHoja = new T.MeshStandardMaterial({ color: 0x3e5f2c, roughness: .9 });
    const perfil = [[0, 0], [.17, 0], [.2, .1], [.24, .62], [.25, .64], [0, .64]].map(([x, y]) => new T.Vector2(x, y));
    [[-3.7, FONDO + .55], [3.7, FONDO + .55], [X - .5, 3.6]].forEach(([x, z]) => {
      const g = new T.Group(), ma = new T.Mesh(new T.LatheGeometry(perfil, 32), mMaceta); ma.castShadow = ma.receiveShadow = true; g.add(ma);
      const geo = new T.IcosahedronGeometry(.34, 4), pos = geo.attributes.position, v = new T.Vector3();
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); v.multiplyScalar(1 + (Math.random() - .5) * .14); pos.setXYZ(i, v.x, v.y, v.z); }
      geo.computeVertexNormals();
      const arb = new T.Mesh(geo, mHoja); arb.position.y = .9; arb.castShadow = true; g.add(arb);
      g.position.set(x, 0, z); esc.add(g);
    });
  }

  /* =================== SHOWROOM =================== */
  function Showroom(canvas, capaEtiquetas, alElegir) {
    const conFoto = !!CFG.fondoLocal;
    const R = renderer(canvas, conFoto), esc = new T.Scene();
    const cam = new T.PerspectiveCamera(40, 1, .1, 60);
    const tonos = [...new Set(CFG.productos.flatMap(p => p.colores.map(c => c.arriba)))];
    /* Fondo: si hay una FOTO real del local (config.js > fondoLocal), se usa de fondo y encima
       solo van los carteles giratorios, con sus sombras sobre el piso de la foto.
       Si no hay foto (o no carga), se dibuja el local en 3D. */
    let fondo = null;
    function localFoto() {
      esc.environment = ambienteLocal(R);
      esc.add(new T.HemisphereLight(0xfff4e8, 0x9c8572, .55));
      const sol = new T.DirectionalLight(0xfff0e0, .85); sol.position.set(1.5, 9, 5); sol.castShadow = true;
      sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0004; sol.shadow.radius = 6;
      Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 25 }); esc.add(sol);
      const piso = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ opacity: .18 }));
      piso.rotation.x = -PI / 2; piso.receiveShadow = true; esc.add(piso);
      fondo = document.createElement('div'); fondo.className = 'fondo-local';
      fondo.style.backgroundImage = `url("${CFG.fondoLocal}")`;
      canvas.parentNode.insertBefore(fondo, canvas);
    }
    if (conFoto) {
      localFoto();
      const prueba = new Image();
      prueba.onerror = () => { if (fondo) fondo.remove(); fondo = null; esc.children.slice().forEach(o => { if (o !== escenario) esc.remove(o); }); esc.environment = null; armarLocal(esc, R, tonos); };
      prueba.src = CFG.fondoLocal;
    } else armarLocal(esc, R, tonos);

    const sombraTx = texturaRadial('rgba(45,32,22,0.5)');
    const productos = CFG.productos.filter(p => p.destacado !== false), n = productos.length, puestos = [], escenario = new T.Group(); esc.add(escenario);
    const mBase = [new T.MeshStandardMaterial({ color: col(C.bordo), roughness: .5 }), new T.MeshStandardMaterial({ color: col(C.rosa), roughness: .45 }), new T.MeshStandardMaterial({ color: col(C.bordo) })];
    const mPunto = new T.MeshBasicMaterial({ color: col(C.crema), toneMapped: false });
    productos.forEach((p, i) => {
      const puesto = new T.Group(), gira = new T.Group(); puesto.add(gira); escenario.add(puesto);
      const base = malla(gira, new T.CylinderGeometry(.6, .64, .16, 48), mBase, 0, .08, 0);
      base.castShadow = false;
      for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2, d = new T.Mesh(new T.SphereGeometry(.018, 8, 6), mPunto); d.position.set(Math.cos(a) * .55, .163, Math.sin(a) * .55); gira.add(d); }
      const luz = new T.Mesh(new T.PlaneGeometry(1.9, 1.9), new T.MeshBasicMaterial({ map: sombraTx, transparent: true, depthWrite: false }));
      luz.rotation.x = -PI / 2; luz.position.y = .004; puesto.add(luz);
      const c0 = p.colores.find(c => c.video) || p.colores[0] || {};
      const fotoUrl = c0.foto || p.foto;
      if (p.cartel) gira.add(panelRecorte(p.cartel));
      else if (c0.video || fotoUrl) gira.add(panelFoto(fotoUrl, c0.video));
      else { const o = armarConjunto(p, 0, true); o.g.position.y = .16; gira.add(o.g); }
      gira.rotation.y = i * 1.3;
      gira.traverse(m => { m.userData.indice = i; });
      const et = document.createElement('button'); et.type = 'button';
      et.innerHTML = '<b></b><span></span>'; et.firstChild.textContent = p.nombre; et.lastChild.textContent = 'Ver';
      const idx = CFG.productos.indexOf(p);
      et.addEventListener('click', () => alElegir(idx)); capaEtiquetas.appendChild(et);
      gira.traverse(m => { m.userData.indice = idx; });
      puestos.push({ puesto, gira, base, et, ancla: new T.Vector3(), escala: 1 });
    });

    let carrusel = false;
    function ubicar(aspecto) {
      carrusel = aspecto < .95;
      puestos.forEach((u, i) => {
        if (carrusel) { const a = i / n * PI * 2; u.puesto.position.set(Math.sin(a) * 2.1, 0, Math.cos(a) * 2.1 - 1.2); }
        else { const abre = Math.min(1.9, .42 * (n - 1)), a = n > 1 ? -abre / 2 + abre * i / (n - 1) : 0; u.puesto.position.set(Math.sin(a) * 4, 0, 2.4 - Math.cos(a) * 4); }
      });
      if (!carrusel) escenario.rotation.y = 0;
    }

    let W = 1, H = 1, intro = 0, mx = 0, my = 0, px = 0, py = 0, sobre = -1, activo = true, ultimo = performance.now();
    const ray = new T.Raycaster(), v2 = new T.Vector2();
    function tam() {
      W = canvas.clientWidth || 1; H = canvas.clientHeight || 1;
      R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); ubicar(cam.aspect);
    }
    new ResizeObserver(tam).observe(canvas); tam();

    function elegido(ev) {
      const r = canvas.getBoundingClientRect();
      v2.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(v2, cam);
      const hit = ray.intersectObjects(escenario.children, true).find(h => h.object.userData.indice !== undefined);
      return hit ? hit.object.userData.indice : -1;
    }
    let abajo = null;
    canvas.addEventListener('pointermove', e => {
      const r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5;
      if (intro > .9 && e.pointerType === 'mouse') { sobre = elegido(e); canvas.style.cursor = sobre >= 0 ? 'pointer' : ''; }
    });
    canvas.addEventListener('pointerdown', e => { abajo = [e.clientX, e.clientY]; });
    canvas.addEventListener('pointerup', e => {
      if (!abajo || intro < .9) return;
      const d = Math.hypot(e.clientX - abajo[0], e.clientY - abajo[1]); abajo = null;
      if (d < 10) { const i = elegido(e); if (i >= 0) alElegir(i); }
    });
    let raf = 0;
    new IntersectionObserver(es => { activo = es[0].isIntersecting; if (activo && !raf) { ultimo = performance.now(); bucle(); } }).observe(canvas);

    const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    function bucle() {
      raf = 0; if (!activo) return;
      raf = requestAnimationFrame(bucle);
      const ahora = performance.now(), dt = Math.min(.05, (ahora - ultimo) / 1000); ultimo = ahora;
      px += (mx - px) * .05; py += (my - py) * .05;
      const e = ease(Math.min(1, Math.max(0, intro))), lejos = carrusel ? 7.6 : Math.max(7.4, 4.1 / (.364 * cam.aspect) + 1);
      cam.position.set(px * .8, 1.75 - py * .3 + (1 - e) * .2, lejos + (1 - e) * 5);
      cam.lookAt(0, 1.15, -1);
      if (fondo) fondo.style.transform = `translate(${-px * 18}px,${py * 8}px) scale(${1.06 + (1 - e) * .3})`;
      if (carrusel && !sinMov) escenario.rotation.y += dt * .18;
      puestos.forEach((u, i) => {
        if (!sinMov) u.gira.rotation.y += dt * .55;
        const meta = sobre === CFG.productos.indexOf(productos[i]) ? 1.06 : 1; u.escala += (meta - u.escala) * .15; u.gira.scale.setScalar(u.escala);
        u.ancla.set(0, 2.08, 0); u.puesto.localToWorld(u.ancla); u.ancla.project(cam);
        const vis = u.ancla.z < 1 && Math.abs(u.ancla.x) < 1.1;
        u.et.style.transform = `translate(${(u.ancla.x * .5 + .5) * W}px,${(-u.ancla.y * .5 + .5) * H}px) translate(-50%,-100%)`;
        u.et.style.visibility = vis ? 'visible' : 'hidden';
        u.et.classList.toggle('hover', sobre === CFG.productos.indexOf(productos[i]));
      });
      R.render(esc, cam);
    }
    bucle();
    return {
      setIntro(p) { intro = p; capaEtiquetas.classList.toggle('ver', p > .92); },
      setActivo(a) { activo = a; if (a && !raf) { ultimo = performance.now(); bucle(); } }
    };
  }

  /* =================== VISOR DEL CONJUNTO =================== */
  function Visor(canvas) {
    const R = renderer(canvas, true), esc = new T.Scene();
    const cam = new T.PerspectiveCamera(30, 1, .1, 50);
    esc.add(new T.HemisphereLight(0xffffff, col(C.rosa), .75));
    const key = new T.DirectionalLight(0xfff5ee, 1.1); key.position.set(2.5, 4, 3.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); esc.add(key);
    const rim = new T.DirectionalLight(col(C.rosa), .9); rim.position.set(-3, 2.5, -3); esc.add(rim);

    const sombra = new T.Mesh(new T.PlaneGeometry(1.4, 1.4), new T.MeshBasicMaterial({ map: texturaRadial('rgba(31,42,68,0.55)'), transparent: true, depthWrite: false }));
    sombra.rotation.x = -PI / 2; sombra.position.y = .002; esc.add(sombra);

    const pcv = document.createElement('canvas'); pcv.width = 128; pcv.height = 256;
    const pc = pcv.getContext('2d'); pc.fillStyle = C.rosaClaro; pc.fillRect(0, 0, 128, 256);
    pc.fillStyle = C.crema; pc.fillRect(0, 0, 8, 256); pc.fillRect(120, 0, 8, 256);
    pc.fillStyle = C.rosa; pc.fillRect(60, 20, 8, 90); pc.fillRect(60, 150, 8, 90);
    const pTx = new T.CanvasTexture(pcv); pTx.wrapS = pTx.wrapT = T.RepeatWrapping; pTx.repeat.set(1, 8); pTx.encoding = T.sRGBEncoding;
    const pasarela = new T.Mesh(new T.PlaneGeometry(1.5, 24), new T.MeshStandardMaterial({ map: pTx, roughness: .7 }));
    pasarela.rotation.x = -PI / 2; pasarela.position.set(0, 0, -6); pasarela.receiveShadow = true; esc.add(pasarela);

    const metal = new T.MeshStandardMaterial({ color: col(C.crema), metalness: .7, roughness: .25 });
    const percha = new T.Group();
    const gancho = new T.Mesh(new T.TorusGeometry(.055, .007, 8, 28, PI * 1.35), metal); gancho.position.set(0, 1.8, 0); gancho.rotation.z = -PI * .2; percha.add(gancho);
    const cuello = new T.Mesh(cil(.007, .007, .1), metal); cuello.position.set(0, 1.705, 0); percha.add(cuello);
    [-1, 1].forEach(s => {
      const b = new T.Mesh(cil(.009, .009, .32), metal); b.position.set(s * .13, 1.585, 0); b.rotation.z = s * 1.0; percha.add(b);
    });
    const barra = new T.Mesh(cil(.007, .007, .5), metal); barra.rotation.z = PI / 2; barra.position.set(0, 1.47, 0); percha.add(barra);

    const giro = new T.Group(); esc.add(giro);
    let conj = null, modo = 'percha', W = 1, H = 1, corriendo = false, t = 0, ultimo = 0, ang = .3, arrastre = 0, arr = null, fase = 0, vueltas = 0;

    function tam() { W = canvas.clientWidth || 1; H = canvas.clientHeight || 1; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
    new ResizeObserver(() => { if (corriendo) tam(); }).observe(canvas);
    function poner(p, ci) {
      if (conj) { giro.remove(conj.g); liberar(conj.g); }
      conj = armarConjunto(p, ci, false); giro.add(conj.g);
    }
    function camara() {
      if (modo === 'percha') { cam.position.set(0, 1.12, 4.3); cam.lookAt(0, .98, 0); }
      else { cam.position.set(.9, 1.0, 4.6); cam.lookAt(0, .88, 0); }
    }
    function setModo(m) {
      modo = m; percha.parent && percha.parent.remove(percha);
      if (m === 'percha') { giro.add(percha); giro.position.y = .14; pasarela.visible = false; sombra.position.y = .002; }
      else { giro.position.y = 0; pasarela.visible = true; sombra.position.y = .004; fase = 0; vueltas = 0; ang = 0; }
      if (conj) quieto(conj); camara();
    }
    canvas.addEventListener('pointerdown', e => { arr = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (arr !== null) { arrastre += (e.clientX - arr) * .012; arr = e.clientX; } });
    const suelta = () => { arr = null; }; canvas.addEventListener('pointerup', suelta); canvas.addEventListener('pointercancel', suelta);

    function bucle(ahora) {
      if (!corriendo) return; requestAnimationFrame(bucle);
      const dt = Math.min(.05, (ahora - (ultimo || ahora)) / 1000); ultimo = ahora; t += dt;
      const mueve = !sinMov && arr === null;
      if (modo === 'percha') {
        if (mueve) ang += dt * .7;
        giro.position.y = .14 + Math.sin(t * 1.6) * .015;
      } else {
        if (mueve) {
          fase += dt; if (fase >= 12) { fase -= 12; vueltas++; }
          const meta = fase < 5.5 ? 0 : (fase < 6 ? PI * (fase - 5.5) * 2 : (fase < 11.5 ? PI : PI + PI * (fase - 11.5) * 2));
          ang += (meta + vueltas * PI * 2 - ang) * .12;
          caminar(conj, t * 6.2);
          pTx.offset.y += dt * (Math.cos(ang) > 0 ? -.55 : .55);
        }
      }
      giro.rotation.y = ang + arrastre;
      R.render(esc, cam);
    }
    setModo('percha');
    return {
      abrir(p, ci) { poner(p, ci); setModo(modo); corriendo = true; ultimo = 0; tam(); requestAnimationFrame(bucle); },
      color(p, ci) { poner(p, ci); if (modo !== 'percha') quieto(conj); },
      modo: setModo,
      cerrar() { corriendo = false; arrastre = 0; },
      foto(p, ci) {
        const guardo = modo; setModo('percha'); poner(p, ci); quieto(conj);
        R.setPixelRatio(1); R.setSize(480, 600, false); cam.aspect = .8; cam.updateProjectionMatrix();
        giro.rotation.y = .5; giro.position.y = .14; percha.visible = false; R.render(esc, cam);
        const url = R.domElement.toDataURL('image/png');
        percha.visible = true; R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); setModo(guardo);
        return url;
      }
    };
  }

  window.VIBRA3D = { Showroom, Visor };
})();
