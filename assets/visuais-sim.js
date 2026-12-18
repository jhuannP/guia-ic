/* Guia narrado da IC — visuais com simulação ao vivo e com dados preservados do projeto.
   As simulações são ilustrações didáticas em JavaScript: não são o código Julia nem evidência.
   Os visuais 'barras', 'envelope' e 'calor' desenham números copiados de arquivos do repositório (assets/dados.js). */
(function () {
  'use strict';
  var G = window.GUIA, U = G.util, D = G.dados || {};
  var PI = Math.PI;

  // ---------- campo da Terra: dipolo que troca de sentido ----------
  // passo 0: polaridade de hoje; 1: uma inversão acontece; 2: alterna sem parar
  G.visual('dipolo', function () {
    var s = 1, alvo = 1, tTroca = 0, pAnt = -1;
    return function (g) {
      var k = g.cor, cx = 370, cy = 320, R = 92;
      if (g.passo !== pAnt) { pAnt = g.passo; if (g.passo === 0) alvo = 1; if (g.passo === 1) alvo = -1; tTroca = g.t; }
      if (g.passo >= 2 && g.t - tTroca > 3.4) { alvo = -alvo; tTroca = g.t; }
      s += (alvo - s) * Math.min(1, g.dt * 1.6);
      var forca = Math.abs(s), cor = s >= 0 ? k.azul : k.laranja;
      g.titulo('O campo magnético da Terra', 'Parecido com o de um ímã em barra. O sentido pode ser um ou o oposto.');
      [1.5, 2.1, 2.9, 3.9].forEach(function (L) { // linhas de campo de um dipolo: r = L sen²(θ)
        [-1, 1].forEach(function (lado) {
          var p = [];
          for (var i = 6; i <= 94; i++) { var th = PI * i / 100, rr = R * L * Math.sin(th) * Math.sin(th); if (rr < R) continue; p.push(cx + lado * rr * Math.sin(th), cy - rr * Math.cos(th)); }
          g.lin(p, { cor: cor, larg: 2.2, alfa: 0.15 + 0.7 * forca });
          var q = Math.floor(p.length / 4) * 2; if (p.length > 8) { var d = s >= 0 ? 1 : -1; g.seta(p[q], p[q + 1], p[q] + lado * 0.1, p[q + 1] + d * 12, { cor: cor, alfa: 0.2 + 0.8 * forca, ponta: 12 }); }
        });
      });
      g.circ(cx, cy, R, { cor: k.painel2, borda: k.roxo2, larg: 3 });
      g.lin([cx - R * 0.94, cy - 30, cx + R * 0.94, cy - 30], { cor: k.linha, larg: 1.5 }); g.lin([cx - R, cy, cx + R, cy], { cor: k.linha, larg: 1.5 }); g.lin([cx - R * 0.94, cy + 30, cx + R * 0.94, cy + 30], { cor: k.linha, larg: 1.5 });
      g.seta(cx, cy + 46 * s, cx, cy - 46 * s, { cor: cor, larg: 7, ponta: 20 }); // o “ímã equivalente”
      // bússola
      var bx = 770, by = 250; g.circ(bx, by, 74, { cor: k.painel2, borda: k.suave, larg: 2 });
      g.txt('N', bx, by - 84, { tam: 18, peso: 700, al: 'center', cor: k.suave }); g.txt('S', bx, by + 100, { tam: 18, peso: 700, al: 'center', cor: k.suave });
      var ang = -PI / 2 * s + Math.sin(g.t * 5) * 0.06 * (1.2 - forca);
      g.seta(bx - Math.cos(ang) * 50, by - Math.sin(ang) * 50, bx + Math.cos(ang) * 56, by + Math.sin(ang) * 56, { cor: k.rosa, larg: 6, ponta: 18 });
      g.circ(bx, by, 6, { cor: k.tinta });
      g.txt('bússola', bx, by + 132, { tam: 16, cor: k.suave, al: 'center' });
      g.rotulo(forca < 0.5 ? 'em transição: o campo enfraquece' : (s > 0 ? 'polaridade normal (a de hoje)' : 'polaridade reversa'), bx, 470, { al: 'center', tam: 18, cor: forca < 0.5 ? k.suave : cor });
    };
  });

  // ---------- código de barras do GTS2020 (dado do projeto) ----------
  // passo 0: 0–170 Ma; 1: ampliação 0–6,1 Ma; 2: supercron; 3: janela 155–165 Ma; 4: durações (escala log)
  G.visual('barras', function () {
    var ini = 0, fim = 170, dados = D.gts || [];
    var NOMES = [[0, 0.773, 'Brunhes'], [0.773, 2.595, 'Matuyama'], [2.595, 3.596, 'Gauss'], [3.596, 6.023, 'Gilbert']];
    return function (g) {
      var k = g.cor, alvo = g.passo === 1 ? [0, 6.1] : (g.passo === 3 ? [150, 170] : [0, 170]);
      ini += (alvo[0] - ini) * Math.min(1, g.dt * 2.6); fim += (alvo[1] - fim) * Math.min(1, g.dt * 2.6);
      var x0 = 50, w = 900, y0 = 128, h = 110, X = function (ma) { return x0 + (ma - ini) / (fim - ini) * w; };
      g.titulo('170 milhões de anos em um código de barras', '424 intervalos de polaridade. Barra escura: normal. Fundo claro: reversa.');
      g.ret(x0, y0, w, h, { cor: k.painel2, raio: 4 });
      var revela = g.passo === 0 ? ini + (fim - ini) * U.lim(g.t / 2.6, 0, 1) : 1e9;
      g.c.save(); g.c.beginPath(); g.c.rect(x0, y0 - 2, w, h + 4); g.c.clip(); g.c.fillStyle = k.roxo;
      dados.forEach(function (d) { if (d[2] !== 1 || d[1] < ini || d[0] > fim || d[0] > revela) return; var a = X(d[0]), b = X(Math.min(d[1], revela)); g.c.fillRect(a, y0, Math.max(0.6, b - a), h); });
      g.c.restore();
      g.txt(U.num(ini, ini < 1 ? 0 : 0) + ' Ma' + (ini < 0.5 ? ' (hoje)' : ''), x0, y0 - 10, { tam: 15, cor: k.suave }); g.txt(U.num(fim, fim < 10 ? 1 : 0) + ' Ma', x0 + w, y0 - 10, { tam: 15, cor: k.suave, al: 'right' });
      if (g.passo === 1) NOMES.forEach(function (n) { var a = X(n[0]), b = X(n[1]); if (b > x0 + w + 5) return; g.lin([a, y0 + h + 6, a, y0 + h + 16, b, y0 + h + 16, b, y0 + h + 6], { cor: k.suave, larg: 1.4, alfa: U.entra(g.tp, 0.6) }); g.txt(n[2], (a + b) / 2, y0 + h + 38, { tam: 17, peso: 700, al: 'center', alfa: U.entra(g.tp, 0.6) }); });
      if (g.passo === 2 || g.passo >= 4) { var a = X(83.65), b = X(120.964), al = g.passo === 2 ? U.entra(g.tp, 0.2) : 1; g.ret(a, y0 - 6, b - a, h + 12, { borda: k.ouro, larg: 3.5, raio: 6, alfa: al }); g.txt('supercron C34n: 37 milhões de anos sem inversão', (a + b) / 2, y0 + h + 32, { tam: 17, peso: 700, cor: k.ouro, al: 'center', alfa: al }); }
      if (g.passo >= 3) { var c1 = X(155), c2 = X(165), a3 = g.passo === 3 ? U.entra(g.tp, 0.5) : 1; g.ret(c1, y0 - 6, c2 - c1, h + 12, { borda: k.laranja, larg: 3.5, raio: 6, alfa: a3 }); g.txt('155 a 165 Ma', (c1 + c2) / 2, y0 + h + (g.passo >= 4 ? 54 : 32), { tam: 17, peso: 700, cor: k.laranja, al: 'center', alfa: a3 }); }
      if (g.passo >= 4) { // duração de cada intervalo, em escala logarítmica
        var e = g.eixos({ x: 90, y: 330, w: 860, h: 215, xr: [0, 170], yr: [-2, 1.8], gradeX: [0, 50, 100, 150], xl: 'idade (Ma)', yl: 'duração de cada intervalo (Myr), escala logarítmica' });
        [-2, -1, 0, 1].forEach(function (v) { g.lin([90, e.Y(v), 950, e.Y(v)], { cor: k.linha, larg: 1 }); g.txt(['0,01', '0,1', '1', '10'][v + 2], 82, e.Y(v) + 5, { tam: 14, cor: k.suave, al: 'right' }); });
        var n = Math.floor(dados.length * U.lim(g.tp / 2.2, 0, 1));
        for (var i = 0; i < n; i++) { var d = dados[i], dur = d[1] - d[0]; g.circ(e.X((d[0] + d[1]) / 2), e.Y(Math.log(dur) / Math.LN10), dur > 10 ? 6 : 3, { cor: dur > 10 ? k.ouro : k.roxo, alfa: 0.8 }); }
      } else g.txt(g.passo === 1 ? 'Os quatro últimos grandes intervalos têm nome próprio.' : (g.passo === 3 ? 'A janela que o projeto olha de perto: intervalos curtos e parecidos entre si.' : 'Hoje fica à esquerda; o passado mais distante, à direita.'), 50, 330, { tam: 19, cor: k.suave, maxW: 900 });
    };
  });

  // ---------- régua do CV: três jeitos de espalhar eventos no tempo ----------
  // passo 0: as três linhas; 1, 2, 3: destaca relógio, organizado, acaso
  G.visual('riscos', function () {
    var r = U.rng(5), linhas = [
      { nome: 'Relógio', sub: 'intervalos iguais', sorteia: function () { return 1; } },
      { nome: 'Organizado', sub: 'intervalos parecidos', sorteia: function () { var s = 0; for (var i = 0; i < 6; i++) s += r.exp(1 / 6); return s; } },
      { nome: 'Acaso puro', sub: 'sem memória', sorteia: function () { return r.exp(1); } }
    ];
    linhas.forEach(function (l) { l.ev = [0]; l.dur = []; while (l.ev[l.ev.length - 1] < 16) { var d = l.sorteia(); l.dur.push(d); l.ev.push(l.ev[l.ev.length - 1] + d); } });
    var rel = 0;
    return function (g) {
      var k = g.cor; rel += g.dt * 0.9;
      g.titulo('A régua: o coeficiente de variação', 'CV = quanto as durações se espalham, dividido pela duração média');
      linhas.forEach(function (l, i) {
        while (l.ev[l.ev.length - 1] < rel + 16) { var d = l.sorteia(); l.dur.push(d); l.ev.push(l.ev[l.ev.length - 1] + d); }
        var y = 190 + i * 140, foco = g.passo === 0 || g.passo === i + 1, a = foco ? 1 : 0.25, X = function (t) { return 60 + (t - rel + 2) / 16 * 880; };
        g.txt(l.nome, 60, y - 42, { tam: 22, peso: 700, alfa: a }); g.txt(l.sub, 60 + g.larg(l.nome, { tam: 22, peso: 700 }) + 14, y - 42, { tam: 17, cor: k.suave, alfa: a });
        g.lin([60, y, 940, y], { cor: k.suave, larg: 1.5, alfa: a });
        var vis = [];
        l.ev.forEach(function (t, j) { var x = X(t); if (x < 60 || x > 940) return; g.lin([x, y - 22, x, y + 22], { cor: i === 2 ? k.laranja : (i === 1 ? k.roxo : k.azul), larg: 3.2, alfa: a }); if (j > 0) vis.push(l.dur[j - 1]); });
        var ult = l.dur.slice(Math.max(0, l.dur.length - 60));
        g.rotulo('CV = ' + U.num(i === 0 ? 0 : U.cv(ult), 2), 940, y - 38, { al: 'right', tam: 18, alfa: a, cor: i === 2 ? k.laranja : (i === 1 ? k.roxo : k.azul) });
      });
      g.txt('O CV de cada linha é medido nos 60 intervalos mais recentes desta animação.', 60, 580, { tam: 15, cor: k.suave });
    };
  });

  // ---------- histograma de intervalos crescendo ----------
  // {tipo:'histo', dists:['exp','gama','mistura']}  o passo escolhe a distribuição
  G.visual('histo', function (v) {
    var r = U.rng(21), am = [], pAnt = -1, qual = 'exp', ritmo = U.ritmo();
    var SOBRE = { exp: ['Eventos sem memória', 'a qualquer instante, a chance de acontecer é a mesma'], gama: ['Eventos com “tempo de recarga”', 'depois de um evento, o próximo demora um pouco para ficar provável'], mistura: ['Dois ritmos misturados', 'ora um regime rápido, ora um regime lento'] };
    function sorteia() { if (qual === 'gama') { var s = 0; for (var i = 0; i < 4; i++) s += r.exp(0.25); return s; } if (qual === 'mistura') return r.u() < 0.5 ? r.exp(0.35) : r.exp(1.65); return r.exp(1); }
    return function (g) {
      var k = g.cor;
      if (g.passo !== pAnt) { pAnt = g.passo; qual = (v.dists || ['exp'])[Math.min(g.passo, (v.dists || ['exp']).length - 1)]; am = []; }
      for (var q = ritmo(4, g.dt); q > 0 && am.length < 1500; q--) am.push(sorteia());
      g.titulo(SOBRE[qual][0], SOBRE[qual][1]);
      var e = g.eixos({ x: 80, y: 130, w: 560, h: 380, xr: [0, 5], yr: [0, qual === 'gama' ? 1.1 : (qual === 'mistura' ? 1.7 : 1.05)], gradeX: [0, 1, 2, 3, 4, 5], xl: 'duração do intervalo (em unidades da média)', yl: 'fração dos intervalos' });
      var nb = 25, cont = []; for (var i = 0; i < nb; i++) cont[i] = 0;
      am.forEach(function (x) { var b = Math.floor(x / 5 * nb); if (b < nb) cont[b]++; });
      cont.forEach(function (c, b) { var dens = am.length ? c / am.length / (5 / nb) : 0; g.ret(e.X(b * 5 / nb) + 1, e.Y(dens), 560 / nb - 2, e.y + e.h - e.Y(dens), { cor: k.roxo2, raio: 3, alfa: 0.85 }); });
      if (qual === 'exp') g.curva(function (x) { return Math.exp(-x); }, e, 0, 5, 60, { cor: k.laranja, larg: 3 });
      if (qual === 'exp') g.txt('curva exponencial', e.X(1.5), e.Y(Math.exp(-1.5)) - 14, { tam: 16, cor: k.laranja });
      var cv = U.cv(am);
      g.txt('intervalos sorteados', 690, 190, { tam: 17, cor: k.suave }); g.txt(String(am.length), 690, 240, { tam: 46, peso: 700 });
      g.txt('CV medido', 690, 300, { tam: 17, cor: k.suave }); g.txt(U.num(cv, 2), 690, 356, { tam: 60, peso: 800, cor: cv < 0.85 ? k.roxo : (cv > 1.15 ? k.ouro : k.laranja) });
      g.txt(qual === 'exp' ? 'tende a 1' : (qual === 'gama' ? 'abaixo de 1: organizado' : 'acima de 1: mais irregular que o acaso'), 690, 392, { tam: 18, cor: k.suave, maxW: 280 });
      g.txt('Com poucos intervalos o CV oscila muito; com muitos, estabiliza.', 690, 470, { tam: 16, cor: k.suave, maxW: 270 });
    };
  });

  // ---------- a miniatura: bolinha em dois vales, ao vivo ----------
  // {tipo:'pocos', titulo, sigma, modo, A, T, vel, janela, hmax, limiares, meioPeriodo, semHist,
  //  passos:[{sigma, modo, A, T, vel, zera, x0, nota}]}   modos: estatico | simetrica | barreira | aditiva
  G.visual('pocos', function (v) {
    var r = U.rng(v.semente || 11), m = U.modelo(v), det = U.detector(0.3), buf = [], pAnt = -1, vel = v.vel || 40, janela = v.janela || 900, cont = 0, nota = v.nota || '', ritmo = U.ritmo();
    function aplica(p) {
      var o = v.passos && v.passos[Math.min(p, v.passos.length - 1)]; if (!o) return;
      ['sigma', 'modo', 'A', 'T', 'dt'].forEach(function (c) { if (o[c] !== undefined) m[c] = o[c]; });
      if (o.vel) vel = o.vel; if (o.janela) janela = o.janela;
      if (o.zera) { det = U.detector(0.3); buf = []; m.t = 0; m.x = o.x0 === undefined ? 0.7071 : o.x0; }
      nota = o.nota || v.nota || '';
    }
    return function (g) {
      var k = g.cor, i;
      if (g.passo !== pAnt) { pAnt = g.passo; aplica(g.passo); }
      var cada = Math.max(1, Math.ceil(janela / m.dt / 800));
      for (i = ritmo(vel, g.dt); i > 0; i--) { m.passo(r); det.ve(m.x, m.t); if (++cont % cada === 0) buf.push(m.t, m.x); }
      while (buf.length > 2 && buf[0] < m.t - janela) buf.splice(0, 2);
      g.txt(v.titulo || 'A miniatura rodando', 40, 48, { tam: 25, peso: 700 });
      // paisagem
      var e = g.eixos({ x: 50, y: 96, w: 400, h: 300, xr: [-1.35, 1.35], yr: [-0.72, 0.95], semDesenho: true });
      g.c.save(); g.c.beginPath(); g.c.rect(e.x - 10, 118, e.w + 20, 290); g.c.clip();
      g.curva(function (x) { return x * x * x * x - x * x; }, e, -1.3, 1.3, 70, { cor: k.linha, larg: 2, trac: [5, 5] });
      g.curva(m.pot, e, -1.3, 1.3, 70, { cor: k.roxo, larg: 4 });
      g.c.restore();
      var bx = U.lim(m.x, -1.3, 1.3); g.circ(e.X(bx), e.Y(m.pot(bx)) - 12, 12, { cor: k.laranja });
      if (m.modo === 'aditiva') { var c = m.c(); g.seta(250 - c * 260, 112, 250 + c * 260, 112, { cor: k.laranja, larg: 5, ponta: 14, alfa: 0.35 + Math.abs(c / m.A) * 0.65 }); g.txt('empurrão do momento', 250, 96, { tam: 14, cor: k.suave, al: 'center' }); }
      if (m.modo === 'simetrica' || m.modo === 'barreira') g.txt('altura do morro: ' + U.num(m.b() * m.b() / 4, 3), 250, 104, { tam: 15, cor: k.suave, al: 'center' });
      g.txt('um sentido do campo', e.X(-0.72), 424, { tam: 14, cor: k.suave, al: 'center' }); g.txt('o sentido oposto', e.X(0.72), 424, { tam: 14, cor: k.suave, al: 'center' });
      // leituras
      var dur = det.duracoes, cv = U.cv(dur);
      g.txt('ruído  σ = ' + U.num(m.sigma, 2), 50, 470, { tam: 19, peso: 600 });
      g.txt('inversões contadas: ' + det.eventos.length, 50, 500, { tam: 19 });
      if (!v.semCV) g.txt('CV = ' + (dur.length >= 8 ? U.num(cv, 2) : '…') + (dur.length >= 8 ? '   (' + dur.length + ' intervalos)' : ''), 50, 530, { tam: 19, peso: 700, cor: dur.length >= 8 && cv < 0.7 ? k.roxo : k.tinta });
      if (nota) g.txt(nota, 50, 566, { tam: 16, cor: k.suave, maxW: 440 });
      // trajetória
      var s = g.eixos({ x: 520, y: 96, w: 440, h: v.semHist ? 400 : 215, xr: [m.t - janela, m.t], yr: [-1.4, 1.4], semDesenho: true });
      g.ret(s.x, s.y, s.w, s.h, { cor: k.painel2, raio: 8 });
      if (m.modo === 'aditiva' && v.mostraForca !== false) { var pf = []; for (i = 0; i <= 120; i++) { var tt = m.t - janela + janela * i / 120; pf.push(s.X(tt), s.Y(1.15 * Math.cos(2 * PI * tt / m.T))); } g.lin(pf, { cor: k.laranja, larg: 2, alfa: 0.35 }); }
      g.lin([s.x, s.Y(0), s.x + s.w, s.Y(0)], { cor: k.suave, larg: 1, trac: [6, 5] });
      if (v.limiares) { g.lin([s.x, s.Y(0.3), s.x + s.w, s.Y(0.3)], { cor: k.rosa, larg: 1.4, trac: [3, 4] }); g.lin([s.x, s.Y(-0.3), s.x + s.w, s.Y(-0.3)], { cor: k.rosa, larg: 1.4, trac: [3, 4] }); }
      var p = []; for (i = 0; i < buf.length; i += 2) p.push(s.X(buf[i]), s.Y(U.lim(buf[i + 1], -1.38, 1.38)));
      g.c.save(); g.c.beginPath(); g.c.rect(s.x, s.y, s.w, s.h); g.c.clip(); g.lin(p, { cor: k.roxo, larg: 1.6 });
      det.eventos.forEach(function (ev) { if (ev.t > m.t - janela) g.circ(s.X(ev.t), s.Y(0), 5, { cor: ev.dir > 0 ? k.azul : k.rosa }); });
      g.c.restore();
      g.txt('posição da bolinha ao longo do tempo', s.x, s.y - 8, { tam: 14, cor: k.suave }); g.txt('tempo →', s.x + s.w, s.y + s.h + 18, { tam: 14, cor: k.suave, al: 'right' });
      if (v.semHist) return;
      // histograma dos tempos de residência
      var hmax = v.hmax || Math.max(40, 5 * (dur.length ? U.media(dur) : 100)), hh = g.eixos({ x: 520, y: 370, w: 440, h: 170, xr: [0, hmax], yr: [0, 1], semDesenho: true }), nb = 22, ct = [], mx = 1;
      for (i = 0; i < nb; i++) ct[i] = 0;
      dur.forEach(function (d) { var b = Math.floor(d / hmax * nb); if (b < nb) { ct[b]++; if (ct[b] > mx) mx = ct[b]; } });
      g.lin([hh.x, hh.y + hh.h, hh.x + hh.w, hh.y + hh.h], { cor: k.suave, larg: 1.4 });
      ct.forEach(function (c2, b) { var alt = c2 / mx * hh.h; g.ret(hh.x + b * hh.w / nb + 1, hh.y + hh.h - alt, hh.w / nb - 2, alt, { cor: k.roxo2, raio: 2 }); });
      if (v.meioPeriodo && m.modo === 'aditiva') [0.5, 1.5, 2.5].forEach(function (f) { var x = hh.X(f * m.T); if (x < hh.x + hh.w) { g.lin([x, hh.y, x, hh.y + hh.h], { cor: k.laranja, larg: 2, trac: [5, 4] }); g.txt(['½', '1½', '2½'][Math.round(f - 0.5)] + ' período', x + 5, hh.y + 12, { tam: 13, cor: k.laranja }); } });
      g.txt('quanto tempo a bolinha fica em cada lado antes de pular', hh.x, hh.y - 10, { tam: 14, cor: k.suave }); g.txt('duração →', hh.x + hh.w, hh.y + hh.h + 18, { tam: 14, cor: k.suave, al: 'right' });
    };
  });

  // ---------- passeio aleatório: de um caminho ao leque ----------
  // passo 0: um caminho; 1: muitos; 2: a envoltória ±2√n
  G.visual('passeio', function () {
    var r = U.rng(3), N = 240, cam = [];
    for (var j = 0; j < 70; j++) { var c = [0]; for (var i = 1; i <= N; i++) c.push(c[i - 1] + (r.u() < 0.5 ? -1 : 1)); cam.push(c); }
    return function (g) {
      var k = g.cor, e = g.eixos({ x: 80, y: 120, w: 840, h: 400, xr: [0, N], yr: [-42, 42], gradeX: [0, 60, 120, 180, 240], xl: 'número de empurrões', yl: 'posição' });
      g.titulo('Empurrões ao acaso se acumulam', 'Cada passo é um empurrão para cima ou para baixo, com a mesma chance.');
      g.lin([e.x, e.Y(0), e.x + e.w, e.Y(0)], { cor: k.linha, larg: 1.2 });
      var n = Math.floor(N * U.lim((g.passo === 0 ? g.t : g.tp) / 3, 0, 1)), quantos = g.passo === 0 ? 1 : cam.length;
      for (var j = 0; j < quantos; j++) { var p = [], lim = j === 0 && g.passo > 0 ? N : n; for (var i = 0; i <= lim; i++) p.push(e.X(i), e.Y(cam[j][i])); g.lin(p, { cor: j === 0 ? k.roxo : k.roxo2, larg: j === 0 ? 2.6 : 1.2, alfa: j === 0 ? 1 : 0.4 }); }
      if (g.passo >= 2) { var a = U.entra(g.tp, 0, 0.8); g.curva(function (x) { return 2 * Math.sqrt(x); }, e, 0, N, 80, { cor: k.laranja, larg: 3.5, alfa: a }); g.curva(function (x) { return -2 * Math.sqrt(x); }, e, 0, N, 80, { cor: k.laranja, larg: 3.5, alfa: a }); g.rotulo('a largura cresce como a raiz do número de passos', e.X(120), e.Y(31), { al: 'center', cor: k.laranja, alfa: a }); }
    };
  });

  // ---------- um passo de Euler–Maruyama ----------
  // passo 0: só a força; 1: força + sorteio; 2: muitos passos em sequência
  G.visual('euler', function () {
    var r = U.rng(9), pts = [[0, 0.25]], dt = 0.12, sig = 0.35, xi = r.g(), fase = 0;
    return function (g) {
      var k = g.cor, e = g.eixos({ x: 90, y: 150, w: 600, h: 370, xr: [0, 2.6], yr: [-0.15, 1.15], gradeY: [0, 0.5, 1], xl: 'tempo', yl: 'posição X' });
      g.titulo('Um passo da simulação', 'novo X  =  X  +  força × Δt  +  σ × √Δt × sorteio');
      g.lin([e.x, e.Y(0.7071), e.x + e.w, e.Y(0.7071)], { cor: k.linha, larg: 1.5, trac: [6, 5] }); g.txt('fundo do vale', e.x + e.w - 6, e.Y(0.7071) - 8, { tam: 14, cor: k.suave, al: 'right' });
      fase += g.dt * (g.passo >= 2 ? 3.2 : 0.55);
      var ult = pts[pts.length - 1], F = 2 * ult[1] - 4 * ult[1] * ult[1] * ult[1], dDer = F * dt, dRui = g.passo >= 1 ? sig * Math.sqrt(dt) * xi : 0;
      if (fase >= 1) { fase = 0; pts.push([ult[0] + dt, ult[1] + dDer + dRui]); xi = r.g(); if (pts[pts.length - 1][0] > 2.5) pts = [[0, 0.25]]; ult = pts[pts.length - 1]; F = 2 * ult[1] - 4 * ult[1] * ult[1] * ult[1]; dDer = F * dt; dRui = g.passo >= 1 ? sig * Math.sqrt(dt) * xi : 0; }
      var p = []; pts.forEach(function (q) { p.push(e.X(q[0]), e.Y(q[1])); }); g.lin(p, { cor: k.roxo, larg: 2.6 });
      pts.forEach(function (q) { g.circ(e.X(q[0]), e.Y(q[1]), 4, { cor: k.roxo }); });
      var x1 = e.X(ult[0]), x2 = e.X(ult[0] + dt), a1 = U.suave(fase * 2), a2 = U.suave(fase * 2 - 1);
      g.seta(x1, e.Y(ult[1]), U.mix(x1, x2, a1), e.Y(ult[1] + dDer * a1), { cor: k.azul, larg: 3.5 });
      if (g.passo >= 1 && a2 > 0) g.seta(x2, e.Y(ult[1] + dDer), x2, e.Y(ult[1] + dDer + dRui * a2), { cor: k.laranja, larg: 3.5 });
      g.circ(x1, e.Y(ult[1]), 7, { cor: k.tinta });
      g.ret(720, 170, 250, 92, { cor: k.painel2, raio: 12 }); g.txt('força × Δt', 738, 204, { tam: 19, peso: 700, cor: k.azul }); g.txt('puxa de volta ao vale; encolhe na proporção de Δt', 738, 228, { tam: 14, cor: k.suave, maxW: 220 });
      g.ret(720, 280, 250, 110, { cor: k.painel2, raio: 12, alfa: g.passo >= 1 ? 1 : 0.3 }); g.txt('σ × √Δt × sorteio', 738, 314, { tam: 19, peso: 700, cor: k.laranja, alfa: g.passo >= 1 ? 1 : 0.3 }); g.txt('o tremor; encolhe só com a raiz de Δt, por isso não some ao refinar', 738, 338, { tam: 14, cor: k.suave, maxW: 220, alfa: g.passo >= 1 ? 1 : 0.3 });
      g.txt('Desenho com Δt exagerado para os dois pedaços ficarem visíveis.', 90, 580, { tam: 15, cor: k.suave });
    };
  });

  // ---------- da trajetória à densidade ----------
  // passo 0: todas as partículas no mesmo vale; 1: espalham; 2: curva estacionária por cima
  G.visual('densidade', function () {
    var r = U.rng(31), N = 500, xs = [], sig = 0.45, dt = 0.05, tSim = 0, pAnt = -1, ritmo = U.ritmo();
    function zera() { xs = []; for (var i = 0; i < N; i++) xs.push(0.7071 + 0.05 * r.g()); tSim = 0; }
    zera();
    return function (g) {
      var k = g.cor, i, q, Dd = sig * sig / 2;
      if (g.passo !== pAnt) { if (g.passo === 0) zera(); pAnt = g.passo; }
      var passos = ritmo(g.passo === 0 ? 1 : 14, g.dt);
      for (q = 0; q < passos; q++) { for (i = 0; i < N; i++) xs[i] += (2 * xs[i] - 4 * xs[i] * xs[i] * xs[i]) * dt + sig * Math.sqrt(dt) * r.g(); tSim += dt; }
      g.titulo('De uma partícula para a nuvem inteira', 'Quinhentas bolinhas na mesma paisagem. Que fração está em cada lugar?');
      var e = g.eixos({ x: 80, y: 130, w: 840, h: 250, xr: [-1.5, 1.5], yr: [0, 1.75], gradeX: [-1, -0.5, 0, 0.5, 1], casasX: 1, yl: 'fração das bolinhas em cada posição (densidade)' });
      var nb = 40, ct = []; for (i = 0; i < nb; i++) ct[i] = 0;
      xs.forEach(function (x) { var b = Math.floor((x + 1.5) / 3 * nb); if (b >= 0 && b < nb) ct[b]++; });
      ct.forEach(function (c, b) { var dens = c / N / (3 / nb); g.ret(e.X(-1.5 + b * 3 / nb) + 1, e.Y(Math.min(dens, 1.75)), 840 / nb - 2, e.y + e.h - e.Y(Math.min(dens, 1.75)), { cor: k.roxo2, raio: 2, alfa: 0.85 }); });
      if (g.passo >= 2) { var Z = 0, n = 400; for (i = 0; i < n; i++) { var x = -1.5 + 3 * (i + 0.5) / n; Z += Math.exp(-(x * x * x * x - x * x) / Dd) * 3 / n; } g.curva(function (x) { return Math.exp(-(x * x * x * x - x * x) / Dd) / Z; }, e, -1.5, 1.5, 120, { cor: k.laranja, larg: 3.5, alfa: U.entra(g.tp, 0, 0.8) }); g.rotulo('previsão: densidade estacionária', e.X(0), e.Y(1.55), { al: 'center', cor: k.laranja, alfa: U.entra(g.tp, 0, 0.8) }); }
      // as bolinhas, na paisagem
      var p = g.eixos({ x: 80, y: 452, w: 840, h: 120, xr: [-1.5, 1.5], yr: [-0.32, 0.5], semDesenho: true });
      g.c.save(); g.c.beginPath(); g.c.rect(80, 448, 840, 150); g.c.clip();
      g.curva(function (x) { return x * x * x * x - x * x; }, p, -1.32, 1.32, 80, { cor: k.roxo, larg: 3 });
      g.c.restore();
      for (i = 0; i < N; i += 2) { var bx = U.lim(xs[i], -1.3, 1.3); g.circ(p.X(bx), p.Y(bx * bx * bx * bx - bx * bx) - 5 - (i % 7), 3.2, { cor: k.laranja, alfa: 0.55 }); }
      var esq = xs.filter(function (x) { return x < 0; }).length;
      g.rotulo(Math.round(esq / N * 100) + '% à esquerda', p.X(-0.7071), 590, { tam: 16, al: 'center' }); g.rotulo(Math.round((N - esq) / N * 100) + '% à direita', p.X(0.7071), 590, { tam: 16, al: 'center' });
    };
  });

  // ---------- Kramers: o tempo de saída explode quando o ruído diminui ----------
  // {tipo:'kramers', sigmas:[0.5, 0.35, 0.28]}  o passo escolhe o σ marcado
  G.visual('kramers', function (v) {
    var sg = 0.5;
    function tau(s) { return PI / Math.SQRT2 * Math.exp(1 / (2 * s * s)); }
    return function (g) {
      var k = g.cor, alvo = (v.sigmas || [0.5, 0.35, 0.28])[Math.min(g.passo, (v.sigmas || [1, 1, 1]).length - 1)];
      sg += (alvo - sg) * Math.min(1, g.dt * 2);
      g.titulo('Quanto tempo até sair do vale?', 'Lei de Kramers: o tempo médio cresce exponencialmente com (altura do morro) ÷ (intensidade do ruído)');
      var e = g.eixos({ x: 470, y: 140, w: 470, h: 370, xr: [0.24, 0.62], yr: [0.5, 4.2], gradeX: [0.25, 0.35, 0.45, 0.55], casasX: 2, xl: 'ruído σ', yl: 'tempo médio de saída (escala logarítmica)' });
      [1, 2, 3, 4].forEach(function (d) { g.lin([e.x, e.Y(d), e.x + e.w, e.Y(d)], { cor: k.linha, larg: 1 }); g.txt(['10', '100', '1 000', '10 000'][d - 1], e.x - 8, e.Y(d) + 5, { tam: 14, cor: k.suave, al: 'right' }); });
      g.curva(function (s) { return Math.log(tau(s)) / Math.LN10; }, e, 0.25, 0.61, 80, { cor: k.roxo, larg: 4 });
      var ty = Math.log(tau(sg)) / Math.LN10; g.lin([e.X(sg), e.y + e.h, e.X(sg), e.Y(ty), e.x, e.Y(ty)], { cor: k.laranja, larg: 1.6, trac: [5, 4] }); g.circ(e.X(sg), e.Y(ty), 9, { cor: k.laranja });
      g.rotulo('σ = ' + U.num(sg, 2) + '   →   tempo ≈ ' + (tau(sg) > 999 ? Math.round(tau(sg) / 10) * 10 : U.num(tau(sg), 1)), e.X(0.43), e.Y(3.85), { al: 'center', tam: 19, cor: k.laranja });
      // paisagem com a barreira
      var p = g.eixos({ x: 50, y: 170, w: 360, h: 230, xr: [-1.3, 1.3], yr: [-0.32, 0.6], semDesenho: true });
      g.curva(function (x) { return x * x * x * x - x * x; }, p, -1.25, 1.25, 70, { cor: k.roxo, larg: 4 });
      g.seta(p.X(0.25), p.Y(-0.25), p.X(0.25), p.Y(0), { cor: k.ouro, larg: 3 }); g.seta(p.X(0.25), p.Y(0), p.X(0.25), p.Y(-0.25), { cor: k.ouro, larg: 3 });
      g.txt('altura do morro', p.X(0.33), p.Y(-0.1), { tam: 16, cor: k.ouro, peso: 700 }); g.txt('ΔU = ¼', p.X(0.33), p.Y(-0.1) + 22, { tam: 16, cor: k.ouro });
      var tre = 6 + sg * 26; g.circ(p.X(-0.7071) + Math.sin(g.t * 31) * tre * 0.5, p.Y(-0.25) - 12 - Math.abs(Math.sin(g.t * 23)) * tre, 11, { cor: k.laranja });
      g.txt('intensidade do ruído: D = σ² ÷ 2 = ' + U.num(sg * sg / 2, 3), 50, 450, { tam: 17 });
      g.txt('morro ÷ ruído = ' + U.num(0.25 / (sg * sg / 2), 2), 50, 480, { tam: 17, peso: 700 });
      if (Math.abs(sg - 0.35) < 0.01) g.txt('No projeto, com σ = 0,35: Kramers dá cerca de 131,6; a integral completa até o outro vale dá 149,85.', 50, 520, { tam: 15, cor: k.suave, maxW: 380 });
    };
  });

  // ---------- cruzar zero não é inverter: histerese ----------
  // passo 0: conta cruzamentos por zero; 1: aparecem os limiares ±0,3; 2: os dois contadores lado a lado
  G.visual('histerese', function () {
    var r = U.rng(4), m = U.modelo({ sigma: 0.5 }), det = U.detector(0.3), buf = [], zeros = [], ant = m.x, janela = 70, ritmo = U.ritmo();
    return function (g) {
      var k = g.cor, i;
      for (i = ritmo(5, g.dt); i > 0; i--) { m.passo(r); det.ve(m.x, m.t); if ((ant > 0) !== (m.x > 0)) zeros.push(m.t); ant = m.x; buf.push(m.t, m.x); }
      while (buf.length > 2 && buf[0] < m.t - janela) buf.splice(0, 2);
      g.titulo('Cruzar o zero não é inverter', 'Perto do topo do morro, o tremor faz a bolinha ir e voltar muitas vezes.');
      var s = g.eixos({ x: 60, y: 130, w: 880, h: 300, xr: [m.t - janela, m.t], yr: [-1.3, 1.3], semDesenho: true });
      g.ret(s.x, s.y, s.w, s.h, { cor: k.painel2, raio: 8 });
      if (g.passo >= 1) { g.ret(s.x, s.Y(0.3), s.w, s.Y(-0.3) - s.Y(0.3), { cor: k.rosa, raio: 0, alfa: 0.13 * U.entra(g.passo === 1 ? g.tp : 9) }); g.lin([s.x, s.Y(0.3), s.x + s.w, s.Y(0.3)], { cor: k.rosa, larg: 2, trac: [6, 4] }); g.lin([s.x, s.Y(-0.3), s.x + s.w, s.Y(-0.3)], { cor: k.rosa, larg: 2, trac: [6, 4] }); g.txt('+0,3', s.x + 6, s.Y(0.3) - 6, { tam: 14, cor: k.rosa }); g.txt('−0,3', s.x + 6, s.Y(-0.3) + 18, { tam: 14, cor: k.rosa }); }
      g.lin([s.x, s.Y(0), s.x + s.w, s.Y(0)], { cor: k.suave, larg: 1.2, trac: [6, 5] });
      var p = []; for (i = 0; i < buf.length; i += 2) p.push(s.X(buf[i]), s.Y(U.lim(buf[i + 1], -1.28, 1.28)));
      g.c.save(); g.c.beginPath(); g.c.rect(s.x, s.y, s.w, s.h); g.c.clip(); g.lin(p, { cor: k.roxo, larg: 2 });
      zeros.forEach(function (t) { if (t > m.t - janela) g.circ(s.X(t), s.Y(0), 4, { cor: k.suave }); });
      if (g.passo >= 1) det.eventos.forEach(function (ev) { if (ev.t > m.t - janela) { g.lin([s.X(ev.t), s.y, s.X(ev.t), s.y + s.h], { cor: k.laranja, larg: 2.5 }); } });
      g.c.restore();
      g.ret(60, 460, 420, 110, { cor: k.painel2, raio: 12 }); g.txt('cruzamentos por zero', 80, 494, { tam: 17, cor: k.suave }); g.txt(String(zeros.length), 80, 548, { tam: 46, peso: 800, cor: k.suave });
      g.ret(520, 460, 420, 110, { cor: k.painel2, raio: 12, alfa: g.passo >= 1 ? 1 : 0.25 }); g.txt('inversões com histerese (precisa passar de ±0,3)', 540, 494, { tam: 17, cor: k.laranja, alfa: g.passo >= 1 ? 1 : 0.25 }); g.txt(String(det.eventos.length), 540, 548, { tam: 46, peso: 800, cor: k.laranja, alfa: g.passo >= 1 ? 1 : 0.25 });
    };
  });

  // ---------- CV em janelas sobre uma série de acaso puro: o efeito de escolher o mínimo ----------
  // passo 0: a janela desliza; 1: marca o mínimo; 2: compara com o CV da série inteira
  G.visual('janelas', function (v) {
    var r = U.rng(v.semente || 17), N = 150, w = v.w || 20, dur = [], cvs = [], i;
    for (i = 0; i < N; i++) dur.push(r.exp(1));
    for (i = 0; i + w <= N; i++) cvs.push(U.cv(dur.slice(i, i + w)));
    var imin = 0; cvs.forEach(function (c, j) { if (c < cvs[imin]) imin = j; });
    var total = U.cv(dur);
    return function (g) {
      var k = g.cor, pos = g.passo === 0 ? Math.floor((g.t * 9) % cvs.length) : (g.passo === 1 ? imin : cvs.length - 1), ate = g.passo === 0 ? pos : cvs.length - 1;
      g.titulo('Uma série de puro acaso, olhada por uma janela', N + ' intervalos sorteados sem memória. A janela pega ' + w + ' de cada vez.');
      var e = g.eixos({ x: 70, y: 120, w: 880, h: 150, xr: [0, N], yr: [0, 6], semDesenho: true });
      dur.forEach(function (d, j) { var dentro = j >= pos && j < pos + w; g.ret(e.X(j) + 0.5, e.Y(Math.min(d, 6)), 880 / N - 1, e.y + e.h - e.Y(Math.min(d, 6)), { cor: dentro ? k.laranja : k.roxo2, raio: 1, alfa: dentro ? 1 : 0.55 }); });
      g.ret(e.X(pos), e.y - 6, e.X(pos + w) - e.X(pos), e.h + 12, { borda: k.laranja, larg: 3, raio: 6 });
      g.txt('duração de cada intervalo', 70, 112, { tam: 14, cor: k.suave });
      var c = g.eixos({ x: 70, y: 320, w: 880, h: 210, xr: [0, N], yr: [0.4, 1.7], gradeY: [0.5, 1, 1.5], xl: 'posição da janela', yl: 'CV dentro da janela' });
      g.lin([c.x, c.Y(1), c.x + c.w, c.Y(1)], { cor: k.suave, larg: 1.6, trac: [7, 5] }); g.txt('linha tracejada: CV = 1, o valor do acaso puro', c.x + c.w, c.y - 10, { tam: 14, cor: k.suave, al: 'right' });
      var p = []; for (var j = 0; j <= ate; j++) p.push(c.X(j + w / 2), c.Y(U.lim(cvs[j], 0.4, 1.7))); g.lin(p, { cor: k.roxo, larg: 2.6 });
      if (g.passo >= 1) { var a = U.entra(g.passo === 1 ? g.tp : 9, 0.2); g.circ(c.X(imin + w / 2), c.Y(cvs[imin]), 9, { cor: k.laranja, alfa: a }); g.rotulo('menor janela: CV = ' + U.num(cvs[imin], 2), U.lim(c.X(imin + w / 2), c.x + 130, c.x + c.w - 130), c.Y(cvs[imin]) - 20, { al: 'center', cor: k.laranja, alfa: a }); }
      if (g.passo >= 2) g.rotulo('a série inteira: CV = ' + U.num(total, 2), 940, 345, { al: 'right', tam: 18, alfa: U.entra(g.tp, 0.2) });
      g.txt('Ilustração: nenhum mecanismo organiza esta série. A janela mais “regular” apareceu só porque procurei a menor.', 70, 585, { tam: 15, cor: k.suave, alfa: g.passo >= 1 ? 1 : 0 });
    };
  });

  // ---------- quatro maneiras de mexer na paisagem ----------
  // passo 0: as quatro; 1..4 destaca cada uma
  G.visual('paisagens', function () {
    var P = [
      { n: 'Estática', f: 'H0', s: 'nada muda', U: function (x) { return x * x * x * x - x * x; } },
      { n: 'Barreira lenta', f: 'H0', s: 'o morro cresce devagar', U: function (x, t) { var b = 1 + 0.24 * ((t * 0.12) % 1); return x * x * x * x - b * x * x; } },
      { n: 'Modulação simétrica', f: 'H0', s: 'o morro sobe e desce no compasso', U: function (x, t) { var b = 1 + 0.15 * Math.cos(t * 1.6); return x * x * x * x - b * x * x; } },
      { n: 'Força aditiva', f: 'H1', s: 'a paisagem inclina para um lado e para o outro', U: function (x, t) { return x * x * x * x - x * x - 0.32 * Math.cos(t * 1.6) * x; } }
    ];
    return function (g) {
      var k = g.cor;
      g.titulo('Quatro maneiras de mexer na paisagem', 'As três primeiras nunca favorecem um lado. A quarta favorece um lado de cada vez.');
      P.forEach(function (p, i) {
        var x0 = 40 + (i % 2) * 470, y0 = 112 + Math.floor(i / 2) * 240, foco = g.passo === 0 || g.passo === i + 1, a = foco ? 1 : 0.22, h1 = p.f === 'H1';
        g.ret(x0, y0, 450, 225, { cor: k.painel2, borda: foco && g.passo > 0 ? (h1 ? k.laranja : k.roxo) : null, larg: 3, raio: 14, alfa: a });
        var e = g.eixos({ x: x0 + 170, y: y0 + 18, w: 265, h: 190, xr: [-1.3, 1.3], yr: [-0.75, 0.8], semDesenho: true });
        g.c.save(); g.c.beginPath(); g.c.rect(x0 + 160, y0 + 8, 285, 210); g.c.clip();
        g.curva(function (x) { return x * x * x * x - x * x; }, e, -1.25, 1.25, 50, { cor: k.linha, larg: 2, trac: [5, 5], alfa: a });
        g.curva(function (x) { return p.U(x, g.t); }, e, -1.25, 1.25, 50, { cor: h1 ? k.laranja : k.roxo, larg: 3.5, alfa: a });
        g.c.restore();
        g.rotulo(p.f, x0 + 16, y0 + 38, { tam: 16, cor: k.painel, fundo: h1 ? k.laranja : k.roxo, alfa: a });
        g.txt(p.n, x0 + 16, y0 + 80, { tam: 20, peso: 700, maxW: 150, lh: 1.15, alfa: a }); g.txt(p.s, x0 + 16, y0 + 80 + g.quebra(p.n, 150, { tam: 20, peso: 700 }).length * 23 + 6, { tam: 15, cor: k.suave, maxW: 150, alfa: a });
      });
    };
  });

  // ---------- o envelope H0 × H1 (dados do projeto) ----------
  // passo 0: pontos de H0; 1: pontos de H1; 2: limiar 0,70 e contagens; 3: os seis alvos do GTS2020
  G.visual('envelope', function () {
    var pts = D.envelope || [], alvos = D.alvos || [], r = U.rng(2), jit = pts.map(function () { return r.u() - 0.5; });
    return function (g) {
      var k = g.cor, e = g.eixos({ x: 90, y: 110, w: 860, h: 420, xr: [0, 4], yr: [0, 2.5], gradeY: [0, 0.5, 1, 1.5, 2, 2.5], yl: 'CV de cada combinação de parâmetros testada' });
      g.txt('O envelope: tudo o que o primeiro ano mediu', 40, 48, { tam: 25, peso: 700 });
      g.lin([e.x, e.Y(1), e.x + e.w, e.Y(1)], { cor: k.suave, larg: 1.6, trac: [8, 5] }); g.txt('acaso puro', e.x + e.w - 6, e.Y(1) - 8, { tam: 14, cor: k.suave, al: 'right' });
      var n0 = 0, n1 = 0;
      pts.forEach(function (p, i) {
        var h1 = p[0] === 1, ord = h1 ? n1++ : n0++, tot = h1 ? 260 : 152, tloc = h1 ? (g.passo === 1 ? g.tp : (g.passo > 1 ? 9 : -1)) : (g.passo === 0 ? g.t : 9);
        if (tloc < 0 || ord / tot > tloc / 2.2) return;
        g.circ(e.X((h1 ? 1.5 : 0.5) + jit[i] * 0.55), e.Y(Math.min(p[2], 2.5)), 5.5, { cor: h1 ? k.laranja : k.azul, alfa: 0.62 });
      });
      g.txt('H0 · clássica', e.X(0.5), 560, { tam: 19, peso: 700, cor: k.azul, al: 'center' }); g.txt('152 combinações', e.X(0.5), 582, { tam: 15, cor: k.suave, al: 'center' });
      g.txt('H1 · com empurrão', e.X(1.5), 560, { tam: 19, peso: 700, cor: k.laranja, al: 'center', alfa: g.passo >= 1 ? 1 : 0.25 }); g.txt('260 combinações', e.X(1.5), 582, { tam: 15, cor: k.suave, al: 'center', alfa: g.passo >= 1 ? 1 : 0.25 });
      if (g.passo >= 2) { var a = U.entra(g.passo === 2 ? g.tp : 9); g.lin([e.x, e.Y(0.7), e.x + e.w, e.Y(0.7)], { cor: k.roxo, larg: 2.5, alfa: a }); g.txt('0,70: limiar de organização forte', e.x + 8, e.Y(0.7) + 20, { tam: 15, peso: 700, cor: k.roxo, alfa: a });
        g.rotulo('H0: mínimo 0,9045 · nenhuma abaixo de 0,70', e.x + e.w, e.Y(2.36), { al: 'right', tam: 15, cor: k.azul, alfa: a }); g.rotulo('H1: mínimo 0,1882 · 154 abaixo de 0,70', e.x + e.w, e.Y(2.36) + 34, { al: 'right', tam: 15, cor: k.laranja, alfa: a }); }
      var a3 = g.passo >= 3 ? U.entra(g.tp) : 0.25;
      g.txt('perto de 160 Ma', e.X(2.5), 560, { tam: 17, peso: 700, cor: k.verde, al: 'center', alfa: a3 }); g.txt('mínimo em 155–165 Ma', e.X(3.5), 560, { tam: 17, peso: 700, cor: k.verde, al: 'center', alfa: a3 }); g.txt('rochas (GTS2020): janelas de 20, 30 e 40 intervalos', e.X(3), 582, { tam: 15, cor: k.suave, al: 'center', alfa: a3 });
      if (g.passo >= 3) alvos.forEach(function (al, i) { var perto = al[1] === 'nearest_160', x = e.X((perto ? 2.5 : 3.5) + (al[0] - 30) / 40); g.c.save(); g.c.translate(x, e.Y(al[3])); g.c.rotate(PI / 4); g.ret(-8, -8, 16, 16, { cor: k.verde, raio: 2, alfa: U.entra(g.tp, i * 0.15) }); g.c.restore(); g.txt(U.num(al[3], 2), x, e.Y(al[3]) - 16, { tam: 14, peso: 700, cor: k.verde, al: 'center', alfa: U.entra(g.tp, i * 0.15) }); });
    };
  });

  // ---------- mapas de CV: período × amplitude (dados do projeto) ----------
  // passo 0: H0 modulação simétrica; 1: H1 força aditiva
  G.visual('calor', function () {
    function cor(cv) { // roxo forte = muito organizado; claro = perto de 1; dourado = acima de 1
      var t = U.lim((cv - 0.18) / (1.0 - 0.18), 0, 1);
      if (cv > 1.0) { var q = U.lim((cv - 1) / 0.2, 0, 1); return 'rgb(' + Math.round(U.mix(232, 224, q)) + ',' + Math.round(U.mix(224, 176, q)) + ',' + Math.round(U.mix(240, 74, q)) + ')'; }
      return 'rgb(' + Math.round(U.mix(58, 232, t)) + ',' + Math.round(U.mix(20, 224, t)) + ',' + Math.round(U.mix(110, 240, t)) + ')';
    }
    return function (g) {
      var k = g.cor, h1 = g.passo >= 1, M = h1 ? D.h1_aditiva : D.h0_simetrica; if (!M) return;
      g.titulo(h1 ? 'H1 · força aditiva: CV em cada combinação' : 'H0 · modulação simétrica: CV em cada combinação', 'Cada quadrado é uma simulação: um período e uma amplitude do compasso.');
      var nx = M.amplitudes.length, ny = M.periodos.length, x0 = 130, y0 = 120, w = 640, h = 400, cw = w / nx, ch = h / ny, tl = h1 ? g.tp : g.t;
      M.cv.forEach(function (lin, j) { lin.forEach(function (cv, i) { var a = U.entra(tl, (i + j) * 0.035, 0.4); g.ret(x0 + i * cw + 1, y0 + (ny - 1 - j) * ch + 1, cw - 2, ch - 2, { cor: cor(cv), raio: 3, alfa: a }); if (cw > 60) g.txt(U.num(cv, 2), x0 + i * cw + cw / 2, y0 + (ny - 1 - j) * ch + ch / 2 + 5, { tam: 13, al: 'center', cor: cv < 0.6 ? '#fff' : '#2a1242', alfa: a }); }); });
      M.amplitudes.forEach(function (a, i) { if (nx <= 10 || i % 2 === 0) g.txt(U.num(a, 2), x0 + i * cw + cw / 2, y0 + h + 20, { tam: 13, cor: k.suave, al: 'center' }); });
      M.periodos.forEach(function (p, j) { if (ny <= 10 || j % 2 === 0) g.txt(String(Math.round(p)), x0 - 8, y0 + (ny - 1 - j) * ch + ch / 2 + 5, { tam: 13, cor: k.suave, al: 'right' }); });
      g.txt('amplitude do compasso →', x0 + w, y0 + h + 44, { tam: 15, cor: k.suave, al: 'right' }); g.txt('período ↑', x0 - 8, y0 - 10, { tam: 15, cor: k.suave, al: 'right' });
      for (var q = 0; q < 60; q++) { var cv = 0.18 + (1.25 - 0.18) * q / 59; g.ret(830, 500 - q * 6, 30, 7, { cor: cor(cv), raio: 0 }); }
      g.txt('CV', 845, 132, { tam: 16, peso: 700, al: 'center' }); g.txt('1,2', 868, 150, { tam: 14, cor: k.suave }); g.txt('1,0', 868, 228, { tam: 14, cor: k.suave }); g.txt('0,7', 868, 334, { tam: 14, cor: k.suave }); g.txt('0,2', 868, 506, { tam: 14, cor: k.suave });
      var todos = [].concat.apply([], M.cv), mn = Math.min.apply(null, todos);
      g.rotulo('menor CV deste mapa: ' + U.num(mn, 2), 450, 580, { al: 'center', tam: 17, cor: h1 ? k.roxo : k.tinta });
    };
  });

  // ---------- ressonância estocástica: a ideia ----------
  // passo 0: pouco ruído; 1: ruído demais; 2: ruído intermediário; 3: o esquema da curva com máximo
  G.visual('ressonancia', function () {
    var r = U.rng(8), T = 300, casos = [{ s: 0.2, n: 'pouco ruído', d: 'a bolinha quase nunca pula' }, { s: 0.36, n: 'ruído intermediário', d: 'pula perto do compasso' }, { s: 0.75, n: 'ruído demais', d: 'pula a qualquer hora' }];
    casos.forEach(function (c, i) { c.m = U.modelo({ sigma: c.s, modo: 'aditiva', A: 0.2, T: T, x0: i % 2 ? -0.7 : 0.7 }); c.buf = []; });
    var cont = 0, janela = 1500, ritmo = U.ritmo();
    return function (g) {
      var k = g.cor, ordem = [0, 2, 1], foco = g.passo < 3 ? ordem[g.passo] : -1;
      for (var q = ritmo(50, g.dt); q > 0; q--) { cont++; casos.forEach(function (c) { c.m.passo(r); if (cont % 10 === 0) c.buf.push(c.m.t, c.m.x); }); }
      casos.forEach(function (c) { while (c.buf.length > 2 && c.buf[0] < c.m.t - janela) c.buf.splice(0, 2); });
      g.titulo('A ideia de ressonância estocástica', 'O mesmo empurrão fraco, com três quantidades de ruído. A linha laranja é o compasso.');
      var larg = g.passo >= 3 ? 540 : 900;
      casos.forEach(function (c, i) {
        var y0 = 116 + i * 152, a = foco === -1 || foco === i ? 1 : 0.28, s = g.eixos({ x: 50, y: y0, w: larg, h: 108, xr: [c.m.t - janela, c.m.t], yr: [-1.45, 1.45], semDesenho: true });
        g.ret(s.x, s.y, s.w, s.h, { cor: k.painel2, raio: 8, borda: foco === i ? k.roxo : null, larg: 3, alfa: a });
        var pf = [], p = [], j; for (j = 0; j <= 100; j++) { var tt = c.m.t - janela + janela * j / 100; pf.push(s.X(tt), s.Y(1.2 * Math.cos(2 * PI * tt / T))); }
        g.lin(pf, { cor: k.laranja, larg: 2, alfa: 0.5 * a });
        for (j = 0; j < c.buf.length; j += 2) p.push(s.X(c.buf[j]), s.Y(U.lim(c.buf[j + 1], -1.42, 1.42)));
        g.c.save(); g.c.beginPath(); g.c.rect(s.x, s.y, s.w, s.h); g.c.clip(); g.lin(p, { cor: k.roxo, larg: 1.7, alfa: a }); g.c.restore();
        g.rotulo(c.n + ' · σ = ' + U.num(c.s, 2), s.x + 10, s.y + 26, { tam: 15, alfa: a }); g.txt(c.d, s.x + s.w, s.y + s.h + 20, { tam: 15, cor: k.suave, al: 'right', alfa: a });
      });
      if (g.passo >= 3) { var a3 = U.entra(g.tp, 0.2, 0.8), e = g.eixos({ x: 660, y: 150, w: 290, h: 330, xr: [0, 1], yr: [0, 1.15], alfa: a3, xl: 'ruído →', yl: 'o quanto as inversões seguem o compasso' });
        g.curva(function (x) { return 1.0 * Math.exp(-Math.pow((x - 0.42) / 0.2, 2)) * (0.3 + x) / 0.72; }, e, 0.02, 0.98, 60, { cor: k.roxo, larg: 4, alfa: a3 });
        g.circ(e.X(0.44), e.Y(1.04), 8, { cor: k.laranja, alfa: a3 }); g.txt('máximo no meio', e.X(0.44), e.Y(1.04) - 16, { tam: 15, peso: 700, cor: k.laranja, al: 'center', alfa: a3 });
        g.txt('Esquema conceitual. O projeto ainda não mediu esta curva.', 660, 540, { tam: 15, cor: k.suave, maxW: 290, alfa: a3 }); }
    };
  });

  // ---------- refinar o passo com o mesmo ruído (acoplamento) ----------
  // passo 0: passo grosso; 1: passo fino com os mesmos sorteios; 2: outra semente (não acoplado)
  G.visual('passos-dt', function () {
    var r = U.rng(12), nf = 1280, dtf = 0.0125, dW = [], i, j;
    for (i = 0; i < nf; i++) dW.push(Math.sqrt(dtf) * r.g());
    function caminho(agr, inc) { var x = 0.2, p = [0, x], dt = dtf * agr; for (i = 0; i < nf; i += agr) { var w = 0; for (j = 0; j < agr; j++) w += inc[i + j]; x += (2 * x - 4 * x * x * x) * dt + 0.45 * w; p.push((i + agr) * dtf, x); } return p; }
    var grosso = caminho(8, dW), fino = caminho(1, dW), r2 = U.rng(99), dW2 = []; for (i = 0; i < nf; i++) dW2.push(Math.sqrt(dtf) * r2.g()); var outro = caminho(1, dW2);
    return function (g) {
      var k = g.cor, e = g.eixos({ x: 80, y: 130, w: 860, h: 380, xr: [0, 16], yr: [-1.3, 1.3], gradeX: [0, 4, 8, 12, 16], gradeY: [-1, 0, 1], casasY: 0, xl: 'tempo', yl: 'posição X' });
      g.titulo('Refinar o passo: o que significa “convergir”?', 'Para comparar trajetórias, o passo fino e o grosso precisam usar o mesmo ruído.');
      function des(p, o, tl) { var q = [], n = Math.floor(p.length / 2 * U.lim(tl / 2, 0, 1)); for (var a = 0; a < n; a++) q.push(e.X(p[a * 2]), e.Y(U.lim(p[a * 2 + 1], -1.3, 1.3))); g.lin(q, o); }
      if (g.passo >= 2) des(outro, { cor: k.rosa, larg: 1.6, alfa: 0.9 }, g.tp);
      if (g.passo >= 1) des(fino, { cor: k.roxo, larg: 1.8 }, g.passo === 1 ? g.tp : 9);
      des(grosso, { cor: k.laranja, larg: 3.2 }, g.passo === 0 ? g.t : 9);
      for (var a = 0; a < grosso.length; a += 2) if (g.passo > 0 || a / grosso.length < g.t / 2) g.circ(e.X(grosso[a]), e.Y(U.lim(grosso[a + 1], -1.3, 1.3)), 3.2, { cor: k.laranja });
      g.rotulo('passo grosso (oito vezes maior)', 100, 560, { cor: k.laranja }); g.rotulo('passo fino, mesmos sorteios somados', 385, 560, { cor: k.roxo, alfa: g.passo >= 1 ? 1 : 0.25 }); g.rotulo('passo fino, outro sorteio', 725, 560, { cor: k.rosa, alfa: g.passo >= 2 ? 1 : 0.25 });
    };
  });

  // ---------- o relógio da força como parte do estado ----------
  // a trajetória desenhada no plano (fase do relógio, posição): a fase só anda para a frente e dá a volta
  G.visual('cilindro', function () {
    var r = U.rng(6), m = U.modelo({ sigma: 0.36, modo: 'aditiva', A: 0.22, T: 300 }), det = U.detector(0.3), voltas = [[]], marcas = [], ritmo = U.ritmo(), cont = 0;
    return function (g) {
      var k = g.cor, i;
      for (i = ritmo(40, g.dt); i > 0; i--) { var fa = (m.t / m.T) % 1; m.passo(r); var fb = (m.t / m.T) % 1; if (fb < fa) { voltas.push([]); if (voltas.length > 4) voltas.shift(); } if (++cont % 6 === 0) voltas[voltas.length - 1].push(fb, m.x); if (det.ve(m.x, m.t)) { marcas.push([fb, det.lado]); if (marcas.length > 120) marcas.shift(); } }
      g.titulo('O relógio também faz parte do estado', 'Com empurrão periódico, saber só a posição não basta: preciso saber também a hora do ciclo.');
      var e = g.eixos({ x: 90, y: 130, w: 850, h: 360, xr: [0, 1], yr: [-1.4, 1.4], gradeY: [-1, 0, 1], casasY: 0, xl: 'fase do relógio: uma volta completa →', yl: 'posição X' });
      for (i = 0; i < 60; i++) { var f = (i + 0.5) / 60, c = Math.cos(2 * PI * f); g.ret(e.X(i / 60), e.y, e.w / 60 + 0.5, e.h, { cor: c > 0 ? k.azul : k.rosa, raio: 0, alfa: Math.abs(c) * 0.13 }); }
      g.txt('empurra para cima', e.X(0.02), e.y + 20, { tam: 14, cor: k.azul }); g.txt('empurra para baixo', e.X(0.5), e.y + e.h - 10, { tam: 14, cor: k.rosa, al: 'center' }); g.txt('para cima de novo', e.X(0.98), e.y + 20, { tam: 14, cor: k.azul, al: 'right' });
      voltas.forEach(function (v2, j) { var p = []; for (i = 0; i < v2.length; i += 2) p.push(e.X(v2[i]), e.Y(U.lim(v2[i + 1], -1.38, 1.38))); g.lin(p, { cor: k.roxo, larg: j === voltas.length - 1 ? 2.4 : 1.2, alfa: j === voltas.length - 1 ? 1 : 0.3 }); });
      var fase = (m.t / m.T) % 1; g.circ(e.X(fase), e.Y(U.lim(m.x, -1.38, 1.38)), 9, { cor: k.laranja });
      marcas.forEach(function (mk) { g.circ(e.X(mk[0]), e.y + e.h + 62, 4.5, { cor: mk[1] > 0 ? k.azul : k.rosa, alfa: 0.75 }); });
      g.txt('em que fase aconteceu cada inversão (azul: subiu; rosa: desceu)', 90, e.y + e.h + 92, { tam: 15, cor: k.suave });
    };
  });

  // ---------- tremores pequenos contra saltos raros ----------
  // passo 0: ruído gaussiano; 1: ruído com saltos (cauda pesada)
  G.visual('levy', function () {
    var r = U.rng(40), N = 700, a = [0], b = [0], alfa = 1.5, i;
    for (i = 1; i <= N; i++) {
      a.push(a[i - 1] + r.g());
      var V = (r.u() - 0.5) * PI, W = r.exp(1), s = Math.sin(alfa * V) / Math.pow(Math.cos(V), 1 / alfa) * Math.pow(Math.cos(V - alfa * V) / W, (1 - alfa) / alfa);
      b.push(b[i - 1] + U.lim(s, -40, 40));
    }
    function faixa(v) { var mn = Math.min.apply(null, v), mx = Math.max.apply(null, v), f = (mx - mn) * 0.08; return [mn - f, mx + f]; }
    return function (g) {
      var k = g.cor;
      g.titulo('Dois tipos de acaso', 'Em cima, só tremores pequenos. Embaixo, tremores com um salto grande de vez em quando.');
      [[a, 'ruído gaussiano: o que o projeto usa hoje', k.roxo, g.t], [b, 'ruído com saltos (de Lévy): extensão biestável em estudo', k.laranja, g.passo >= 1 ? g.tp : -1]].forEach(function (c, j) {
        var e = g.eixos({ x: 60, y: 142 + j * 222, w: 880, h: 170, xr: [0, N], yr: faixa(c[0]), semDesenho: true });
        g.ret(e.x, e.y, e.w, e.h, { cor: k.painel2, raio: 8, alfa: c[3] < 0 ? 0.3 : 1 }); g.txt(c[1], e.x + 4, e.y - 10, { tam: 16, peso: 700, cor: c[2], alfa: c[3] < 0 ? 0.3 : 1 });
        if (c[3] < 0) return; var p = [], n = Math.floor(N * U.lim(c[3] / 3.5, 0, 1)); for (i = 0; i <= n; i++) p.push(e.X(i), e.Y(c[0][i])); g.lin(p, { cor: c[2], larg: 2 });
      });
      g.txt('Ilustração genérica do que “saltos” quer dizer. Não é modelo nem resultado do projeto.', 60, 585, { tam: 15, cor: k.suave });
    };
  });
})();
