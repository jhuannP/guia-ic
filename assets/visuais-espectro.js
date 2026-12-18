/* Guia narrado da IC — visuais de frequência e fase: soma de ondas, vetor girante, projeção,
   Welch com bandas de SNR e relógio de fases. Todos são ilustrações com sinais sintéticos gerados aqui. */
(function () {
  'use strict';
  var G = window.GUIA, U = G.util, PI = Math.PI;

  // ---------- somar ondas e ler a receita ----------
  // passo 0: uma onda; 1: duas; 2: três e a soma; 3: o espectro (a receita)
  G.visual('ondas', function () {
    var C = [[1, 1.0, 0], [3, 0.55, 0.6], [7, 0.3, 1.9]];
    return function (g) {
      var k = g.cor, cores = [k.azul, k.verde, k.rosa], n = Math.min(3, g.passo + 1), larg = g.passo >= 3 ? 560 : 900, des = g.t * 0.35;
      g.titulo('Todo sinal é uma soma de ondas simples', 'Cada onda tem um ritmo (frequência), um tamanho (amplitude) e um atraso (fase).');
      for (var i = 0; i < 3; i++) {
        var a = i < n ? U.entra(i === g.passo ? g.tp : 9) : 0.12, e = g.eixos({ x: 50, y: 112 + i * 92, w: larg, h: 76, xr: [0, 1], yr: [-1.1, 1.1], semDesenho: true });
        g.lin([e.x, e.Y(0), e.x + e.w, e.Y(0)], { cor: k.linha, larg: 1 });
        (function (c) { g.curva(function (x) { return c[1] * Math.cos(2 * PI * c[0] * (x - des) - c[2]); }, e, 0, 1, 160, { cor: cores[i], larg: 2.6, alfa: a }); })(C[i]);
        g.rotulo('ritmo ' + C[i][0] + ' · tamanho ' + U.num(C[i][1], 2), e.x + 4, e.y + 12, { tam: 13, cor: cores[i], alfa: a, fundo: k.painel });
      }
      var s = g.eixos({ x: 50, y: 412, w: larg, h: 150, xr: [0, 1], yr: [-2, 2], semDesenho: true }), as = g.passo >= 2 ? 1 : 0.5;
      g.ret(s.x, s.y, s.w, s.h, { cor: k.painel2, raio: 8 });
      g.curva(function (x) { var y = 0; for (var j = 0; j < n; j++) y += C[j][1] * Math.cos(2 * PI * C[j][0] * (x - des) - C[j][2]); return y; }, s, 0, 1, 220, { cor: k.roxo, larg: 3.2, alfa: as });
      g.txt('a soma: o sinal que eu de fato observo', s.x + 10, s.y + 22, { tam: 15, peso: 700, cor: k.roxo });
      if (g.passo >= 3) { var a3 = U.entra(g.tp, 0.1, 0.8), b = g.eixos({ x: 680, y: 180, w: 270, h: 340, xr: [0, 9], yr: [0, 1.15], gradeX: [1, 3, 5, 7], alfa: a3, xl: 'ritmo (frequência)', yl: 'tamanho de cada ingrediente' });
        C.forEach(function (c, i) { var alt = c[1] * U.entra(g.tp, 0.3 + i * 0.3, 0.6); g.ret(b.X(c[0]) - 14, b.Y(alt), 28, b.y + b.h - b.Y(alt), { cor: cores[i], raio: 4, alfa: a3 }); });
        g.rotulo('a receita do sinal: o espectro', 815, 128, { al: 'center', tam: 15, alfa: a3 }); }
    };
  });

  // ---------- vetor girante: amplitude e atraso ----------
  // passo 0: o vetor gira e desenha a onda; 1: o tamanho do vetor é a amplitude; 2: o atraso em relação ao compasso
  G.visual('fasor', function () {
    return function (g) {
      var k = g.cor, cx = 230, cy = 320, R = 150, A = 0.78, delta = 1.0, w = 1.5, ang = w * g.t;
      g.titulo('Dois números descrevem uma oscilação', 'Amplitude: o tamanho do vetor. Fase: quanto ele está atrasado em relação ao compasso.');
      g.circ(cx, cy, R, { borda: k.linha, larg: 2 }); g.lin([cx - R - 20, cy, cx + R + 20, cy], { cor: k.linha, larg: 1 }); g.lin([cx, cy - R - 20, cx, cy + R + 20], { cor: k.linha, larg: 1 });
      var fx = cx + R * Math.cos(ang), fy = cy - R * Math.sin(ang), rx = cx + R * A * Math.cos(ang - delta), ry = cy - R * A * Math.sin(ang - delta);
      if (g.passo >= 2) { g.seta(cx, cy, fx, fy, { cor: k.laranja, larg: 4, alfa: U.entra(g.tp) }); g.c.beginPath(); g.c.arc(cx, cy, 46, -ang, -(ang - delta)); g.c.strokeStyle = k.ouro; g.c.lineWidth = 4; g.c.globalAlpha = U.entra(g.tp); g.c.stroke(); g.c.globalAlpha = 1; g.txt('atraso', cx + 62 * Math.cos(ang - delta / 2), cy - 62 * Math.sin(ang - delta / 2) + 5, { tam: 15, peso: 700, cor: k.ouro, al: 'center', alfa: U.entra(g.tp) }); }
      g.seta(cx, cy, rx, ry, { cor: k.roxo, larg: 5 });
      var e = g.eixos({ x: 470, y: 150, w: 490, h: 340, xr: [0, 4 * PI], yr: [-1.15, 1.15], semDesenho: true });
      g.lin([e.x, e.Y(0), e.x + e.w, e.Y(0)], { cor: k.linha, larg: 1 });
      if (g.passo >= 2) g.curva(function (x) { return Math.cos(ang - x); }, e, 0, 4 * PI, 160, { cor: k.laranja, larg: 2.2, alfa: 0.75 * U.entra(g.tp) });
      g.curva(function (x) { return A * Math.cos(ang - delta - x); }, e, 0, 4 * PI, 160, { cor: k.roxo, larg: 3.2 });
      g.lin([ry === ry ? rx : rx, ry, e.x, e.Y(A * Math.cos(ang - delta))], { cor: k.roxo2, larg: 1.2, trac: [4, 4] }); g.circ(e.x, e.Y(A * Math.cos(ang - delta)), 6, { cor: k.roxo });
      if (g.passo >= 1) { var a1 = U.entra(g.passo === 1 ? g.tp : 9); g.seta(e.x + e.w - 30, e.Y(0), e.x + e.w - 30, e.Y(A), { cor: k.roxo, larg: 2.5, alfa: a1 }); g.rotulo('amplitude = ' + U.num(A, 2), e.x + e.w - 44, e.Y(A / 2) + 6, { al: 'right', cor: k.roxo, alfa: a1 }); }
      g.rotulo('resposta do sistema', 470, 540, { cor: k.roxo }); if (g.passo >= 2) g.rotulo('compasso (a força)', 690, 540, { cor: k.laranja, alfa: U.entra(g.tp) });
    };
  });

  // ---------- projeção: como isolar o ingrediente de uma frequência ----------
  // passo 0: o sinal com ruído; 1: multiplico pelo cosseno e tiro a média; 2: o mesmo com o seno; 3: os dois viram amplitude e fase
  G.visual('projecao', function () {
    var r = U.rng(14), N = 400, ciclos = 4, A = 0.8, fi = 1.0, x = [], i, a = 0, b = 0;
    for (i = 0; i < N; i++) { var t = i / N; x.push(0.3 + A * Math.cos(2 * PI * ciclos * t - fi) + 0.55 * r.g()); }
    for (i = 0; i < N; i++) { a += 2 / N * x[i] * Math.cos(2 * PI * ciclos * i / N); b += 2 / N * x[i] * Math.sin(2 * PI * ciclos * i / N); }
    return function (g) {
      var k = g.cor, e = g.eixos({ x: 50, y: 116, w: 620, h: 190, xr: [0, N], yr: [-2.4, 2.8], semDesenho: true }), p = [], q = [], j;
      g.titulo('Como eu peso o ingrediente de um ritmo', 'Multiplico o sinal pela onda de teste e tiro a média em ciclos inteiros.');
      g.ret(e.x, e.y, e.w, e.h, { cor: k.painel2, raio: 8 });
      for (j = 0; j < N; j++) p.push(e.X(j), e.Y(x[j])); g.lin(p, { cor: k.roxo, larg: 1.6 }); g.txt('sinal medido: um ritmo escondido no ruído', e.x + 10, e.y + 22, { tam: 15, peso: 700, cor: k.roxo });
      if (g.passo >= 1 && g.passo < 3) { var seno = g.passo === 2, f = seno ? Math.sin : Math.cos, cor = seno ? k.verde : k.laranja, d = g.eixos({ x: 50, y: 330, w: 620, h: 190, xr: [0, N], yr: [-2.4, 2.8], semDesenho: true }), nn = Math.floor(N * U.lim(g.tp / 2.5, 0, 1)), soma = 0;
        g.ret(d.x, d.y, d.w, d.h, { cor: k.painel2, raio: 8 });
        g.curva(function (v) { return 0.9 * f(2 * PI * ciclos * v / N); }, e, 0, N, 200, { cor: cor, larg: 2.4, alfa: 0.9 });
        q.push(d.X(0), d.Y(0)); for (j = 0; j < nn; j++) { var pr = x[j] * f(2 * PI * ciclos * j / N); q.push(d.X(j), d.Y(pr)); soma += pr; } q.push(d.X(Math.max(0, nn - 1)), d.Y(0));
        g.lin(q, { cor: cor, larg: 1.4, preenche: cor, alfa: 0.55, fecha: true });
        g.lin([d.x, d.Y(0), d.x + d.w, d.Y(0)], { cor: k.suave, larg: 1 });
        g.txt('sinal × ' + (seno ? 'seno' : 'cosseno') + ' de teste: o que sobra acima e abaixo de zero', d.x + 10, d.y + 22, { tam: 15, peso: 700, cor: cor });
        g.txt((seno ? 'b' : 'a') + ' = 2 × média', 710, 380, { tam: 18, cor: k.suave }); g.txt(U.num(nn ? 2 * soma / nn : 0, 2), 710, 440, { tam: 56, peso: 800, cor: cor }); }
      g.txt('a (parte em cosseno)', 710, 150, { tam: 16, cor: k.suave }); g.txt(g.passo >= 1 ? U.num(a, 2) : '?', 710, 190, { tam: 34, peso: 700, cor: k.laranja });
      g.txt('b (parte em seno)', 710, 235, { tam: 16, cor: k.suave }); g.txt(g.passo >= 2 ? U.num(b, 2) : '?', 710, 275, { tam: 34, peso: 700, cor: k.verde });
      if (g.passo >= 3) { var a3 = U.entra(g.tp), cx = 250, cy = 430, R = 110; g.circ(cx, cy, R, { borda: k.linha, larg: 2, alfa: a3 }); g.lin([cx - R - 15, cy, cx + R + 15, cy], { cor: k.linha, larg: 1 }); g.lin([cx, cy - R - 15, cx, cy + R + 15], { cor: k.linha, larg: 1 });
        g.seta(cx, cy, cx + R * a, cy, { cor: k.laranja, larg: 4, alfa: a3 }); g.seta(cx + R * a, cy, cx + R * a, cy - R * b, { cor: k.verde, larg: 4, alfa: a3 }); g.seta(cx, cy, cx + R * a, cy - R * b, { cor: k.roxo, larg: 5, alfa: a3 });
        g.txt('amplitude = √(a² + b²) = ' + U.num(Math.sqrt(a * a + b * b), 2), 420, 400, { tam: 22, peso: 700, cor: k.roxo, alfa: a3 }); g.txt('valor verdadeiro que escondi no sinal: ' + U.num(A, 2), 420, 432, { tam: 16, cor: k.suave, alfa: a3 });
        g.txt('fase = ângulo do vetor = ' + U.num(Math.atan2(b, a), 2) + ' rad', 420, 480, { tam: 22, peso: 700, cor: k.roxo, alfa: a3 }); g.txt('valor verdadeiro: ' + U.num(fi, 2) + ' rad', 420, 512, { tam: 16, cor: k.suave, alfa: a3 }); }
    };
  });

  // ---------- Welch: fatiar, janelar, promediar; depois as bandas da SNR ----------
  // passo 0: o registro; 1: as fatias com a janela; 2: o espectro de uma fatia só (ruidoso); 3: a média; 4: alvo e fundo
  G.visual('welch', function () {
    var r = U.rng(23), N = 2048, K = 256, salto = 128, alvo = 16, nb = 44, x = [], y = 0, i, j, b;
    for (i = 0; i < N; i++) { y = 0.9 * y + 0.5 * r.g(); x.push(y + 0.85 * Math.cos(2 * PI * alvo * i / K)); }
    var M = 1 + Math.floor((N - K) / salto), per = [], med = [], han = [], en = 0;
    for (i = 0; i < K; i++) { han.push(0.5 - 0.5 * Math.cos(2 * PI * i / (K - 1))); en += han[i] * han[i]; }
    for (j = 0; j < M; j++) {
      var seg = x.slice(j * salto, j * salto + K), mu = U.media(seg), P = [];
      for (b = 1; b <= nb; b++) { var re = 0, im = 0; for (i = 0; i < K; i++) { var v = (seg[i] - mu) * han[i], a = 2 * PI * b * i / K; re += v * Math.cos(a); im -= v * Math.sin(a); } P.push((re * re + im * im) / en); }
      per.push(P);
    }
    for (b = 0; b < nb; b++) { var s = 0; for (j = 0; j < M; j++) s += per[j][b]; med.push(s / M); }
    var alvoB = [], fundo = []; for (b = 1; b <= nb; b++) { var d = Math.abs(b - alvo); if (d <= 2) alvoB.push(med[b - 1]); else if (d >= 4 && d <= 12) fundo.push(med[b - 1]); }
    fundo.sort(function (p, q) { return p - q; }); var mediana = fundo[Math.floor(fundo.length / 2)], snr = 10 * Math.log(U.media(alvoB) / mediana) / Math.LN10;
    return function (g) {
      var k = g.cor;
      g.titulo('Do sinal ao espectro: o método de Welch', 'Fatiar o registro, suavizar as pontas de cada fatia, calcular o espectro de cada uma e tirar a média.');
      var e = g.eixos({ x: 50, y: 116, w: 900, h: 140, xr: [0, N], yr: [-3.6, 3.6], semDesenho: true }), p = [];
      g.ret(e.x, e.y, e.w, e.h, { cor: k.painel2, raio: 8 });
      for (i = 0; i < N; i += 2) p.push(e.X(i), e.Y(x[i])); g.lin(p, { cor: k.roxo, larg: 1.2 });
      var atual = Math.floor((g.passo === 2 ? g.tp * 1.6 : g.t * 2.2) % M);
      if (g.passo >= 1) { for (j = 0; j < M; j++) g.ret(e.X(j * salto), e.y + 4 + (j % 2) * 5, e.X(K) - e.X(0), e.h - 12, { borda: j === atual ? k.laranja : k.roxo2, larg: j === atual ? 3 : 1, raio: 6, alfa: j === atual ? 1 : 0.28 });
        var hp = []; for (i = 0; i < K; i += 4) hp.push(e.X(atual * salto + i), e.Y(-3.3 + 6.6 * han[i])); g.lin(hp, { cor: k.laranja, larg: 2.4 }); g.txt(M + ' fatias de ' + K + ' pontos, sobrepostas pela metade; em laranja, a janela que suaviza as pontas', e.x, e.y + e.h + 20, { tam: 14, cor: k.suave }); }
      else g.txt('um registro longo: ruído com um ritmo fraco escondido', e.x, e.y + e.h + 20, { tam: 14, cor: k.suave });
      if (g.passo < 2) return;
      var f = g.eixos({ x: 90, y: 320, w: 860, h: 220, xr: [1, nb], yr: [-1.6, 2.2], xl: 'frequência →', yl: 'potência em cada frequência (escala logarítmica)' });
      function esp(P, o) { var q = []; for (b = 0; b < nb; b++) q.push(f.X(b + 1), f.Y(U.lim(Math.log(P[b]) / Math.LN10, -1.6, 2.2))); g.lin(q, o); }
      if (g.passo === 2) { esp(per[atual], { cor: k.laranja, larg: 2.2 }); g.rotulo('espectro de uma fatia só: muito irregular', 520, 348, { al: 'center', cor: k.laranja }); }
      else { for (j = 0; j < M; j += 2) esp(per[j], { cor: k.roxo2, larg: 1, alfa: 0.22 }); esp(med, { cor: k.roxo, larg: 3.6 }); if (g.passo === 3) g.rotulo('média das ' + M + ' fatias: o pico aparece', 520, 348, { al: 'center', cor: k.roxo }); }
      if (g.passo >= 4) { var a4 = U.entra(g.tp), yb = f.y + 8, hb = f.h - 8;
        g.ret(f.X(alvo - 2.5), yb, f.X(alvo + 2.5) - f.X(alvo - 2.5), hb, { cor: k.laranja, raio: 4, alfa: 0.22 * a4 }); g.ret(f.X(alvo - 12.5), yb, f.X(alvo - 3.5) - f.X(alvo - 12.5), hb, { cor: k.azul, raio: 4, alfa: 0.16 * a4 }); g.ret(f.X(alvo + 3.5), yb, f.X(alvo + 12.5) - f.X(alvo + 3.5), hb, { cor: k.azul, raio: 4, alfa: 0.16 * a4 });
        g.txt('alvo', f.X(alvo), yb + 18, { tam: 15, peso: 700, cor: k.laranja, al: 'center', alfa: a4 }); g.txt('fundo', f.X(alvo - 8), yb + 18, { tam: 15, peso: 700, cor: k.azul, al: 'center', alfa: a4 }); g.txt('fundo', f.X(alvo + 8), yb + 18, { tam: 15, peso: 700, cor: k.azul, al: 'center', alfa: a4 });
        g.rotulo('relação sinal-ruído desta ilustração: ' + U.num(snr, 1) + ' dB', 950, f.y - 8, { al: 'right', tam: 16, alfa: a4 }); }
    };
  });

  // ---------- relógio de fases: em que hora do ciclo acontecem as inversões ----------
  // passo 0: fases ao acaso; 1: presas ao compasso, separadas por direção; 2: as duas direções misturadas; 3: poucos eventos ao acaso
  G.visual('relogio', function () {
    var r = U.rng(33), conj = [[], [], [], []], i;
    for (i = 0; i < 90; i++) conj[0].push([r.u() * 2 * PI, i % 2 ? 1 : -1]);
    for (i = 0; i < 90; i++) { var d = i % 2 ? 1 : -1; conj[1].push([(d > 0 ? 0.7 : 0.7 + PI) + 0.42 * r.g(), d]); }
    conj[2] = conj[1]; for (i = 0; i < 6; i++) conj[3].push([r.u() * 2 * PI, 1]);
    function resultante(lista) { var c = 0, s = 0; lista.forEach(function (e) { c += Math.cos(e[0]); s += Math.sin(e[0]); }); return lista.length ? [c / lista.length, s / lista.length] : [0, 0]; }
    var TIT = ['Sem compasso: inversões em qualquer hora do ciclo', 'Com compasso: cada direção tem a sua hora', 'Se eu misturar as direções, elas se cancelam', 'Com poucos eventos, o acaso também parece alinhado'];
    return function (g) {
      var k = g.cor, q = Math.min(g.passo, 3), lista = conj[q], cx = 300, cy = 335, R = 185, n = Math.floor(lista.length * U.lim(g.tp / 2.2, 0, 1)), vis = lista.slice(0, n), junta = q === 2 || q === 0 || q === 3;
      g.titulo('O relógio de fases', TIT[q]);
      g.circ(cx, cy, R, { borda: k.suave, larg: 2 });
      ['início', '¼', '½', '¾'].forEach(function (t, j) { var a = j * PI / 2; g.txt(t, cx + (R + 34) * Math.cos(a) - (j === 0 ? 6 : 0), cy - (R + 22) * Math.sin(a) + 6, { tam: 14, cor: k.suave, al: j === 0 ? 'left' : 'center' }); g.lin([cx + (R - 8) * Math.cos(a), cy - (R - 8) * Math.sin(a), cx + (R + 8) * Math.cos(a), cy - (R + 8) * Math.sin(a)], { cor: k.suave, larg: 2 }); });
      var pont = g.t * 0.8; g.lin([cx, cy, cx + R * 0.92 * Math.cos(pont), cy - R * 0.92 * Math.sin(pont)], { cor: k.linha, larg: 2 });
      vis.forEach(function (e, j) { var rr = R - 14 - (j % 5) * 9; g.circ(cx + rr * Math.cos(e[0]), cy - rr * Math.sin(e[0]), 6, { cor: e[1] > 0 ? k.azul : k.rosa, alfa: 0.85 }); });
      function vetor(l, cor, nome, linha) { var v = resultante(l), Rm = Math.sqrt(v[0] * v[0] + v[1] * v[1]); if (l.length > 1) g.seta(cx, cy, cx + R * v[0], cy - R * v[1], { cor: cor, larg: 6, ponta: 16 }); g.txt(nome, 620, 220 + linha * 96, { tam: 17, cor: k.suave }); g.txt('R = ' + (l.length ? U.num(Rm, 2) : '…'), 620, 262 + linha * 96, { tam: 38, peso: 800, cor: cor }); }
      if (junta) vetor(vis, k.roxo, q === 3 ? 'concordância de só ' + lista.length + ' eventos' : 'concordância de todos os eventos', 0);
      else { vetor(vis.filter(function (e) { return e[1] > 0; }), k.azul, 'inversões que sobem', 0); vetor(vis.filter(function (e) { return e[1] < 0; }), k.rosa, 'inversões que descem', 1); }
      g.txt('R mede a concordância das fases: 0 quer dizer espalhadas, 1 quer dizer todas na mesma hora.', 620, 470, { tam: 16, cor: k.suave, maxW: 330 });
      g.txt('Fases sorteadas para a ilustração; não são eventos do projeto.', 620, 560, { tam: 14, cor: k.suave, maxW: 330 });
    };
  });
})();
