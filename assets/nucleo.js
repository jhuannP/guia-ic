/* Guia narrado da IC — núcleo: registro de capítulos e de visuais, caixa de ferramentas de desenho
   e o modelo didático (bolinha em dois vales). Tudo roda no navegador, sem dependências externas.

   Palco virtual: 1000 x 600. Cada visual é uma fábrica  f(v, u) -> desenha(g)  onde
     v = parâmetros da cena, u = utilidades (GUIA.util) e g = ferramentas do quadro atual
     (g.t = segundos desde o início da cena, g.passo = passo da narração, g.tp = segundos desde a
     última troca de passo, g.dt = duração do quadro). */
(function () {
  'use strict';
  var G = window.GUIA = window.GUIA || {};
  G.caps = []; G.visuais = {};
  G.cap = function (c) { G.caps.push(c); };
  G.visual = function (nome, fabrica) { G.visuais[nome] = fabrica; };

  // ---------- utilidades numéricas ----------
  var U = G.util = {};
  U.rng = function (semente) { // mulberry32 + Box–Muller: acaso reprodutível
    var s = (semente >>> 0) || 1, guardado = null, r = {};
    r.u = function () { s += 0x6D2B79F5; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    r.g = function () { if (guardado !== null) { var z = guardado; guardado = null; return z; } var a = Math.sqrt(-2 * Math.log(1 - r.u())), b = 2 * Math.PI * r.u(); guardado = a * Math.sin(b); return a * Math.cos(b); };
    r.exp = function (media) { return -Math.log(1 - r.u()) * (media || 1); };
    return r;
  };
  U.lim = function (x, a, b) { return x < a ? a : (x > b ? b : x); };
  U.mix = function (a, b, k) { return a + (b - a) * k; };
  U.suave = function (k) { k = U.lim(k, 0, 1); return k * k * (3 - 2 * k); };
  U.entra = function (t, atraso, dur) { return U.suave((t - (atraso || 0)) / (dur || 0.6)); };
  U.media = function (v) { var s = 0; for (var i = 0; i < v.length; i++) s += v[i]; return v.length ? s / v.length : 0; };
  U.cv = function (v) { // desvio com n-1 dividido pela média, como no projeto
    if (v.length < 2) return NaN; var m = U.media(v), s = 0; for (var i = 0; i < v.length; i++) s += (v[i] - m) * (v[i] - m);
    return Math.sqrt(s / (v.length - 1)) / m;
  };
  // Quantos passos de simulação cabem neste quadro, para um ritmo nominal de k passos a cada 1/60 s.
  // Assim a animação anda na mesma velocidade em telas de 60 Hz e de 120 Hz.
  U.ritmo = function () { var resto = 0; return function (k, dt) { resto += k * dt * 60; var n = Math.floor(resto); resto -= n; return n; }; };
  U.num = function (x, casas) { return isFinite(x) ? x.toFixed(casas === undefined ? 2 : casas).replace('.', ',') : '–'; };

  // ---------- modelo didático: dX = F dt + sigma dW ----------
  // U(x,t) = a x^4 - b(t) x^2 - c(t) x ;  F = -dU/dx = 2 b x - 4 a x^3 + c
  U.modelo = function (p) {
    p = p || {};
    var m = { a: 1, b0: 1, sigma: p.sigma === undefined ? 0.35 : p.sigma, modo: p.modo || 'estatico', A: p.A === undefined ? 0.2 : p.A, T: p.T || 200, dt: p.dt || 0.05, t: 0, x: p.x0 === undefined ? 0.7071 : p.x0 };
    m.b = function () { return m.modo === 'simetrica' ? m.b0 * (1 + m.A * Math.cos(2 * Math.PI * m.t / m.T)) : (m.modo === 'barreira' ? m.b0 * (1 + 0.24 * U.lim(m.t / (m.T * 4), 0, 1)) : m.b0); };
    m.c = function () { return m.modo === 'aditiva' ? m.A * Math.cos(2 * Math.PI * m.t / m.T) : 0; };
    m.pot = function (x) { return m.a * x * x * x * x - m.b() * x * x - m.c() * x; };
    m.forca = function (x) { return 2 * m.b() * x - 4 * m.a * x * x * x + m.c(); };
    m.passo = function (r) { m.x += m.forca(m.x) * m.dt + m.sigma * Math.sqrt(m.dt) * r.g(); m.t += m.dt; return m.x; };
    return m;
  };
  // Detector de inversões com histerese: só conta quando a bolinha chega ao outro lado, além de ±h.
  U.detector = function (h) {
    var d = { h: h === undefined ? 0.3 : h, lado: 0, ultimo: null, eventos: [], duracoes: [] };
    d.ve = function (x, t) {
      if (d.lado === 0) { if (x > d.h) d.lado = 1; else if (x < -d.h) d.lado = -1; return false; }
      if ((d.lado === 1 && x < -d.h) || (d.lado === -1 && x > d.h)) {
        d.lado = -d.lado; d.eventos.push({ t: t, dir: d.lado });
        if (d.ultimo !== null) d.duracoes.push(t - d.ultimo);
        d.ultimo = t; return true;
      }
      return false;
    };
    return d;
  };

  // ---------- cores (lidas do CSS, para acompanhar o tema) ----------
  var NOMES = ['fundo', 'painel', 'painel2', 'tinta', 'suave', 'linha', 'roxo', 'roxo2', 'roxo-claro', 'ouro', 'rosa', 'verde', 'azul', 'laranja'];
  G.cores = function () {
    var s = getComputedStyle(document.documentElement), c = {};
    NOMES.forEach(function (n) { c[n.replace('-c', 'C')] = s.getPropertyValue('--' + n).trim() || '#888'; });
    return c;
  };

  // ---------- ferramentas de desenho ----------
  var FAM = { sans: 'Inter, "Segoe UI", system-ui, -apple-system, Helvetica, Arial, sans-serif', serif: 'Charter, "Iowan Old Style", Georgia, serif', mono: 'ui-monospace, SFMono-Regular, Menlo, monospace' };
  G.ferramentas = function (c, cor) {
    var g = { c: c, cor: cor, W: 1000, H: 600, t: 0, tp: 0, passo: 0, dt: 0.016, u: U };
    function estilo(o) { c.globalAlpha = o && o.alfa !== undefined ? U.lim(o.alfa, 0, 1) : 1; c.setLineDash(o && o.trac ? o.trac : []); }
    g.fonte = function (o) { o = o || {}; c.font = (o.it ? 'italic ' : '') + (o.peso || 400) + ' ' + (o.tam || 20) + 'px ' + FAM[o.fonte || 'sans']; };
    g.larg = function (s, o) { g.fonte(o); return c.measureText(s).width; };
    g.quebra = function (s, maxW, o) { // devolve as linhas que cabem em maxW
      g.fonte(o); var pal = String(s).split(' '), lin = [], at = '';
      pal.forEach(function (p) { var ten = at ? at + ' ' + p : p; if (c.measureText(ten).width > maxW && at) { lin.push(at); at = p; } else at = ten; });
      if (at) lin.push(at); return lin;
    };
    g.txt = function (s, x, y, o) { // devolve a altura ocupada
      o = o || {}; estilo(o); g.fonte(o); c.fillStyle = o.cor || cor.tinta; c.textAlign = o.al || 'left'; c.textBaseline = o.base || 'alphabetic';
      var tam = o.tam || 20, lh = (o.lh || 1.3) * tam, lin = o.maxW ? g.quebra(s, o.maxW, o) : [String(s)];
      lin.forEach(function (l, i) { c.fillText(l, x, y + i * lh); });
      c.globalAlpha = 1; return lin.length * lh;
    };
    g.ret = function (x, y, w, h, o) {
      o = o || {}; estilo(o); var r = Math.min(o.raio === undefined ? 10 : o.raio, Math.abs(w) / 2, Math.abs(h) / 2);
      c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
      if (o.cor) { c.fillStyle = o.cor; c.fill(); }
      if (o.borda) { c.strokeStyle = o.borda; c.lineWidth = o.larg || 2; c.stroke(); }
      c.globalAlpha = 1; c.setLineDash([]);
    };
    g.circ = function (x, y, r, o) {
      o = o || {}; estilo(o); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 2 * Math.PI);
      if (o.cor) { c.fillStyle = o.cor; c.fill(); }
      if (o.borda) { c.strokeStyle = o.borda; c.lineWidth = o.larg || 2; c.stroke(); }
      c.globalAlpha = 1; c.setLineDash([]);
    };
    g.lin = function (pts, o) { // pts = [x0, y0, x1, y1, ...]
      o = o || {}; if (pts.length < 4) return; estilo(o); c.beginPath(); c.moveTo(pts[0], pts[1]);
      for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
      if (o.fecha) c.closePath();
      if (o.preenche) { c.fillStyle = o.preenche; c.fill(); }
      c.strokeStyle = o.cor || cor.tinta; c.lineWidth = o.larg || 2; c.lineJoin = 'round'; c.lineCap = o.ponta || 'round';
      if (o.cor !== null) c.stroke();
      c.globalAlpha = 1; c.setLineDash([]);
    };
    g.seta = function (x1, y1, x2, y2, o) {
      o = o || {}; var ang = Math.atan2(y2 - y1, x2 - x1), p = o.ponta || 11, k = o.cor || cor.suave;
      g.lin([x1, y1, x2 - Math.cos(ang) * p * 0.6, y2 - Math.sin(ang) * p * 0.6], { cor: k, larg: o.larg || 2.4, alfa: o.alfa, trac: o.trac });
      estilo(o); c.setLineDash([]); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - p * Math.cos(ang - 0.42), y2 - p * Math.sin(ang - 0.42)); c.lineTo(x2 - p * Math.cos(ang + 0.42), y2 - p * Math.sin(ang + 0.42)); c.closePath();
      c.fillStyle = k; c.fill(); c.globalAlpha = 1;
    };
    // Eixos com mapeamento de valores para o palco. Devolve {X, Y, x, y, w, h}.
    g.eixos = function (o) {
      var m = { x: o.x, y: o.y, w: o.w, h: o.h, xr: o.xr, yr: o.yr };
      m.X = function (v) { return o.x + (v - o.xr[0]) / (o.xr[1] - o.xr[0]) * o.w; };
      m.Y = function (v) { return o.y + o.h - (v - o.yr[0]) / (o.yr[1] - o.yr[0]) * o.h; };
      if (o.semDesenho) return m;
      var a = o.alfa === undefined ? 1 : o.alfa;
      (o.gradeY || []).forEach(function (v) { g.lin([o.x, m.Y(v), o.x + o.w, m.Y(v)], { cor: cor.linha, larg: 1, alfa: a }); g.txt(U.num(v, o.casasY === undefined ? 1 : o.casasY), o.x - 8, m.Y(v) + 5, { tam: 14, cor: cor.suave, al: 'right', alfa: a }); });
      (o.gradeX || []).forEach(function (v) { g.lin([m.X(v), o.y + o.h, m.X(v), o.y + o.h + 5], { cor: cor.suave, larg: 1.2, alfa: a }); g.txt(U.num(v, o.casasX === undefined ? 0 : o.casasX), m.X(v), o.y + o.h + 21, { tam: 14, cor: cor.suave, al: 'center', alfa: a }); });
      g.lin([o.x, o.y, o.x, o.y + o.h, o.x + o.w, o.y + o.h], { cor: cor.suave, larg: 1.6, alfa: a });
      if (o.xl) g.txt(o.xl, o.x + o.w, o.y + o.h + (o.gradeX ? 42 : 24), { tam: 15, cor: cor.suave, al: 'right', alfa: a });
      if (o.yl) g.txt(o.yl, o.x, o.y - 10, { tam: 15, cor: cor.suave, alfa: a });
      return m;
    };
    g.curva = function (f, m, x0, x1, n, o) { var p = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; p.push(m.X(x), m.Y(f(x))); } g.lin(p, o); };
    g.titulo = function (s, sub) { g.txt(s, 40, 52, { tam: 27, peso: 700 }); if (sub) g.txt(sub, 40, 80, { tam: 17, cor: cor.suave, maxW: 920 }); };
    g.rotulo = function (s, x, y, o) { // etiqueta com fundo, para leituras numéricas
      o = o || {}; var tam = o.tam || 16, w = g.larg(s, { tam: tam, peso: 600 }) + 18, x0 = o.al === 'center' ? x - w / 2 : (o.al === 'right' ? x - w : x);
      g.ret(x0, y - tam - 5, w, tam + 12, { cor: o.fundo || cor.painel2, borda: o.borda, larg: 1.2, raio: 7, alfa: o.alfa });
      g.txt(s, x0 + 9, y, { tam: tam, peso: 600, cor: o.cor || cor.tinta, alfa: o.alfa });
    };
    return g;
  };

  // ---------- falas: "[2] texto" muda o passo do visual a partir daquela fala ----------
  G.prepara = function () {
    var caps = G.caps; if (G._pronto) return; G._pronto = true;
    caps.forEach(function (c) {
      c.cenas.forEach(function (s) {
        var passo = 0;
        s._falas = s.falas.map(function (f) { var m = /^\[(\d+)\]\s*/.exec(f); if (m) { passo = parseInt(m[1], 10); f = f.slice(m[0].length); } return { txt: f, passo: passo }; });
        s._palavras = s._falas.reduce(function (n, f) { return n + f.txt.split(/\s+/).length; }, 0);
      });
      c._palavras = c.cenas.reduce(function (n, s) { return n + s._palavras; }, 0);
    });
  };

  // ---------- pronúncia: o que a voz lê quando o texto mostra uma sigla ou um símbolo ----------
  var PRON = [
    [/\bH0\b/g, 'agá zero'], [/\bH1\b/g, 'agá um'], [/\bCVs\b/g, 'cê-vês'], [/\bCV\b/g, 'cê-vê'],
    [/(\d+) a (\d+) Ma\b/g, '$1 a $2 milhões de anos atrás'], [/(\d+(?:,\d+)?) Ma\b/g, '$1 milhões de anos atrás'], [/\bMyr\b/g, 'milhões de anos'],
    [/GTS2020/g, 'gê tê esse dois mil e vinte'], [/GTS2012/g, 'gê tê esse dois mil e doze'],
    [/Δt/g, 'delta tê'], [/ΔU/g, 'delta U'], [/σ/g, 'sigma'], [/ω/g, 'ômega'], [/θ/g, 'teta'], [/√/g, 'raiz de '],
    [/\bSNR\b/g, 'relação sinal-ruído'], [/\bPSD\b/g, 'densidade espectral de potência'], [/\bMFPT\b/g, 'tempo médio de primeira passagem'],
    [/\bDFT\b/g, 'dê efe tê'], [/\bFFT\b/g, 'efe efe tê'], [/\bdB\b/g, 'decibéis'], [/\bIC\b/g, 'iniciação científica'], [/\bBEPE\b/g, 'bépe'],
    [/\bexp0\b/g, 'experimento zero'], [/\bexp6\b/g, 'experimento seis'],
    [/Fourier/g, 'Furiê'], [/Welch/g, 'Uélch'], [/Kramers/g, 'Crâmers'], [/Fokker[–-]Planck/g, 'Fóquer Plânque'], [/Euler[–-]Maruyama/g, 'Óiler Maruiâma'],
    [/Poisson/g, 'Poassôn'], [/Wiener/g, 'Víner'], [/Hann\b/g, 'Rân'], [/Nyquist/g, 'Náiquist'], [/Lévy/g, 'Lêvi'], [/Itô/g, 'Itô'],
    [/\bgates\b/g, 'gueites'], [/\bgate\b/g, 'gueite'], [/\bseeds\b/g, 'sementes'], [/\bseed\b/g, 'semente'],
    [/“|”|"/g, ''], [/\s—\s/g, ', '], [/\(/g, ', '], [/\)/g, ', ']
  ];
  G.pron = function (s) { PRON.forEach(function (p) { s = s.replace(p[0], p[1]); }); return s.replace(/\s+,/g, ',').replace(/,\s*([.,;:?!])/g, '$1'); };
})();
