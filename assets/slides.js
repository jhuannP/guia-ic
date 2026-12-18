/* Slides do guia da IC: o mesmo conteúdo do guia narrado (conteudo/*.js), um slide por cena.
   Cada frase da narração é um passo do slide: a legenda troca e a animação avança junto.
   slides.html?pdf=1 monta uma página 16:9 por slide, para gerar_slides_pdf.py imprimir. */
(function () {
  'use strict';
  var G = window.GUIA, U = G.util, doc = document, $ = function (id) { return doc.getElementById(id); };
  G.prepara();
  var lista = [];
  G.caps.forEach(function (c) { c.cenas.forEach(function (s, k) { lista.push({ cap: c, cena: s, k: k }); }); });
  if (!lista.length) { doc.body.textContent = 'Nenhum slide foi carregado.'; return; }
  var SELOS = { ilustracao: 'ilustração', evidencia: 'evidência do projeto', planejado: 'planejado', conceito: 'conceito', mapa: 'mapa', referencia: 'referência', sugestao: 'sugestão' };
  function guarda(k, v) { try { if (v === undefined) return localStorage.getItem('guia:' + k); localStorage.setItem('guia:' + k, v); } catch (e) { return null; } }
  function arg(n) { var m = location.search.match(new RegExp('[?&]' + n + '=([^&]*)')); return m ? decodeURIComponent(m[1]) : ''; }
  function poeFonte(el, txt) { el.textContent = ''; (txt || '').split('`').forEach(function (p, i) { if (!p) return; var e = i % 2 ? doc.createElement('code') : doc.createTextNode(p); if (i % 2) e.textContent = p; el.appendChild(e); }); }

  var raiz = doc.documentElement, cores = null;
  var tema = guarda('tema') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  function poeTema() { raiz.setAttribute('data-theme', tema); cores = G.cores(); }

  // =====================================================================================
  // Exportação em PDF: todas as páginas de uma vez, cada animação adiantada até o estado final
  // =====================================================================================
  if (arg('pdf') === '1') {
    tema = 'light'; poeTema(); doc.body.classList.add('pdf');
    var SEG = { pocos: 45, histerese: 20, cilindro: 25, ressonancia: 12, histo: 8, densidade: 8, riscos: 8, titulo: 3, paisagens: 3.93 }; // paisagens: instante em que a inclinação está no máximo // segundos de animação adiantados
    var PASSO_PDF = { riscos: 0, paisagens: 0, relogio: 1 }; // visuais em que o último passo esconde parte do quadro
    var fila = lista.slice(), faixa = arg('so').split('-'), i = 0, rasc = doc.createElement('canvas'); rasc.width = 200; rasc.height = 120; var rc = rasc.getContext('2d');
    if (faixa[0]) fila = fila.slice(parseInt(faixa[0], 10) - 1, parseInt(faixa[1] || faixa[0], 10));
    var srcs = {}; fila.forEach(function (it) { if (it.cena.visual.src) srcs[it.cena.visual.src] = 1; });
    var pre = Object.keys(srcs).map(function (s) { return new Promise(function (ok) { var im = new Image(); im.onload = im.onerror = ok; im.src = s; }); });
    var proximo = function () {
      if (i >= fila.length) { doc.title = 'PRONTO ' + fila.length; return; }
      var it = fila[i++], v = it.cena.visual, falas = it.cena._falas, pag = doc.createElement('section'); pag.className = 'pag';
      var longo = falas.reduce(function (n, f) { return n + f.txt.length; }, 0);
      pag.innerHTML = '<header class="s-topo"><span class="s-cap"></span><span class="selo"></span><span class="s-num"></span></header><div class="s-palco"><canvas width="1600" height="960"></canvas></div><p class="s-leg' + (longo > 430 ? ' longa' : '') + '"></p><footer class="s-pe"><span class="s-fonte"></span></footer>';
      pag.querySelector('.s-cap').textContent = it.cap.n + ' · ' + it.cap.titulo + (it.cena.titulo !== it.cap.titulo ? '  —  ' + it.cena.titulo : '');
      var selo = pag.querySelector('.selo'); selo.className = 'selo ' + (it.cena.selo || 'conceito'); selo.textContent = SELOS[it.cena.selo || 'conceito'];
      pag.querySelector('.s-num').textContent = (lista.indexOf(it) + 1) + ' / ' + lista.length;
      pag.querySelector('.s-leg').textContent = falas.map(function (f) { return f.txt; }).join(' ');
      poeFonte(pag.querySelector('.s-fonte'), it.cena.fonte || 'Rascunho escrito com IA, sem revisão humana. Não é evidência científica.');
      doc.body.appendChild(pag);
      var inst = G.visuais[v.tipo](v, U), cv = pag.querySelector('canvas');
      setTimeout(function () { // as cenas com figura do projeto precisam de um instante para a imagem entrar
        var passos = [], t = 0, tp = 0, g, q;
        falas.forEach(function (f) { if (passos.indexOf(f.passo) < 0) passos.push(f.passo); });
        if (PASSO_PDF[v.tipo] !== undefined && passos.indexOf(PASSO_PDF[v.tipo]) >= 0) passos = passos.slice(0, passos.indexOf(PASSO_PDF[v.tipo]) + 1);
        try {
          passos.forEach(function (p, j) {
            var dur = j === passos.length - 1 ? (SEG[v.tipo] || 5) : Math.min(SEG[v.tipo] || 5, 4); tp = 0;
            for (q = 0; q < dur * 60; q++) { t += 1 / 60; tp += 1 / 60; rc.setTransform(0.2, 0, 0, 0.2, 0, 0); g = G.ferramentas(rc, cores); g.t = t; g.tp = tp; g.passo = p; g.dt = 1 / 60; inst(g); }
          });
          var c = cv.getContext('2d'); c.fillStyle = cores.painel; c.fillRect(0, 0, 1600, 960); c.setTransform(1.6, 0, 0, 1.6, 0, 0);
          g = G.ferramentas(c, cores); g.t = t; g.tp = tp; g.passo = passos[passos.length - 1]; g.dt = 0; inst(g);
        } catch (e) { pag.querySelector('.s-leg').textContent = 'ERRO-DE-DESENHO ' + e.message; }
        try { var im = new Image(); im.src = cv.toDataURL('image/png'); cv.replaceWith(im); } catch (e) { /* tela com figura local não pode virar imagem: fica como está */ }
        setTimeout(proximo, 0);
      }, v.tipo === 'figura' ? 300 : 0);
    };
    Promise.all(pre).then(proximo);
    return;
  }

  // =====================================================================================
  // Apresentação ao vivo
  // =====================================================================================
  poeTema();
  var n = 0, k = 0, inst = null, t0 = 0, tPasso = 0, passoAnt = -1, relogio = null, vez = 0;
  var vozLigada = false, auto = false, vel = parseFloat(guarda('vel') || '1') || 1, sint = window.speechSynthesis || null, voz = null;
  var deck = $('deck');

  function ajusta() { deck.style.fontSize = Math.min(innerWidth, innerHeight * 16 / 9) / 100 + 'px'; }
  addEventListener('resize', ajusta); ajusta();

  function escolheVoz() {
    if (!sint) return; var PREF = [/google portugu[eê]s do brasil/i, /francisca|antonio|thalita/i, /luciana/i], salva = guarda('voz');
    var vs = sint.getVoices().filter(function (v) { return /^pt([-_]|$)/i.test(v.lang); });
    function nota(v) { if (v.name === salva) return -1; var b = /br/i.test(v.lang) ? 0 : 20; for (var i = 0; i < PREF.length; i++) if (PREF[i].test(v.name)) return b + i; return b + 9; }
    vs.sort(function (a, b) { return nota(a) - nota(b); }); voz = vs[0] || null;
  }
  if (sint) { escolheVoz(); if (sint.addEventListener) sint.addEventListener('voiceschanged', escolheVoz); setTimeout(escolheVoz, 800); }

  function tempoLeitura(txt) { return Math.max(2.2, txt.split(/\s+/).length / (2.7 * vel)) * 1000; }
  function cala() { vez++; clearTimeout(relogio); if (sint) sint.cancel(); }
  function narra() { // fala o passo atual (se a voz estiver ligada) e, no modo “seguir sozinho”, agenda o próximo
    cala(); var meu = vez, f = lista[n].cena._falas[k]; if (!f) return;
    var segue = function () { if (meu !== vez || !auto) return; relogio = setTimeout(function () { if (meu === vez) avanca(1, true); }, 500); };
    if (vozLigada && sint && voz) {
      relogio = setTimeout(function () {
        if (meu !== vez) return; var u = new SpeechSynthesisUtterance(G.pron(f.txt)); u.lang = voz.lang.replace('_', '-'); u.voice = voz; u.rate = vel;
        u.onend = segue; u.onerror = function (e) { if (e.error !== 'interrupted' && e.error !== 'canceled') segue(); };
        narra.atual = u; sint.speak(u);
      }, 80);
    } else if (auto) relogio = setTimeout(segue, tempoLeitura(f.txt));
  }

  function pinta() {
    var it = lista[n], falas = it.cena._falas, f = falas[k], leg = $('s-leg');
    leg.textContent = f ? f.txt : ''; leg.className = 's-leg' + (f && f.txt.length > 165 ? ' longa' : '');
    var ps = $('s-passos'); ps.textContent = '';
    falas.forEach(function (x, i) { var d = doc.createElement('i'); d.className = i === k ? 'aqui' : (i < k ? 'feito' : ''); ps.appendChild(d); });
    Array.prototype.forEach.call($('s-falas').children, function (li, i) { li.className = i === k ? 'agora' : ''; });
    var total = lista.reduce(function (s, x) { return s + x.cena._falas.length; }, 0), antes = 0; for (var i = 0; i < n; i++) antes += lista[i].cena._falas.length;
    $('s-prog').style.width = ((antes + k + 1) / total * 100) + '%';
    try { history.replaceState(null, '', '#' + (n + 1) + (k ? '.' + (k + 1) : '')); } catch (e) { /* file:// em alguns navegadores */ }
    guarda('slide', n + ',' + k);
  }
  function vai(novo, passo, semNarrar) {
    n = U.lim(novo, 0, lista.length - 1); var it = lista[n], falas = it.cena._falas;
    k = passo === 'fim' ? falas.length - 1 : U.lim(passo || 0, 0, falas.length - 1);
    try { inst = G.visuais[it.cena.visual.tipo](it.cena.visual, U); } catch (e) { inst = null; console.error(e); }
    t0 = performance.now(); passoAnt = -1;
    $('s-cap').textContent = it.cap.n + ' · ' + it.cap.titulo;
    var selo = $('s-selo'); selo.className = 'selo ' + (it.cena.selo || 'conceito'); selo.textContent = SELOS[it.cena.selo || 'conceito'];
    $('s-num').textContent = (n + 1) + ' / ' + lista.length;
    poeFonte($('s-fonte'), it.cena.fonte || '');
    $('tela').setAttribute('aria-label', 'Animação: ' + it.cena.titulo);
    var ol = $('s-falas'); ol.textContent = '';
    falas.forEach(function (x, i) { var li = doc.createElement('li'); li.textContent = x.txt; li.addEventListener('click', function () { k = i; pinta(); narra(); }); ol.appendChild(li); });
    Array.prototype.forEach.call(doc.querySelectorAll('#s-lista button'), function (b, i) { b.classList.toggle('aqui', i === n); });
    pinta(); if (!semNarrar) narra();
  }
  function avanca(d, deAuto) {
    var falas = lista[n].cena._falas;
    if (d > 0) { if (k < falas.length - 1) { k++; pinta(); narra(); } else if (n < lista.length - 1) vai(n + 1, 0); else if (deAuto) { auto = false; pintaBotoes(); } }
    else { if (k > 0) { k--; pinta(); narra(); } else if (n > 0) vai(n - 1, 'fim'); }
  }

  // ---------- lista de todos os slides ----------
  (function () {
    var cx = $('s-lista'), grade = null, cap = null;
    lista.forEach(function (it, i) {
      if (it.cap !== cap) { cap = it.cap; var h = doc.createElement('h3'), s = doc.createElement('span'); s.textContent = cap.n + ' · '; h.appendChild(s); h.appendChild(doc.createTextNode(cap.titulo)); cx.appendChild(h); grade = doc.createElement('div'); grade.className = 'grade'; cx.appendChild(grade); }
      var b = doc.createElement('button'), nb = doc.createElement('b'); nb.textContent = String(i + 1); b.appendChild(nb); b.appendChild(doc.createTextNode(it.cena.titulo));
      b.addEventListener('click', function () { $('s-mapa').hidden = true; vai(i, 0); }); grade.appendChild(b);
    });
  })();

  // ---------- controles ----------
  function pintaBotoes() { $('b-voz').classList.toggle('on', vozLigada); $('b-auto').classList.toggle('on', auto); }
  function acao(a) {
    if (a === 'prox') avanca(1); else if (a === 'ant') avanca(-1);
    else if (a === 'mapa') { var m = $('s-mapa'); m.hidden = !m.hidden; if (!m.hidden) { cala(); var aq = m.querySelector('button.aqui'); if (aq && aq.scrollIntoView) aq.scrollIntoView({ block: 'center' }); } }
    else if (a === 'notas') $('s-notas').hidden = !$('s-notas').hidden;
    else if (a === 'voz') { vozLigada = !vozLigada; pintaBotoes(); if (vozLigada || auto) narra(); else cala(); }
    else if (a === 'auto') { auto = !auto; pintaBotoes(); if (auto) narra(); else if (!vozLigada) cala(); }
    else if (a === 'tema') { tema = tema === 'dark' ? 'light' : 'dark'; guarda('tema', tema); poeTema(); }
    else if (a === 'cheia') { if (doc.fullscreenElement) doc.exitFullscreen(); else if (raiz.requestFullscreen) raiz.requestFullscreen().catch(function () {}); }
  }
  doc.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (b) { acao(b.getAttribute('data-a')); return; }
    if (e.target.closest('.s-notas, .s-mapa, .s-barra')) return;
    if (e.target.closest('.deck')) avanca(e.clientX < innerWidth * 0.3 ? -1 : 1);
  });
  doc.addEventListener('keydown', function (e) {
    var t = e.key; if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (t === 'Escape') { $('s-mapa').hidden = true; $('s-notas').hidden = true; return; }
    if (!$('s-mapa').hidden) { if (t === 'o' || t === 'O') acao('mapa'); return; }
    if (t === 'ArrowRight' || t === ' ' || t === 'Enter') { e.preventDefault(); avanca(1); }
    else if (t === 'ArrowLeft' || t === 'Backspace') { e.preventDefault(); avanca(-1); }
    else if (t === 'ArrowDown' || t === 'PageDown') { e.preventDefault(); vai(n + 1, 0); }
    else if (t === 'ArrowUp' || t === 'PageUp') { e.preventDefault(); vai(n - 1, 0); }
    else if (t === 'Home') vai(0, 0); else if (t === 'End') vai(lista.length - 1, 0);
    else if (/^[fF]$/.test(t)) acao('cheia'); else if (/^[nN]$/.test(t)) acao('notas'); else if (/^[oO]$/.test(t)) acao('mapa');
    else if (/^[vV]$/.test(t)) acao('voz'); else if (/^[aA]$/.test(t)) acao('auto'); else if (/^[tT]$/.test(t)) acao('tema');
  });
  var tx = null; doc.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  doc.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 60 && $('s-mapa').hidden) avanca(dx < 0 ? 1 : -1); }, { passive: true });
  var some = null; function mexeu() { doc.body.classList.add('mexeu'); clearTimeout(some); some = setTimeout(function () { doc.body.classList.remove('mexeu'); }, 2600); }
  doc.addEventListener('mousemove', mexeu); doc.addEventListener('touchstart', mexeu, { passive: true }); mexeu();
  addEventListener('beforeunload', cala);
  addEventListener('hashchange', function () { var h = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash); if (h && (parseInt(h[1], 10) - 1 !== n || (parseInt(h[2] || '1', 10) - 1) !== k)) vai(parseInt(h[1], 10) - 1, parseInt(h[2] || '1', 10) - 1); });

  // ---------- laço de desenho ----------
  var tela = $('tela'), ctx = tela.getContext('2d'), ultimo = performance.now();
  function quadro(agora) {
    requestAnimationFrame(quadro);
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5), w = Math.round(tela.clientWidth * dpr), h = Math.round(tela.clientHeight * dpr); if (!w || !h) return;
    if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; }
    var esc = Math.min(w / 1000, h / 600), dt = Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = cores.painel; ctx.fillRect(0, 0, w, h); ctx.setTransform(esc, 0, 0, esc, (w - 1000 * esc) / 2, (h - 600 * esc) / 2);
    var f = lista[n].cena._falas[k], passo = f ? f.passo : 0; if (passo !== passoAnt) { passoAnt = passo; tPasso = agora; }
    var g = G.ferramentas(ctx, cores); g.t = (agora - t0) / 1000; g.tp = (agora - tPasso) / 1000; g.passo = passo; g.dt = dt;
    if (!inst) return;
    try { inst(g); } catch (e) { if (!inst._erro) { inst._erro = 1; console.error('slide', n + 1, e); } g.txt('Erro ao desenhar este slide: ' + e.message, 40, 60, { tam: 18, cor: cores.rosa, maxW: 900 }); }
  }

  G.slides = { total: lista.length, estado: function () { return { n: n, k: k, auto: auto, voz: vozLigada, vozNome: voz && voz.name }; }, vai: vai, avanca: avanca,
    adianta: function (seg) { var c2 = doc.createElement('canvas').getContext('2d'), f = lista[n].cena._falas[k], passo = f ? f.passo : 0; if (passoAnt !== passo) { passoAnt = passo; tPasso = performance.now(); } for (var q = 0; q < seg * 60 && inst; q++) { t0 -= 1000 / 60; tPasso -= 1000 / 60; var g = G.ferramentas(c2, cores); g.t = (performance.now() - t0) / 1000; g.tp = (performance.now() - tPasso) / 1000; g.passo = passo; g.dt = 1 / 60; inst(g); } } };

  var h = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash), pos = (guarda('slide') || '0,0').split(',');
  pintaBotoes(); vai(h ? parseInt(h[1], 10) - 1 : parseInt(pos[0], 10) || 0, h ? parseInt(h[2] || '1', 10) - 1 : parseInt(pos[1], 10) || 0, true);
  requestAnimationFrame(quadro);
})();
