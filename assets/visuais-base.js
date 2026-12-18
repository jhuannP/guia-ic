/* Guia narrado da IC — visuais gerais: abertura de capítulo, fluxograma animado, quadro de pontos,
   tabela, figura do projeto com aproximação, pergunta com resposta. */
(function () {
  'use strict';
  var G = window.GUIA, U = G.util;

  // ---------- abertura de capítulo ----------
  // {tipo:'titulo', n:'3', t:'título', sub:'frase', parte:'Começo'}
  G.visual('titulo', function (v) {
    var r = U.rng(7 + (parseInt(v.n, 10) || 0)), m = U.modelo({ sigma: 0.42 }), ritmo = U.ritmo();
    return function (g) {
      var k = g.cor, e = U.entra(g.t, 0, 0.9);
      for (var q = ritmo(14, g.dt); q > 0; q--) m.passo(r);
      // paisagem de dois vales ao fundo, com a bolinha viva
      var ex = g.eixos({ x: 520, y: 250, w: 440, h: 300, xr: [-1.25, 1.25], yr: [-0.3, 0.75], semDesenho: true });
      g.curva(function (x) { return x * x * x * x - x * x; }, ex, -1.22, 1.22, 80, { cor: k.roxo2, larg: 4, alfa: 0.55 * e });
      var bx = U.lim(m.x, -1.2, 1.2); g.circ(ex.X(bx), ex.Y(bx * bx * bx * bx - bx * bx) - 13, 12, { cor: k.roxo, alfa: e });
      g.txt(String(v.parte || '').toUpperCase(), 60, 150, { tam: 16, peso: 700, cor: k.roxo, alfa: e });
      g.txt(v.n, 56, 300 - (1 - e) * 20, { tam: 150, peso: 800, cor: k.roxo, alfa: e });
      var h = g.txt(v.t, 60, 365, { tam: 40, peso: 700, maxW: 560, lh: 1.15, alfa: U.entra(g.t, 0.25, 0.8) });
      if (v.sub) g.txt(v.sub, 60, 365 + h + 16, { tam: 21, cor: k.suave, maxW: 470, fonte: 'serif', it: true, alfa: U.entra(g.t, 0.6, 0.8) });
    };
  });

  // ---------- fluxograma animado ----------
  // {tipo:'fluxo', titulo, sub, cols, lins, nos:[{t, s, col, lin, p, e, forma, w}], setas:[[de, para, rotulo, 'trac']]}
  // p = passo em que o nó entra em cena; o nó do passo atual pulsa. e = 'feito' | 'andamento' | 'planejado'.
  G.visual('fluxo', function (v) {
    return function (g) {
      var k = g.cor, topo = v.titulo ? (v.sub ? 112 : 92) : 30, cols = v.cols || 1, lins = v.lins || v.nos.length;
      if (v.titulo) g.titulo(v.titulo, v.sub);
      var cw = 920 / cols, ch = (575 - topo) / lins, caixas = [];
      v.nos.forEach(function (n, i) {
        var w = Math.min(cw * (n.w || 0.86), 520), h = Math.min(ch * 0.74, v.alt || 96);
        caixas[i] = { x: 40 + cw * (n.col || 0) + (cw - w) / 2, y: topo + ch * (n.lin === undefined ? i : n.lin) + (ch - h) / 2, w: w, h: h, p: n.p || 0 };
      });
      function visivel(c) { return g.passo >= c.p ? U.entra(g.passo === c.p ? g.tp : 9, 0, 0.5) : 0; }
      (v.setas || []).forEach(function (s) {
        var a = caixas[s[0]], b = caixas[s[1]], al = Math.min(visivel(a), visivel(b)); if (!a || !b) return;
        var ax = a.x + a.w / 2, ay = a.y + a.h / 2, bx = b.x + b.w / 2, by = b.y + b.h / 2, dx = bx - ax, dy = by - ay;
        var ta = Math.min(dx ? (a.w / 2 + 4) / Math.abs(dx) : 9, dy ? (a.h / 2 + 4) / Math.abs(dy) : 9), tb = Math.min(dx ? (b.w / 2 + 6) / Math.abs(dx) : 9, dy ? (b.h / 2 + 6) / Math.abs(dy) : 9);
        g.seta(ax + dx * ta, ay + dy * ta, bx - dx * tb, by - dy * tb, { cor: k.suave, alfa: 0.12 + 0.88 * al, trac: s[3] ? [7, 6] : null });
        if (s[2]) g.rotulo(s[2], (ax + bx) / 2, (ay + by) / 2 + 6, { tam: 14, al: 'center', alfa: 0.15 + 0.85 * al, cor: k.suave, fundo: k.painel });
      });
      v.nos.forEach(function (n, i) {
        var c = caixas[i], al = visivel(c), agora = g.passo === c.p && v.nos.some(function (o) { return (o.p || 0) !== (v.nos[0].p || 0); });
        var pulso = agora ? 1 + 0.012 * Math.sin(g.t * 4) : 1, w = c.w * pulso, h = c.h * pulso, x = c.x - (w - c.w) / 2, y = c.y - (h - c.h) / 2, a = 0.14 + 0.86 * al;
        if (n.forma === 'losango') g.lin([x + w / 2, y - 8, x + w + 10, y + h / 2, x + w / 2, y + h + 8, x - 10, y + h / 2], { fecha: true, preenche: agora ? k.roxoClaro : k.painel2, cor: k.roxo, larg: agora ? 3 : 1.6, alfa: a });
        else g.ret(x, y, w, h, { cor: n.cor ? k[n.cor] : (agora ? k.roxoClaro : k.painel2), borda: agora ? k.roxo : k.roxo2, larg: agora ? 3 : 1.4, raio: 12, alfa: a });
        var tx = x + 16, tw = w - 32;
        if (n.e) { // marcador de estado
          var cx = x + 22, cy = y + 24; tx += 24; tw -= 24;
          g.circ(cx, cy, 8, { cor: n.e === 'feito' ? k.roxo : k.painel, borda: k.roxo, larg: 2, alfa: a });
          if (n.e === 'andamento') { g.c.globalAlpha = a; g.c.beginPath(); g.c.moveTo(cx, cy - 8); g.c.arc(cx, cy, 8, -Math.PI / 2, Math.PI / 2, true); g.c.closePath(); g.c.fillStyle = k.roxo; g.c.fill(); g.c.globalAlpha = 1; }
        }
        var tam = v.tam || 18, lt = g.quebra(n.t, tw, { tam: tam, peso: 700 }), ls = n.s ? g.quebra(n.s, w - 32, { tam: tam - 3.5 }) : [], alt = lt.length * tam * 1.22 + ls.length * (tam - 3.5) * 1.28, y0 = y + (h - alt) / 2 + tam * 0.95;
        if (n.forma === 'losango' || v.centro) { lt.forEach(function (l, q) { g.txt(l, x + w / 2, y0 + q * tam * 1.22, { tam: tam, peso: 700, al: 'center', alfa: a }); }); ls.forEach(function (l, q) { g.txt(l, x + w / 2, y0 + lt.length * tam * 1.22 + q * (tam - 3.5) * 1.28, { tam: tam - 3.5, cor: k.suave, al: 'center', alfa: a }); }); }
        else { lt.forEach(function (l, q) { g.txt(l, tx, y0 + q * tam * 1.22, { tam: tam, peso: 700, alfa: a }); }); ls.forEach(function (l, q) { g.txt(l, x + 16, y0 + lt.length * tam * 1.22 + q * (tam - 3.5) * 1.28, { tam: tam - 3.5, cor: k.suave, alfa: a }); }); }
        if (n.aqui && al > 0.5) g.rotulo('◀ estou aqui', x + w - 8, y + h + 4, { tam: 14, al: 'right', cor: k.painel, fundo: k.roxo });
      });
      if (v.legenda) { var lx = 40, ly = 590;
        [['feito', 'feito'], ['andamento', 'em andamento'], ['planejado', 'planejado']].forEach(function (p) { g.circ(lx + 7, ly - 5, 6, { cor: p[0] === 'feito' ? k.roxo : k.painel, borda: k.roxo, larg: 1.6 }); if (p[0] === 'andamento') { g.c.beginPath(); g.c.moveTo(lx + 7, ly - 11); g.c.arc(lx + 7, ly - 5, 6, -Math.PI / 2, Math.PI / 2, true); g.c.fillStyle = k.roxo; g.c.fill(); } g.txt(p[1], lx + 20, ly, { tam: 14, cor: k.suave }); lx += 40 + g.larg(p[1], { tam: 14 }); });
      }
    };
  });

  // ---------- quadro de pontos ----------
  // {tipo:'quadro', titulo, sub, itens:[texto | {t, p, cor}], formula:{t, p, leg}, tudo:true}
  G.visual('quadro', function (v) {
    return function (g) {
      var k = g.cor, y = 128; g.titulo(v.titulo, v.sub); if (v.sub) y += 16;
      if (v.formula) {
        var fa = v.tudo || g.passo >= (v.formula.p || 0) ? U.entra(g.passo === (v.formula.p || 0) ? g.tp : 9, 0, 0.5) : 0;
        g.ret(40, y - 34, 920, v.formula.leg ? 96 : 70, { cor: k.roxoClaro, raio: 12, alfa: fa });
        g.txt(v.formula.t, 500, y + 10, { tam: 30, fonte: 'serif', it: true, al: 'center', alfa: fa });
        if (v.formula.leg) g.txt(v.formula.leg, 500, y + 42, { tam: 15, cor: k.suave, al: 'center', alfa: fa });
        y += v.formula.leg ? 104 : 78;
      }
      v.itens.forEach(function (it, i) {
        var o = typeof it === 'string' ? { t: it } : it, p = o.p === undefined ? i : o.p, a = v.tudo || g.passo >= p ? U.entra(v.tudo ? g.t - i * 0.25 : (g.passo === p ? g.tp : 9), 0, 0.5) : 0;
        var agora = !v.tudo && g.passo === p, tam = v.tam || 21;
        if (agora) g.ret(40, y - tam - 6, 920, g.quebra(o.t, 850, { tam: tam }).length * tam * 1.36 + 14, { cor: k.painel2, raio: 10, alfa: a });
        g.circ(62, y - tam * 0.33, 6, { cor: o.cor ? k[o.cor] : k.roxo, alfa: a });
        y += g.txt(o.t, 84, y, { tam: tam, maxW: 850, lh: 1.36, alfa: a }) + (v.esp || 16);
      });
      if (v.nota) g.txt(v.nota, 40, 580, { tam: 15, cor: k.suave, maxW: 920 });
    };
  });

  // ---------- tabela ----------
  // {tipo:'tabela', titulo, sub, cab:[...], linhas:[[...]], larg:[frações], tudo:true, cores:[...]}  linha i aparece no passo i
  G.visual('tabela', function (v) {
    return function (g) {
      var k = g.cor, y = v.sub ? 128 : 112, tam = v.tam || 18, n = v.cab.length, larg = v.larg || v.cab.map(function () { return 1 / n; }), xs = [40];
      g.titulo(v.titulo, v.sub); larg.forEach(function (f, i) { xs[i + 1] = xs[i] + 920 * f; });
      g.ret(40, y - 6, 920, 36, { cor: k.roxo, raio: 8 });
      v.cab.forEach(function (c, i) { g.txt(c.toUpperCase(), xs[i] + 14, y + 18, { tam: 14, peso: 700, cor: k.painel }); });
      y += 44;
      v.linhas.forEach(function (l, i) {
        var a = v.tudo || g.passo >= i ? U.entra(v.tudo ? g.t - i * 0.2 : (g.passo === i ? g.tp : 9), 0, 0.5) : 0, alt = 0;
        l.forEach(function (c, j) { alt = Math.max(alt, g.quebra(c, xs[j + 1] - xs[j] - 26, { tam: tam, peso: j === 0 && v.negrito ? 700 : 400 }).length); });
        var h = alt * tam * 1.32 + 16;
        if (!v.tudo && g.passo === i) g.ret(40, y, 920, h, { cor: k.roxoClaro, raio: 8, alfa: a });
        l.forEach(function (c, j) { g.txt(c, xs[j] + 14, y + tam + 6, { tam: tam, maxW: xs[j + 1] - xs[j] - 26, lh: 1.32, peso: j === 0 && v.negrito ? 700 : 400, cor: v.cores && v.cores[j] ? k[v.cores[j]] : k.tinta, alfa: a }); });
        y += h; g.lin([40, y, 960, y], { cor: k.linha, larg: 1 });
      });
      if (v.nota) g.txt(v.nota, 40, 580, { tam: 15, cor: k.suave, maxW: 920 });
    };
  });

  // ---------- figura do projeto, com aproximação ----------
  // {tipo:'figura', src, titulo, focos:[null | [x, y, w, h] em fração da imagem], notas:[texto por passo]}
  G.visual('figura', function (v) {
    var img = new Image(), ok = false, falhou = false, vis = null; img.onload = function () { ok = true; }; img.onerror = function () { falhou = true; }; img.src = v.src;
    return function (g) {
      var k = g.cor, ax = 40, ay = v.titulo ? 70 : 24, aw = 920, ah = (v.notas ? 500 : 560) - ay;
      if (v.titulo) g.txt(v.titulo, 40, 48, { tam: 24, peso: 700 });
      if (falhou) { g.txt('Não consegui abrir a figura ' + v.src + '. Ela faz parte do repositório; o guia precisa ser aberto de dentro dele.', 40, 140, { tam: 18, cor: k.rosa, maxW: 900 }); return; }
      if (!ok) { g.txt('Carregando a figura…', 40, 140, { tam: 18, cor: k.suave }); return; }
      var foco = (v.focos && v.focos[Math.min(g.passo, v.focos.length - 1)]) || [0, 0, 1, 1];
      if (!vis) vis = [0, 0, 1, 1];
      for (var i = 0; i < 4; i++) vis[i] += (foco[i] - vis[i]) * Math.min(1, g.dt * 3.2);
      // região da imagem (em pixels) que cabe na área, preservando a proporção da área em torno do foco
      var sw = vis[2] * img.width, sh = vis[3] * img.height, cx = (vis[0] + vis[2] / 2) * img.width, cy = (vis[1] + vis[3] / 2) * img.height, esc = Math.min(aw / sw, ah / sh);
      var rw = Math.min(img.width, aw / esc), rh = Math.min(img.height, ah / esc), sx = U.lim(cx - rw / 2, 0, img.width - rw), sy = U.lim(cy - rh / 2, 0, img.height - rh), dw = rw * esc, dh = rh * esc, dx = ax + (aw - dw) / 2, dy = ay + (ah - dh) / 2;
      g.ret(dx - 6, dy - 6, dw + 12, dh + 12, { cor: '#ffffff', borda: k.linha, larg: 1, raio: 10 });
      g.c.globalAlpha = U.entra(g.t, 0, 0.6); g.c.drawImage(img, sx, sy, rw, rh, dx, dy, dw, dh); g.c.globalAlpha = 1;
      var m = v.marcas && v.marcas[Math.min(g.passo, v.marcas.length - 1)];
      if (m) { var mx = dx + (m[0] * img.width - sx) * esc, my = dy + (m[1] * img.height - sy) * esc; g.ret(mx, my, m[2] * img.width * esc, m[3] * img.height * esc, { borda: k.roxo, larg: 3.5, raio: 8, alfa: 0.55 + 0.45 * Math.sin(g.t * 4) * 0.5 + 0.2 }); }
      var nota = v.notas && v.notas[Math.min(g.passo, v.notas.length - 1)];
      if (nota) { g.ret(40, 510, 920, 74, { cor: k.painel2, raio: 10 }); g.txt(nota, 58, 540, { tam: 18, maxW: 884, lh: 1.3 }); }
    };
  });

  // ---------- pergunta para pensar ----------
  // {tipo:'pergunta', q:'...', r:'...'}  passo 0 = pergunta; passo 1 = resposta
  G.visual('pergunta', function (v) {
    return function (g) {
      var k = g.cor, e = U.entra(g.t, 0, 0.6);
      g.txt('EU ME TESTO', 60, 90, { tam: 15, peso: 700, cor: k.roxo, alfa: e });
      g.txt('?', 880, 190 + 6 * Math.sin(g.t * 2), { tam: 170, peso: 800, cor: k.roxoClaro, al: 'center' });
      var h = g.txt(v.q, 60, 150, { tam: 30, peso: 700, maxW: 760, lh: 1.25, alfa: e });
      if (g.passo < 1) { var s = Math.max(0, 1 - (g.tp % 3) / 3); g.txt('penso na resposta antes de ouvir', 60, 150 + h + 30, { tam: 17, cor: k.suave, alfa: 0.5 + 0.5 * s }); return; }
      var a = U.entra(g.tp, 0, 0.6), y = 150 + h + 26;
      g.ret(60, y - 30, 880, g.quebra(v.r, 830, { tam: 22 }).length * 22 * 1.38 + 34, { cor: k.roxoClaro, raio: 12, alfa: a });
      g.txt(v.r, 84, y + 6, { tam: 22, maxW: 830, lh: 1.38, alfa: a });
    };
  });
})();
