// Gerado por gerar_leituras.cjs a partir de caderno_pesquisa_ic/assets/widgets.js
/* Caderno de pesquisa da IC — ilustrações interativas.
   Tudo aqui é DIDÁTICO: roda no navegador, com gerador pseudoaleatório próprio,
   e não reproduz, substitui nem valida os runners Julia do projeto.
   Uso no HTML:  <div class="widget" data-widget="NOME"></div>
   Nomes: potencial, trajetoria, passeio, intervalos, projecao, circulo, kramers, welch. */
(function () {
  'use strict';
  var PI2 = 2 * Math.PI;

  // ---------- utilidades ----------
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function gauss(u) { var a = 0; while (a === 0) a = u(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(PI2 * u()); }
  function cores() { var s = getComputedStyle(document.documentElement), g = function (n) { return s.getPropertyValue(n).trim(); }; return { ink: g('--ink'), mut: g('--mut'), line: g('--line'), acc: g('--acc'), acc2: g('--acc2'), acc3: g('--acc3'), azul: g('--azul'), bg: g('--bg'), bg2: g('--bg2'), accS: g('--acc-soft'), acc3S: g('--acc3-soft') }; }
  function tela(cv, h) { var d = window.devicePixelRatio || 1, w = cv.clientWidth || 600; cv.width = Math.round(w * d); cv.height = Math.round(h * d); cv.style.height = h + 'px'; var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.font = '12px system-ui, sans-serif'; return { c: c, w: w, h: h }; }
  function fmt(x, n) { return (isFinite(x) ? x.toFixed(n == null ? 3 : n) : '—').replace('.', ','); }
  function media(v) { var s = 0; for (var i = 0; i < v.length; i++) s += v[i]; return v.length ? s / v.length : NaN; }
  function desvio(v) { if (v.length < 2) return NaN; var m = media(v), s = 0; for (var i = 0; i < v.length; i++) s += (v[i] - m) * (v[i] - m); return Math.sqrt(s / (v.length - 1)); }
  function cv(v) { return desvio(v) / media(v); }
  function cria(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // Monta a estrutura padrão de um widget e devolve ajudantes.
  function base(raiz, titulo, desc, altura) {
    raiz.innerHTML = '';
    raiz.appendChild(cria('p', 'w-t', titulo));
    raiz.appendChild(cria('p', 'w-d', desc));
    var cvs = cria('canvas'); raiz.appendChild(cvs);
    var ctl = cria('div', 'w-c'), bot = cria('div', 'w-b'), leit = cria('div', 'w-r');
    raiz.appendChild(ctl); raiz.appendChild(bot); raiz.appendChild(leit);
    raiz.appendChild(cria('p', 'w-n', 'Ilustração didática calculada no seu navegador. Não é saída do código Julia do projeto nem evidência científica.'));
    var api = { cvs: cvs, altura: altura, vals: {}, desenha: function () {} };
    api.slider = function (nome, rot, min, max, passo, val, casas) {
      var l = cria('label'), b = cria('b'), i = cria('input'); i.type = 'range'; i.min = min; i.max = max; i.step = passo; i.value = val;
      var t = cria('span', null, rot + ' = '); t.appendChild(b); l.appendChild(t); l.appendChild(i); ctl.appendChild(l);
      api.vals[nome] = +val; b.textContent = fmt(+val, casas);
      i.addEventListener('input', function () { api.vals[nome] = +i.value; b.textContent = fmt(+i.value, casas); api.mudou && api.mudou(nome); api.desenha(); });
      return i;
    };
    api.escolha = function (nome, rot, ops) {
      var l = cria('label'), s = cria('select'); ops.forEach(function (o) { var op = cria('option'); op.value = o[0]; op.textContent = o[1]; s.appendChild(op); });
      l.appendChild(cria('span', null, rot)); l.appendChild(s); ctl.appendChild(l); api.vals[nome] = ops[0][0];
      s.addEventListener('change', function () { api.vals[nome] = s.value; api.mudou && api.mudou(nome); api.desenha(); }); return s;
    };
    api.marca = function (nome, rot, val) {
      var l = cria('label', 'chk'), i = cria('input'); i.type = 'checkbox'; i.checked = !!val; l.appendChild(i); l.appendChild(cria('span', null, rot)); bot.appendChild(l); api.vals[nome] = !!val;
      i.addEventListener('change', function () { api.vals[nome] = i.checked; api.mudou && api.mudou(nome); api.desenha(); }); return i;
    };
    api.botao = function (rot, fn) { var b = cria('button', null, rot); b.type = 'button'; b.addEventListener('click', fn); bot.appendChild(b); return b; };
    api.leitura = function (pares) { leit.innerHTML = pares.map(function (p) { return '<span>' + p[0] + ' <b>' + p[1] + '</b></span>'; }).join(''); };
    new ResizeObserver(()=>{if(raiz.offsetWidth)api.desenha()}).observe(raiz);
    return api;
  }
  function eixos(c, K, x0, y0, x1, y1) { c.strokeStyle = K.line; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.moveTo(x0, y0); c.lineTo(x0, y1); c.stroke(); }
  function histograma(c, K, dados, x, y, w, h, nb, max, cor) {
    if (!dados.length) return; var bins = new Array(nb).fill(0), i;
    for (i = 0; i < dados.length; i++) { var k = Math.floor(dados[i] / max * nb); if (k >= 0 && k < nb) bins[k]++; }
    var m = Math.max.apply(null, bins) || 1; c.fillStyle = cor;
    for (i = 0; i < nb; i++) { var bh = bins[i] / m * (h - 4); c.fillRect(x + i * w / nb + 1, y + h - bh, w / nb - 2, bh); }
  }

  // ---------- 1. potencial ----------
  function potencial(r) {
    var w = base(r, 'a paisagem de dois vales', 'Potencial  U(x) = a·x⁴ − b₀·x² − c·x. O termo c·x é a inclinação instantânea produzida por uma força aditiva (c = A·cos θ). Mova os controles e veja poços e barreiras mudarem.', 300);
    w.slider('a', 'a', 0.5, 2, 0.05, 1, 2); w.slider('b', 'b₀', 0.3, 2, 0.05, 1, 2); w.slider('c', 'inclinação c', -0.6, 0.6, 0.01, 0, 2);
    var anim = false, fase = 0, id;
    w.botao('▶ Balançar a paisagem (força periódica)', function (ev) { anim = !anim; ev.target.textContent = anim ? '⏸ Parar' : '▶ Balançar a paisagem (força periódica)'; if (anim) passo(); else cancelAnimationFrame(id); });
    function passo() { if(!r.isConnected)return; if(!r.offsetWidth){id=requestAnimationFrame(passo);return} fase += 0.03; w.vals.cAnim = 0.35 * Math.cos(fase); w.desenha(); id = requestAnimationFrame(passo); }
    w.desenha = function () {
      var K = cores(), t = tela(w.cvs, w.altura), c = t.c, a = w.vals.a, b = w.vals.b, k = anim ? w.vals.cAnim : w.vals.c;
      var U = function (x) { return a * x * x * x * x - b * x * x - k * x; }, dU = function (x) { return 4 * a * x * x * x - 2 * b * x - k; };
      var xm = 1.7, ymin = -1.2, ymax = 1.3, X = function (x) { return 40 + (x + xm) / (2 * xm) * (t.w - 60); }, Y = function (y) { return t.h - 28 - (y - ymin) / (ymax - ymin) * (t.h - 44); };
      c.strokeStyle = K.line; c.beginPath(); c.moveTo(X(-xm), Y(0)); c.lineTo(X(xm), Y(0)); c.moveTo(X(0), Y(ymin)); c.lineTo(X(0), Y(ymax)); c.stroke();
      c.fillStyle = K.mut; c.fillText('x', X(xm) - 10, Y(0) - 6); c.fillText('U(x)', X(0) + 6, Y(ymax) + 10);
      c.strokeStyle = K.acc; c.lineWidth = 2.5; c.beginPath();
      for (var i = 0; i <= 300; i++) { var x = -xm + i * 2 * xm / 300, y = Math.max(ymin, Math.min(ymax + .2, U(x))); i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)); } c.stroke();
      // raízes de U' por varredura + bisseção
      var rz = [], p = dU(-xm); for (i = 1; i <= 600; i++) { var x2 = -xm + i * 2 * xm / 600, q = dU(x2); if (p * q < 0) { var lo = x2 - 2 * xm / 600, hi = x2; for (var j = 0; j < 40; j++) { var md = (lo + hi) / 2; dU(lo) * dU(md) <= 0 ? hi = md : lo = md; } rz.push((lo + hi) / 2); } p = q; }
      var mins = rz.filter(function (x) { return 12 * a * x * x - 2 * b > 0; }), topo = rz.filter(function (x) { return 12 * a * x * x - 2 * b < 0; })[0];
      mins.forEach(function (x, n) { c.fillStyle = n ? K.acc2 : K.acc3; c.beginPath(); c.arc(X(x), Y(U(x)), 6, 0, PI2); c.fill(); });
      if (topo != null) { c.fillStyle = K.mut; c.beginPath(); c.arc(X(topo), Y(U(topo)), 4, 0, PI2); c.fill(); }
      var L = [];
      if (mins.length === 2 && topo != null) { L.push(['poço esquerdo x₋', fmt(mins[0])], ['poço direito x₊', fmt(mins[1])], ['barreira saindo de x₋', fmt(U(topo) - U(mins[0]))], ['barreira saindo de x₊', fmt(U(topo) - U(mins[1]))]); }
      else L.push(['paisagem', 'só um poço: a inclinação apagou a biestabilidade']);
      w.leitura(L);
    };
    w.desenha();
  }

  // ---------- 2. trajetória com ruído, histerese e CV ----------
  function trajetoria(r) {
    var w = base(r, 'uma partícula ruidosa em dois vales', 'Integração de Euler–Maruyama de dX = F(X,t)dt + σ dW com a = b₀ = 1 e Δt = 0,05. As linhas tracejadas são os limiares ±0,3 da histerese. Compare: sem força (A = 0), com força aditiva e com modulação simétrica.', 230);
    w.escolha('modelo', 'Tipo de força', [['est', 'estática (A ignorado)'], ['ad', 'aditiva: + A·cos(ωt)'], ['sim', 'simétrica: modula a barreira']]);
    w.slider('sigma', 'ruído σ', 0.15, 0.7, 0.01, 0.35, 2); w.slider('A', 'amplitude A', 0, 0.6, 0.01, 0.32, 2); w.slider('T', 'período T_Ω', 50, 500, 5, 275, 0); w.slider('vel', 'velocidade', 1, 20, 1, 6, 0);
    var hc = cria('canvas'); w.cvs.after(hc);
    var u, x, t, est, tUlt, rts, zeros, sinalAnt, buf, rodando = false, id, DT = 0.05, H = 0.3;
    function zera() { u = rng(Math.floor(Math.random() * 1e9)); x = 1; t = 0; est = 1; tUlt = 0; rts = []; zeros = 0; sinalAnt = 1; buf = []; }
    function F(xx, tt) { var m = w.vals.modelo, A = w.vals.A, om = PI2 / w.vals.T; if (m === 'ad') return 2 * xx - 4 * xx * xx * xx + A * Math.cos(om * tt); if (m === 'sim') return 2 * (1 + A * Math.cos(om * tt)) * xx - 4 * xx * xx * xx; return 2 * xx - 4 * xx * xx * xx; }
    function avanca(n) {
      var s = w.vals.sigma * Math.sqrt(DT);
      for (var i = 0; i < n; i++) {
        x += F(x, t) * DT + s * gauss(u); t += DT;
        var sn = x > 0 ? 1 : -1; if (sn !== sinalAnt) { zeros++; sinalAnt = sn; }
        if (est === 1 && x < -H) { rts.push(t - tUlt); tUlt = t; est = -1; } else if (est === -1 && x > H) { rts.push(t - tUlt); tUlt = t; est = 1; }
        if (i % 10 === 0) { buf.push(t, x); if (buf.length > 8000) buf.splice(0, 2); }
      }
    }
    w.botao('▶ Rodar', function (ev) { rodando = !rodando; ev.target.textContent = rodando ? '⏸ Pausar' : '▶ Rodar'; if (rodando) laco(); else cancelAnimationFrame(id); });
    w.botao('↺ Recomeçar', function () { zera(); w.desenha(); });
    w.mudou = function (n) { if (n === 'modelo') { zera(); } };
    function laco() { if(!r.isConnected)return; if(!r.offsetWidth){id=requestAnimationFrame(laco);return} avanca(60 * w.vals.vel); w.desenha(); id = requestAnimationFrame(laco); }
    w.desenha = function () {
      var K = cores(), q = tela(w.cvs, w.altura), c = q.c, jan = 2000, t1 = Math.max(jan, t), t0 = t1 - jan;
      var X = function (tt) { return 34 + (tt - t0) / jan * (q.w - 44); }, Y = function (v) { return q.h / 2 - v / 1.5 * (q.h / 2 - 14); };
      c.strokeStyle = K.line; c.beginPath(); c.moveTo(34, Y(0)); c.lineTo(q.w - 10, Y(0)); c.stroke();
      c.setLineDash([5, 4]); c.strokeStyle = K.mut; c.beginPath(); c.moveTo(34, Y(H)); c.lineTo(q.w - 10, Y(H)); c.moveTo(34, Y(-H)); c.lineTo(q.w - 10, Y(-H)); c.stroke(); c.setLineDash([]);
      if (w.vals.modelo !== 'est' && w.vals.A > 0) { c.strokeStyle = K.acc2; c.globalAlpha = .55; c.lineWidth = 1.5; c.beginPath(); for (var i = 0; i <= 300; i++) { var tt = t0 + i * jan / 300, v = 1.25 + 0.18 * Math.cos(PI2 * tt / w.vals.T); i ? c.lineTo(X(tt), Y(v)) : c.moveTo(X(tt), Y(v)); } c.stroke(); c.globalAlpha = 1; }
      c.strokeStyle = K.acc; c.lineWidth = 1.2; c.beginPath(); var ini = true;
      for (i = 0; i < buf.length; i += 2) { if (buf[i] < t0) continue; if (ini) { c.moveTo(X(buf[i]), Y(buf[i + 1])); ini = false; } else c.lineTo(X(buf[i]), Y(buf[i + 1])); } c.stroke();
      c.fillStyle = K.mut; c.fillText('+ (polaridade “normal”)', 38, 14); c.fillText('− (polaridade “reversa”)', 38, q.h - 6); c.fillText('tempo do modelo →', q.w - 130, Y(0) - 5);
      var h2 = tela(hc, 110), d = h2.c, max = Math.max(4 * w.vals.T, 600) * (w.vals.modelo === 'est' ? .8 : .6);
      eixos(d, K, 34, 92, h2.w - 10, 8); histograma(d, K, rts, 34, 8, h2.w - 44, 84, 48, max, K.acc3);
      if (w.vals.modelo === 'ad' && w.vals.A > 0) { d.strokeStyle = K.acc2; d.setLineDash([4, 3]); for (var n = 0; n < 4; n++) { var cx = 34 + (2 * n + 1) * w.vals.T / 2 / max * (h2.w - 44); if (cx < h2.w - 10) { d.beginPath(); d.moveTo(cx, 8); d.lineTo(cx, 92); d.stroke(); } } d.setLineDash([]); }
      d.fillStyle = K.mut; d.fillText('histograma dos tempos de residência τ' + (w.vals.modelo === 'ad' ? '  (tracejado: meios-períodos ímpares de T_Ω)' : ''), 40, 106); d.fillText('0', 30, 104); d.fillText(fmt(max, 0), h2.w - 40, 104);
      w.leitura([['tempo simulado', fmt(t, 0)], ['inversões (histerese)', String(rts.length)], ['cruzamentos de zero', String(zeros)], ['τ médio', fmt(media(rts), 1)], ['CV', rts.length > 2 ? fmt(cv(rts), 3) : '—']]);
    };
    zera(); w.desenha();
    // No PDF não há botão “Rodar”: mostra uma amostra já simulada (2000 unidades de tempo do modelo).
    if (/[?&]pdf=[12]\b/.test(location.search)) { avanca(40000); w.desenha(); }
  }

  // ---------- 3. passeio browniano e variação quadrática ----------
  function passeio(r) {
    var w = base(r, 'refinar o tempo de um movimento browniano', 'O mesmo caminho de Wiener em [0, 1] visto com N passos cada vez menores (os incrementos grossos são somas dos finos). Observe as três somas abaixo enquanto N cresce.', 240);
    w.escolha('N', 'Número de passos N', [['8', '8'], ['32', '32'], ['128', '128'], ['512', '512'], ['2048', '2048'], ['8192', '8192']]);
    var fino;
    function sorteia() { var u = rng(Math.floor(Math.random() * 1e9)), n = 8192, s = Math.sqrt(1 / n); fino = new Float64Array(n); for (var i = 0; i < n; i++) fino[i] = s * gauss(u); }
    w.botao('🎲 Novo sorteio', function () { sorteia(); w.desenha(); });
    w.desenha = function () {
      var K = cores(), q = tela(w.cvs, w.altura), c = q.c, N = +w.vals.N, m = 8192 / N, inc = [], i, j, W = [0], Q = 0, V = 0;
      for (i = 0; i < N; i++) { var s = 0; for (j = 0; j < m; j++) s += fino[i * m + j]; inc.push(s); W.push(W[i] + s); Q += s * s; V += Math.abs(s); }
      var lim = 2.6, X = function (k) { return 34 + k / N * (q.w - 44); }, Y = function (v) { return q.h / 2 - v / lim * (q.h / 2 - 12); };
      c.strokeStyle = K.line; c.beginPath(); c.moveTo(34, Y(0)); c.lineTo(q.w - 10, Y(0)); c.stroke();
      c.strokeStyle = K.acc; c.lineWidth = N > 600 ? 1 : 1.8; c.beginPath(); for (i = 0; i <= N; i++) i ? c.lineTo(X(i), Y(W[i])) : c.moveTo(X(i), Y(W[i])); c.stroke();
      if (N <= 32) { c.fillStyle = K.acc; for (i = 0; i <= N; i++) { c.beginPath(); c.arc(X(i), Y(W[i]), 2.5, 0, PI2); c.fill(); } }
      c.fillStyle = K.mut; c.fillText('W(t)', 38, 14); c.fillText('t = 1', q.w - 40, Y(0) + 14);
      w.leitura([['Δt = 1/N', fmt(1 / N, 5)], ['W(1) (não muda com N)', fmt(W[N])], ['Σ ΔW² (variação quadrática)', fmt(Q)], ['Σ |ΔW| (comprimento)', fmt(V, 1)], ['desvio teórico de Σ ΔW²', fmt(Math.sqrt(2 / N))]]);
    };
    sorteia(); w.desenha();
  }

  // ---------- 4. intervalos e CV ----------
  function intervalos(r) {
    var w = base(r, 'o mesmo número médio de eventos, três jeitos de espalhá-los', 'Cada risco vertical é um evento (uma “reversão”). Os três geradores têm intervalo médio 1; o que muda é a dispersão relativa — o CV.', 250);
    w.escolha('modo', 'Como os intervalos são gerados', [['exp', 'sem memória (exponencial / Poisson)'], ['reg', 'relógio com tremor (quase periódico)'], ['mis', 'mistura de dois ritmos (taxa que muda)']]);
    w.slider('p', 'tremor / contraste', 0.05, 0.95, 0.05, 0.25, 2);
    var semente = 7; w.botao('🎲 Novo sorteio', function () { semente = Math.floor(Math.random() * 1e9); w.desenha(); });
    w.desenha = function () {
      var K = cores(), q = tela(w.cvs, w.altura), c = q.c, u = rng(semente), v = [], i, p = w.vals.p, n = 400;
      for (i = 0; i < n; i++) {
        if (w.vals.modo === 'exp') v.push(-Math.log(1 - u()));
        else if (w.vals.modo === 'reg') v.push(Math.max(0.02, 1 + p * gauss(u)));
        else { var lento = u() < 0.5, m1 = 1 + p, m2 = 1 - p; v.push(-Math.log(1 - u()) * (lento ? m1 : m2)); }
      }
      // faixa de eventos (primeiros 60 de tempo)
      var tt = 0, larg = q.w - 44; c.fillStyle = K.bg2; c.fillRect(34, 14, larg, 46); c.strokeStyle = K.acc; c.lineWidth = 1.4;
      for (i = 0; i < n && tt < 60; i++) { tt += v[i]; var xx = 34 + tt / 60 * larg; if (xx < 34 + larg) { c.beginPath(); c.moveTo(xx, 16); c.lineTo(xx, 58); c.stroke(); } }
      c.fillStyle = K.mut; c.fillText('linha do tempo: os primeiros 60 intervalos médios', 34, 76);
      eixos(c, K, 34, q.h - 26, q.w - 10, 96); histograma(c, K, v, 34, 96, larg, q.h - 122, 40, 4, K.acc3);
      c.strokeStyle = K.acc2; c.lineWidth = 1.6; c.beginPath(); var bw = 4 / 40, pico = 0, bins = new Array(40).fill(0); v.forEach(function (z) { var k = Math.floor(z / 4 * 40); if (k < 40) bins[k]++; }); pico = Math.max.apply(null, bins);
      for (i = 0; i <= 100; i++) { var z = i * 4 / 100, dens = Math.exp(-z) * n * bw, yy = q.h - 26 - dens / pico * (q.h - 126); i ? c.lineTo(34 + z / 4 * larg, yy) : c.moveTo(34 + z / 4 * larg, yy); } c.stroke();
      c.fillStyle = K.mut; c.fillText('histograma dos intervalos (curva: exponencial de média 1)', 34, q.h - 8);
      w.leitura([['intervalos', String(n)], ['média', fmt(media(v))], ['desvio padrão', fmt(desvio(v))], ['CV = desvio / média', fmt(cv(v))]]);
    };
    w.desenha();
  }

  // ---------- 5. projeção de Fourier ----------
  function projecao(r) {
    var w = base(r, 'medir uma oscilação escondida', 'Sinal x(t) = μ + A·cos(ωt − δ) + ruído, com período 1. À esquerda, o sinal (roxo) e o cosseno de referência (tracejado). À direita, o coeficiente complexo C estimado pela projeção: o comprimento da seta é a amplitude, o ângulo carrega o atraso.', 280);
    w.slider('A', 'amplitude A', 0, 2, 0.05, 1, 2); w.slider('d', 'atraso δ (rad)', -3.1, 3.1, 0.05, 0.8, 2); w.slider('s', 'ruído', 0, 2, 0.05, 0.3, 2); w.slider('m', 'ciclos na janela', 1, 8, 0.25, 4, 2); w.slider('mu', 'média μ', -1, 1, 0.05, 0, 2);
    w.marca('cen', 'subtrair a média amostral antes de projetar', false);
    var semente = 11; w.botao('🎲 Novo ruído', function () { semente = Math.floor(Math.random() * 1e9); w.desenha(); });
    w.desenha = function () {
      var K = cores(), q = tela(w.cvs, w.altura), c = q.c, N = 480, L = w.vals.m, u = rng(semente), x = [], i, re = 0, im = 0, mb = 0;
      for (i = 0; i < N; i++) { var t = i * L / N; x.push(w.vals.mu + w.vals.A * Math.cos(PI2 * t - w.vals.d) + w.vals.s * gauss(u)); mb += x[i] / N; }
      for (i = 0; i < N; i++) { var tt = i * L / N, xi = w.vals.cen ? x[i] - mb : x[i]; re += xi * Math.cos(PI2 * tt); im -= xi * Math.sin(PI2 * tt); }
      re *= 2 / N; im *= 2 / N; var mod = Math.hypot(re, im), atr = Math.atan2(-im, re);
      var wE = q.w * 0.62, X = function (k) { return 34 + k / N * (wE - 50); }, Y = function (v) { return q.h / 2 - v / 3.6 * (q.h / 2 - 12); };
      c.strokeStyle = K.line; c.beginPath(); c.moveTo(34, Y(0)); c.lineTo(wE - 16, Y(0)); c.stroke();
      c.setLineDash([5, 4]); c.strokeStyle = K.acc2; c.lineWidth = 1.3; c.beginPath(); for (i = 0; i < N; i++) { var y = Math.cos(PI2 * i * L / N); i ? c.lineTo(X(i), Y(y)) : c.moveTo(X(i), Y(y)); } c.stroke(); c.setLineDash([]);
      c.strokeStyle = K.acc; c.lineWidth = 1.3; c.beginPath(); for (i = 0; i < N; i++) i ? c.lineTo(X(i), Y(x[i])) : c.moveTo(X(i), Y(x[i])); c.stroke();
      c.fillStyle = K.mut; c.fillText('x(t) e cos(ωt)', 38, 14);
      var cx = wE + (q.w - wE) / 2, cy = q.h / 2, R = Math.min((q.w - wE) / 2 - 16, q.h / 2 - 22), esc = R / 2.2;
      c.strokeStyle = K.line; c.beginPath(); c.arc(cx, cy, esc, 0, PI2); c.moveTo(cx - R, cy); c.lineTo(cx + R, cy); c.moveTo(cx, cy - R); c.lineTo(cx, cy + R); c.stroke();
      c.strokeStyle = K.acc3; c.lineWidth = 1; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + w.vals.A * Math.cos(-w.vals.d) * esc, cy - w.vals.A * Math.sin(-w.vals.d) * esc); c.stroke(); c.setLineDash([]);
      c.strokeStyle = K.acc; c.lineWidth = 2.6; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + re * esc, cy - im * esc); c.stroke(); c.fillStyle = K.acc; c.beginPath(); c.arc(cx + re * esc, cy - im * esc, 4, 0, PI2); c.fill();
      c.fillStyle = K.mut; c.fillText('Re C', cx + R - 26, cy - 5); c.fillText('Im C', cx + 5, cy - R + 10); c.fillText('círculo: |C| = 1', cx - R, cy + R + 12);
      w.leitura([['|C| estimado', fmt(mod)], ['amplitude verdadeira', fmt(w.vals.A, 2)], ['atraso estimado', fmt(atr) + ' rad'], ['atraso verdadeiro', fmt(w.vals.d, 2) + ' rad'], ['ciclos inteiros?', Math.abs(L - Math.round(L)) < 1e-9 ? 'sim' : 'não (há vazamento)']]);
    };
    w.desenha();
  }

  // ---------- 6. estatística circular ----------
  function circulo(r) {
    var w = base(r, 'quando os eventos acontecem dentro do ciclo?', 'Cada ponto é a fase de um evento no relógio da força. A seta é o vetor médio; seu comprimento é R (0 = espalhado, 1 = todos na mesma fase). Reduza N e sorteie várias vezes com concentração zero.', 300);
    w.slider('N', 'eventos N', 1, 200, 1, 20, 0); w.slider('k', 'concentração', 0, 8, 0.1, 0, 1);
    w.marca('dois', 'duas direções de transição em fases opostas', false);
    var semente = 3; w.botao('🎲 Novo sorteio', function () { semente = Math.floor(Math.random() * 1e9); w.desenha(); });
    w.desenha = function () {
      var K = cores(), q = tela(w.cvs, w.altura), c = q.c, u = rng(semente), N = w.vals.N, k = w.vals.k, i, cx = q.w / 2, cy = q.h / 2, R = q.h / 2 - 26;
      var g = [[], []];
      for (i = 0; i < N; i++) { var grp = w.vals.dois ? i % 2 : 0, th = k > 0 ? 0.9 + gauss(u) / Math.sqrt(k) : PI2 * u(); if (grp) th += Math.PI; g[grp].push(th); }
      function res(v) { var a = 0, b = 0; v.forEach(function (t) { a += Math.cos(t); b += Math.sin(t); }); return v.length ? [a / v.length, b / v.length] : [0, 0]; }
      c.strokeStyle = K.line; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, R, 0, PI2); c.stroke();
      c.fillStyle = K.mut; c.fillText('fase 0', cx + R + 6, cy + 4); c.fillText('π/2', cx - 8, cy - R - 6); c.fillText('π', cx - R - 16, cy + 4);
      [K.acc, K.acc2].forEach(function (cor, n) { c.fillStyle = cor; g[n].forEach(function (t, j) { var rr = R + (j % 3) * 4 - 4; c.globalAlpha = .75; c.beginPath(); c.arc(cx + rr * Math.cos(t), cy - rr * Math.sin(t), 3.2, 0, PI2); c.fill(); }); c.globalAlpha = 1; });
      function seta(v, cor, lw) { c.strokeStyle = cor; c.lineWidth = lw; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + v[0] * R, cy - v[1] * R); c.stroke(); }
      var todos = g[0].concat(g[1]), zt = res(todos), z0 = res(g[0]), z1 = res(g[1]);
      if (w.vals.dois) { seta(z0, K.acc, 1.6); seta(z1, K.acc2, 1.6); }
      seta(zt, K.ink, 3);
      var L = [['R agrupado', fmt(Math.hypot(zt[0], zt[1]))]];
      if (w.vals.dois) L.push(['R direção A', fmt(Math.hypot(z0[0], z0[1]))], ['R direção B', fmt(Math.hypot(z1[0], z1[1]))]);
      L.push(['escala do acaso 1/√N', fmt(1 / Math.sqrt(N))]); w.leitura(L);
    };
    w.desenha();
  }

  // ---------- 7. Kramers ----------
  function kramers(r) {
    var w = base(r, 'quanto o ruído encurta a espera', 'Aproximação de Kramers para a = b₀ = 1: τ_K ≈ (π/√2)·exp(ΔU/D), com ΔU = 1/4 e D = σ²/2. O eixo vertical é logarítmico: cada divisão multiplica o tempo por 10.', 250);
    w.slider('s', 'ruído σ', 0.15, 0.9, 0.005, 0.35, 3);
    w.desenha = function () {
      var K = cores(), q = tela(w.cvs, w.altura), c = q.c, f = function (s) { return Math.PI / Math.SQRT2 * Math.exp(0.25 / (s * s / 2)); };
      var X = function (s) { return 46 + (s - 0.15) / 0.75 * (q.w - 60); }, Y = function (v) { return q.h - 26 - Math.min(10, Math.log10(v)) / 10 * (q.h - 44); };
      for (var e = 0; e <= 10; e += 2) { c.strokeStyle = K.line; c.beginPath(); c.moveTo(46, Y(Math.pow(10, e))); c.lineTo(q.w - 14, Y(Math.pow(10, e))); c.stroke(); c.fillStyle = K.mut; c.fillText('10' + (e ? ['', '', '²', '', '⁴', '', '⁶', '', '⁸', '', '¹⁰'][e] : '⁰'), 8, Y(Math.pow(10, e)) + 4); }
      c.strokeStyle = K.acc; c.lineWidth = 2.4; c.beginPath(); for (var i = 0; i <= 200; i++) { var s = 0.15 + i * 0.75 / 200; i ? c.lineTo(X(s), Y(f(s))) : c.moveTo(X(s), Y(f(s))); } c.stroke();
      var s0 = w.vals.s; c.fillStyle = K.acc2; c.beginPath(); c.arc(X(s0), Y(f(s0)), 6, 0, PI2); c.fill();
      c.fillStyle = K.mut; c.fillText('σ →', q.w - 40, q.h - 8); c.fillText('τ_K (unidades do modelo)', 50, 14);
      w.leitura([['D = σ²/2', fmt(s0 * s0 / 2, 4)], ['expoente ΔU/D', fmt(0.25 / (s0 * s0 / 2), 2)], ['τ_K', f(s0) < 1e6 ? fmt(f(s0), 1) : f(s0).toExponential(2).replace('.', ',')]]);
    };
    w.desenha();
  }

  // ---------- 8. segmentos de Welch ----------
  function welch(r) {
    var w = base(r, 'fatiar um registro em segmentos', 'Registro do smoke de robustez: N = 360.002 amostras, Δt = 0,05 (f_s = 20). Escolha o tamanho K do segmento e a sobreposição; cada barra é um segmento que entra na média de Welch.', 220);
    w.escolha('K', 'Tamanho do segmento K', [['131072', '131.072'], ['32768', '32.768'], ['65536', '65.536'], ['262144', '262.144']]);
    w.escolha('q', 'Sobreposição', [['0.5', '50%'], ['0', '0%'], ['0.75', '75%']]);
    w.desenha = function () {
      var K = cores(), t = tela(w.cvs, w.altura), c = t.c, N = 360002, Kk = +w.vals.K, q = +w.vals.q, H = Kk - Math.round(q * Kk), M = 1 + Math.floor((N - Kk) / H), larg = t.w - 44;
      c.fillStyle = K.bg2; c.fillRect(34, 16, larg, 16); c.fillStyle = K.mut; c.fillText('registro inteiro (N amostras)', 34, 12);
      var linhas = Math.min(M, 14), ah = Math.min(16, (t.h - 60) / linhas - 3);
      for (var i = 0; i < M; i++) { var y = 44 + (i % linhas) * (ah + 3); c.fillStyle = i % 2 ? K.acc3 : K.acc; c.globalAlpha = .8; c.fillRect(34 + i * H / N * larg, y, Kk / N * larg, ah); } c.globalAlpha = 1;
      var sobra = N - ((M - 1) * H + Kk); if (sobra > 0) { c.fillStyle = K.acc2; c.globalAlpha = .5; c.fillRect(34 + (N - sobra) / N * larg, 16, sobra / N * larg, 16); c.globalAlpha = 1; c.fillStyle = K.mut; c.fillText('laranja: amostras finais fora da média', 34 + larg - 220, t.h - 6); }
      w.leitura([['avanço H', H.toLocaleString('pt-BR')], ['segmentos M', String(M)], ['resolução Δf = f_s/K', (20 / Kk).toExponential(3).replace('.', ',')], ['duração do segmento', fmt(Kk * 0.05, 1)], ['banda ±2Δf', (40 / Kk).toExponential(3).replace('.', ',')]]);
    };
    w.desenha();
  }

  var TODOS = { potencial: potencial, trajetoria: trajetoria, passeio: passeio, intervalos: intervalos, projecao: projecao, circulo: circulo, kramers: kramers, welch: welch };
  GUIA.complemento = r => {r.classList.add("widget"); TODOS[r.dataset.widget](r)};
})();
