// Estado único de leitura, áudio e demonstração.
(() => {
  'use strict';
  const G=window.GUIA, {caps,leituras,fontes,icon}=G, $=id=>document.getElementById(id);
  const voz=$('voz'),texto=$('texto'),apoio=$('apoio'),consulta=$('consulta'),modal=$('modal'),corpo=$('corpoModal');
  const pad=n=>String(n).padStart(2,'0'),tempo=t=>Math.floor(t/60)+':'+pad(Math.floor(t)%60);
  const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const simples=t=>{const el=document.createElement('template');el.innerHTML=t;return el.content.textContent};
  const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const ler=k=>{try{return localStorage.getItem('guia:'+k)||''}catch{return ''}};
  const gravar=(k,v)=>{try{localStorage.setItem('guia:'+k,v);return true}catch{return false}};
  const movel=matchMedia('(max-width: 760px)');
  let c=-1,i=0,cap,atual,referencias,paragrafos,fim=false,salto=false,ajuste=0,leituraManual=false;
  const secoes={0:'A pergunta',3:'Modelo e simulação',7:'Evidências',9:'Sinal e incerteza',13:'Perspectivas'};
  const rotulo=k=>fontes[k]?.label||'Caderno · '+k;
  const botaoFonte=(k,numero=false)=>'<button class="fonte" data-ref="'+k+'">'+icon('livro')+'<span>'+(numero?'<b class="numero">'+numero+'</b> ':'')+rotulo(k)+'<small>'+esc(fontes[k]?.title||simples(leituras[k][0]))+'</small></span>'+icon('seta')+'</button>';
  const seletor=$('narrador');
  const temVoz=nome=>Object.hasOwn(G.trilhas,nome);
  const preferida=ler('narrador');
  let narrador=temVoz(preferida)?preferida:'lua';
  seletor.value=narrador;
  const arquivo=id=>'assets/voz/'+narrador+'/'+id+'.m4a';
  const marcas=(nome,id)=>id.includes('-s')?[0,0]:temVoz(nome)?G.trilhas[nome][id]:[0,G.audio[id].segundos];

  // Cada locução tem sua própria linha do tempo. Localiza a mesma frase e a
  // fração já ouvida dentro dela. A gravação antiga só tem duração por trecho.
  function converterTempo(id,segundos,de,para){
    const a=marcas(de,id),b=marcas(para,id);
    const t=Math.min(Math.max(0,segundos),a.at(-1));
    if(a.length!==b.length)return t/a.at(-1)*b.at(-1);
    const j=Math.min(a.length-2,a.findLastIndex(m=>m<=t));
    return b[j]+(t-a[j])/(a[j+1]-a[j])*(b[j+1]-b[j]);
  }
  function cronometrar(){
    caps.forEach((ch,n)=>{
      ch.duracao=0;let k=0,m=0;
      ch.trechos.forEach(t=>{
        t.tempo=ch.duracao;
        // Trechos sem narração não ocupam número de áudio: os arquivos gravados continuam valendo.
        if(t.semVoz){t.id=(n+1)+'-s'+(++m);return}
        t.id=(n+1)+'-'+(++k);
        ch.duracao+=marcas(narrador,t.id).at(-1);
      });
    });
  }
  function exibirDuracao(){
    $('tempoCapitulo').textContent=tempo(cap.duracao)+' de áudio';
    $('duracao').textContent=tempo(cap.duracao);
    $('progresso').max=cap.duracao;
    for(const item of consulta.querySelectorAll('.usos [data-jump]')){
      const [n,j]=item.dataset.jump.split(',').map(Number);
      item.querySelector('time').textContent=tempo(caps[n].trechos[j].tempo);
    }
  }
  cronometrar();
  $('lista').innerHTML=caps.map((ch,n)=>(secoes[n]?'<h3>'+secoes[n]+'</h3>':'')+'<button data-cap="'+n+'"><span>'+pad(n+1)+'</span>'+ch.nome+'<i class="marca-anos">'+[1,2].filter(a=>ch.trechos.some(t=>(t.ano||1)===a)).map(a=>'<b class="a'+a+'" title="'+a+'º ano"></b>').join('')+'</i></button>').join('');
  const indices=Array.from($('lista').querySelectorAll('button'));
  function menu(aberto){
    document.body.classList.toggle('aberto',aberto);$('sombra').hidden=!aberto;
    $('menu').setAttribute('aria-expanded',aberto);
    if(aberto)indices[c].scrollIntoView({block:'nearest'});
  }
  movel.addEventListener('change',()=>{menu(false);rolar()});
  $('menu').onclick=()=>menu(!document.body.classList.contains('aberto'));
  $('fecharMenu').onclick=$('sombra').onclick=()=>menu(false);
  const testesPorCapitulo=[[1],[1],[2],[3],[4],[5,6],[7],[8],[13],[9],[10],[11,14],[12],[15],[15]];
  function desenharTexto(){
    referencias=[...new Set(cap.trechos.flatMap(t=>t.refs))];
    const linha=(t,j)=>{
      const citacoes=t.refs.map(k=>'<button class="citacao" data-ref="'+k+'" title="'+rotulo(k)+'" aria-label="Consultar '+rotulo(k)+'">'+(referencias.indexOf(k)+1)+'</button>').join('');
      return (j===t.grupo.inicio?'<h2>'+t.grupo.titulo+'</h2>':'')+
        '<div class="trecho ano'+(t.ano||1)+(t.semVoz?' semVoz':'')+'" data-i="'+j+'"><button class="fala" aria-label="Selecionar trecho '+(j+1)+'">'+icon('som')+'</button><p>'+(t.semVoz?'<span class="selo-novo">novo · sem narração ainda</span> ':'')+t.texto+' <span class="citacoes">'+citacoes+'</span></p>'+
        (t.formula?'<div class="formula">'+t.formula+'</div>':'')+'</div>'+
        (cap.trechos[j+1]?.grupo!==t.grupo?'<button class="extraBtn" data-grupo="'+cap.grupos.indexOf(t.grupo)+'">'+icon('livro')+'Aprofundar no caderno '+icon('seta')+'</button>':'');
    };
    const anos=new Set(cap.trechos.map(t=>t.ano||1));
    const legenda='<div class="legenda-anos">'+(anos.has(1)?'<span class="l1">1º ano · até o relatório de junho de 2026</span>':'')+(anos.has(2)?'<span class="l2">2º ano · o que veio depois</span>':'')+'</div>';
    texto.innerHTML='<div class="entrada"><div class="meta">Capítulo '+pad(c+1)+' <i></i> <span id="tempoCapitulo"></span></div><h1>'+cap.titulo+'</h1>'+legenda+
      cap.trechos.map(linha).join('')+
      '<details class="revisao"><summary>Para revisar<br><b>'+cap.pergunta+'</b></summary><p>'+cap.resposta+'</p></details>'+
      '<details class="exercicios"><summary>Testar o que aprendi</summary>'+testesPorCapitulo[c].map(n=>'<h3>Questões do caderno · Entrada '+n+'</h3>'+G.testes[n].join('')).join('')+'</details>'+
      (c<caps.length-1?'<button class="proximo" data-cap="'+(c+1)+'">'+caps[c+1].nome+icon('seta')+'</button>':'<button class="proximo" data-nota>Registrar uma ideia '+icon('nota')+'</button>')+'</div>';
    paragrafos=[...texto.querySelectorAll('.trecho')];
    indices.forEach((b,n)=>b.setAttribute('aria-current',n===c?'step':'false'));
    if(!movel.matches||document.body.classList.contains('aberto'))indices[c].scrollIntoView({block:'nearest'});
    $('faixa').textContent=pad(c+1)+'  ·  '+cap.nome;
    exibirDuracao();
    document.title=cap.nome+' · Guia da IC';
  }
  function rolar(){
    const el=paragrafos[i],alto=texto.clientHeight;
    const topo=el.getBoundingClientRect().top-texto.getBoundingClientRect().top;
    const pos=i===0&&topo+texto.scrollTop+el.offsetHeight<=alto?0:
      texto.scrollTop+topo-Math.max(4,Math.min(alto*.19,(alto-el.offsetHeight)/2));
    leituraManual=false;texto.scrollTop=pos;
  }
  function expandir(on){
    apoio.classList.toggle('maior',on);
    $('ampliar').innerHTML=icon(on?'reduzir':'ampliar');
    $('ampliar').setAttribute('aria-label',on?'Reduzir painel':'Ampliar painel');
    if(!on&&movel.matches)rolar();
  }
  $('ampliar').onclick=()=>expandir(!apoio.classList.contains('maior'));
  function voltar(){
    if(consulta.hidden)return;
    consulta.hidden=$('voltar').hidden=true;$('palco').hidden=false;
    $('parar').hidden=!$('figura').querySelector('canvas,.universo');
    $('tipo').textContent=G.categoria;
    $('conteudo').scrollTop=0;
    consulta.replaceChildren();
    if(movel.matches)expandir(false);
  }
  $('voltar').onclick=voltar;
  function controles(){
    $('play').innerHTML=icon(voz.paused?'play':'pause');
    $('play').title=voz.paused?(fim?'Ouvir novamente':'Ouvir capítulo'):'Pausar narração';
    $('play').setAttribute('aria-label',$('play').title);
    $('status').textContent=(fim?'Concluído':voz.paused?'Narração':'Ouvindo')+' · Trecho '+(i+1)+' de '+cap.trechos.length;
    document.body.classList.toggle('tocando',!voz.paused);
    $('antes').disabled=!c&&!i;$('depois').disabled=c===caps.length-1&&i===cap.trechos.length-1;
  }
  function relogio(){
    const t=fim?cap.duracao:atual.tempo+voz.currentTime;
    $('decorrido').textContent=tempo(t);
    if(!salto)$('progresso').value=t;
    $('progresso').style.setProperty('--pc',100*t/cap.duracao+'%');
    if(!salto)gravar('posicao',[c,i,fim?marcas(narrador,atual.id).at(-1):voz.currentTime,narrador].join(','));
  }
  function erro(){
    if(atual)$('status').textContent='Áudio indisponível · '+atual.id+'.m4a';
  }
  function tocar(){
    voltar();rolar();
    if(fim)return selecionar(c,0,true);
    reproduzir();
  }
  function reproduzir(){
    voz.playbackRate=+$('velocidade').value;
    voz.play().catch(e=>{if(e.name!=='AbortError')erro()});
  }
  function selecionar(n,j,ouvir=false,offset=0,manual=false){
    const mudou=c!==n;
    if(mudou){c=n;cap=caps[c];desenharTexto()}
    const anterior=atual;
    i=j;atual=cap.trechos[i];fim=false;
    if(mudou)expandir(false);
    voltar();
    paragrafos.forEach((el,k)=>{el.classList.toggle('ativo',i===k);el.querySelector('.fala').setAttribute('aria-pressed',i===k)});
    if(!manual)rolar();
    if(!manual&&movel.matches&&apoio.classList.contains('maior'))expandir(false);
    if(atual.semVoz&&ouvir&&!manual){
      // Em reprodução, pula o trecho ainda sem narração (o texto continua na página).
      const prox=cap.trechos.findIndex((t,k)=>k>i&&!t.semVoz);
      if(prox>=0)return selecionar(c,prox,true);
      if($('continuar').checked&&c+1<caps.length)return selecionar(c+1,0,true);
      fim=true;
    }
    if(atual!==anterior){
      voz.pause();
      if(atual.semVoz)voz.removeAttribute('src');else voz.src=arquivo(atual.id);
      G.mostrar(atual);
      $('conteudo').scrollTop=0;
      $('fontes').innerHTML='<h3>Fontes deste trecho</h3>'+atual.refs.map(k=>botaoFonte(k,referencias.indexOf(k)+1)).join('')+
        '<button class="extraBtn" data-grupo="'+cap.grupos.indexOf(atual.grupo)+'">'+icon('livro')+'Caderno · '+atual.grupo.leituras.length+' leituras '+icon('seta')+'</button>';
    }
    if(!atual.semVoz)voz.currentTime=offset;
    controles();relogio();
    if(atual.semVoz){$('status').textContent='Trecho novo · sem narração ainda · Trecho '+(i+1)+' de '+cap.trechos.length;return}
    if(ouvir)tocar();
  }
  function avancar(d,ouvir=!voz.paused){
    let n=c,j=i+d;
    if(j<0){if(!n)return;j=caps[--n].trechos.length-1}
    if(j>=cap.trechos.length){if(n===caps.length-1)return;n++;j=0}
    if(ouvir&&d<0)while(j>0&&caps[n].trechos[j].semVoz)j--;
    selecionar(n,j,ouvir);
  }
  voz.onplay=voz.onpause=controles;voz.ontimeupdate=relogio;voz.onerror=erro;
  voz.onended=()=>{
    if(i+1<cap.trechos.length||($('continuar').checked&&c+1<caps.length))avancar(1,true);
    else{fim=true;controles();relogio()}
  };
  $('antes').onclick=()=>avancar(-1);$('depois').onclick=()=>avancar(1);
  $('play').onclick=()=>voz.paused?tocar():voz.pause();
  $('velocidade').onchange=()=>{
    voz.defaultPlaybackRate=voz.playbackRate=+$('velocidade').value;
  };
  seletor.onchange=()=>{
    const nova=seletor.value;
    if(!temVoz(nova)||nova===narrador)return;
    const continuar=!voz.paused&&!fim;
    const t=atual.semVoz?0:converterTempo(atual.id,voz.currentTime,narrador,nova);
    voz.pause();
    narrador=nova;
    gravar('narrador',narrador);
    cronometrar();exibirDuracao();
    // Trocar apenas o áudio preserva o laboratório, a fonte e a rolagem.
    if(!atual.semVoz){voz.src=arquivo(atual.id);voz.currentTime=fim?0:t}
    controles();relogio();
    if(continuar)reproduzir();
  };
  $('progresso').oninput=e=>{salto=true;$('decorrido').textContent=tempo(+e.target.value)};
  $('progresso').onchange=e=>{
    const t=Math.min(+e.target.value,cap.duracao-.15);
    const j=cap.trechos.findLastIndex(s=>s.tempo<=t);
    salto=false;selecionar(c,j,!voz.paused,t-cap.trechos[j].tempo);
  };
  for(const ev of ['wheel','touchmove','pointerdown','keydown'])texto.addEventListener(ev,()=>{leituraManual=true},{passive:true});
  texto.onscroll=()=>{
    clearTimeout(ajuste);
    if(!leituraManual||!consulta.hidden||!voz.paused)return;
    ajuste=setTimeout(()=>{
      if(!leituraManual||!consulta.hidden||!voz.paused)return;
      const y=texto.getBoundingClientRect().top+texto.clientHeight*.32;
      const j=texto.scrollTop<5?0:Math.max(0,paragrafos.findLastIndex(p=>p.getBoundingClientRect().top<=y));
      if(j!==i)selecionar(c,j,false,0,true);
    },100);
  };

  // Fontes compiladas. O conteúdo dos arquivos é mostrado como texto.
  // A mesma ficha atende ao palco e à consulta de uma citação.
  G.paginas=(k,j=0,modo='pt')=>{
    const f=fontes[k],[p,img]=f.pages[j],id=img.split('/').pop().split('.')[0];
    const temPT=!!G.folhasPT[id];
    if(!temPT)modo='original';
    const paginas=f.pages.map(([num],a)=>f.pages.length===1?'<b>PDF '+num+'</b>':
      '<button data-pagina="'+k+'" data-n="'+a+'" aria-pressed="'+(j===a)+'">PDF '+num+'</button>').join('');
    const modos=temPT?[['pt','PT-BR','Tradução de estudo'],['texto','Texto','Texto selecionável em português'],['original','Original','Página original do PDF']]
      .map(([m,rotulo,t])=>'<button title="'+t+'" aria-pressed="'+(modo===m)+'" data-modo="'+m+'">'+rotulo+'</button>').join(''):'';
    const src=modo==='pt'?'assets/paginas-pt/'+id+'.jpg':img;
    const alt=(modo==='pt'?'Tradução de estudo · ':'Original · ')+esc(f.label)+' · PDF '+p;
    return '<div class="paginas" data-chave="'+k+'" data-indice="'+j+'" data-id="'+id+'" data-versao="'+modo+'">'+
      '<div class="opcoesPT"><div class="numsPT">'+paginas+'</div><div class="tipoPT">'+modos+'</div>'+
      (modo==='original'?'':'<button data-grifos title="Ir ao próximo trecho grifado">Grifos</button>')+'</div>'+
      (modo==='texto'?G.folhasPT[id]:'<img class="foto" tabindex="0" role="button" aria-label="Ampliar · '+alt+'" src="'+src+'" alt="'+alt+'">')+'</div>';
  };
  function trocarPagina(btn){
    const atual=btn.closest('.paginas'),{chave,indice,versao}=atual.dataset;
    const area=$('conteudo'),y=atual.getBoundingClientRect().top-area.getBoundingClientRect().top;
    const modo=btn.dataset.modo||versao,n=+(btn.dataset.n??indice);
    const tpl=document.createElement('template');
    tpl.innerHTML=G.paginas(chave,n,modo);
    const nova=tpl.content.firstElementChild;
    atual.replaceWith(nova);
    if(y<0)area.scrollTop+=y;
    nova.querySelector(btn.dataset.modo?'.tipoPT [aria-pressed=true]':'.numsPT [aria-pressed=true]')?.focus({preventScroll:true});
  }
  async function irAoGrifo(btn){
    const bloco=btn.closest('.paginas'),area=$('conteudo'),img=bloco.querySelector('img');
    let ys;
    if(img){
      if(!img.naturalHeight){try{await img.decode()}catch{return}}
      if(!img.isConnected)return;
      const box=img.getBoundingClientRect();
      ys=G.grifosPT[bloco.dataset.id].map(y=>box.top+y*box.height);
    }else{
      ys=[];
      for(const el of bloco.querySelectorAll('mark,.grifoPT')){
        const y=el.getBoundingClientRect().top;
        if(!ys.length||y-ys.at(-1)>45)ys.push(y);
      }
    }
    const j=Number(btn.dataset.grifos||0)%ys.length;
    btn.dataset.grifos=j+1;
    btn.textContent='Grifo '+(j+1)+'/'+ys.length;
    const topo=area.getBoundingClientRect().top+bloco.querySelector('.opcoesPT').offsetHeight;
    area.scrollTop+=ys[j]-topo-16;
  }
  $('apoio').addEventListener('keydown',e=>{
    if(e.target.matches('.paginas .foto')&&['Enter',' '].includes(e.key)){
      e.preventDefault();e.stopPropagation();e.target.click();
    }
  });
  G.excertos=k=>fontes[k].excerpts.map(([file,linhas,raw],j)=>'<details class="arquivo" '+(!j?'open':'')+'><summary>'+esc(file)+' · L'+linhas+'</summary><pre>'+esc(raw)+'</pre></details>').join('');
  consulta.addEventListener('toggle',e=>{
    if(e.target.matches('.extra')&&e.target.open){
      const area=$('conteudo');
      const y=e.target.getBoundingClientRect().top-area.getBoundingClientRect().top;
      if(y>area.clientHeight*.35)area.scrollTop+=y-10;
    }
  },true);
  function consultaLocal(nome,html){
    voz.pause();leituraManual=false;$('voltar').hidden=consulta.hidden=false;$('palco').hidden=$('parar').hidden=true;
    $('tipo').textContent=nome;consulta.innerHTML=html;
    $('conteudo').scrollTop=0;
    for(const el of consulta.querySelectorAll('[data-widget]'))G.complemento(el);
    if(movel.matches)expandir(true);
  }
  function usos(k){
    const botoes=[];
    caps.forEach((ch,n)=>ch.trechos.forEach((t,j)=>{
      if(!t.refs.includes(k))return;
      botoes.push('<button class="resultado" data-jump="'+n+','+j+'"><b>'+pad(n+1)+' · '+ch.nome+' · <time>'+tempo(t.tempo)+'</time></b>'+t.texto+'</button>');
    }));
    return '<details class="usos"><summary>Onde usamos esta fonte ('+botoes.length+')</summary>'+botoes.join('')+'</details>';
  }
  function fonte(k){
    if(leituras[k])return caderno([k],k);
    const f=fontes[k];
    consultaLocal('Fonte','<div class="meta">'+f.label+'</div><h2>'+esc(f.title)+'</h2><p>'+esc(f.note)+'</p>'+
      usos(k)+(f.pages?G.paginas(k,atual.tipo==='pagina-'+k?atual.passo:0):G.excertos(k))+(f.file?'<code>'+esc(f.file)+'</code>':'')+
      (f.doi?'<p class="doi">DOI <code>https://doi.org/'+esc(f.doi)+'</code><button class="extraBtn" data-doi="'+k+'">Copiar link</button></p>':''));
  }
  function caderno(keys,foco){
    consultaLocal('Caderno',keys.map(k=>{
      const [titulo,body,file]=leituras[k];
      return '<details class="extra" '+(foco===k?'open':'')+'><summary>'+k+' · '+titulo+'</summary>'+body+'<code>'+file+'</code></details>';
    }).join(''));
  }
  function janela(titulo,html,foto=false){
    voz.pause();$('tituloModal').textContent=titulo;corpo.innerHTML=html;
    $('mais').hidden=$('menos').hidden=!foto;
    modal.classList.toggle('zoom',foto);modal.showModal();corpo.scrollTop=corpo.scrollLeft=0;
  }
  $('fechar').onclick=()=>modal.close();
  modal.onclick=e=>{if(e.target===modal)modal.close()};
  function imagem(img){
    janela(img.alt||'Figura','<img alt="" src="'+esc(img.getAttribute('src'))+'">',true);
    let largura=100;
    if(img.closest('.paginas')){
      largura=Math.min(100,880/corpo.clientWidth*100);
      const foto=corpo.firstChild;
      foto.style.width=largura+'%';
      const topo=$('conteudo').getBoundingClientRect().top-img.getBoundingClientRect().top;
      if(topo>0)foto.decode().then(()=>{if(foto.isConnected)corpo.scrollTop=topo/img.height*foto.height}).catch(()=>{});
    }
    const zoom=delta=>{largura=Math.min(400,Math.max(50,largura+delta));corpo.firstChild.style.width=largura+'%'};
    $('mais').onclick=()=>zoom(25);$('menos').onclick=()=>zoom(-25);
  }
  const busca=caps.flatMap((ch,n)=>ch.trechos.map((t,j)=>({
    nome:pad(n+1)+' · '+t.grupo.titulo,t:t.texto,n,j,
    filtro:norm([ch.nome,ch.titulo,t.grupo.titulo,t.texto,...t.refs.map(rotulo)].join(' '))
  })));
  function pesquisar(acervo=false){
    janela(acervo?'Fontes do guia':'Buscar no guia','<input type="search" aria-label="Buscar" id="termo" placeholder="Assunto, autor ou expressão…"><div id="resultados"></div>');
    const campo=$('termo');
    campo.oninput=()=>{
      const v=norm(campo.value.trim()),tem=t=>norm(t).includes(v);
      const hits=Object.entries(fontes).filter(([,f])=>tem([f.label,f.title,f.note,f.doi].join(' '))).map(([k])=>botaoFonte(k)).join('');
      const trechos=busca.filter(b=>b.filtro.includes(v)).map(b=>'<button class="resultado" data-jump="'+b.n+','+b.j+'"><b>'+b.nome+'</b>'+b.t+'</button>').join('');
      const extras=Object.entries(leituras).filter(([,l])=>tem(simples(l[0]))).map(([k])=>botaoFonte(k)).join('');
      $('resultados').innerHTML=(acervo?hits:trechos+hits+extras)||'<p>Nenhuma correspondência.</p>';
    };campo.oninput();campo.focus();
  }
  $('buscar').onclick=()=>pesquisar();$('acervo').onclick=()=>pesquisar(true);
  let notas=ler('notas');
  $('notas').onclick=()=>{
    janela('Minhas notas','<button class="extraBtn" id="citar">'+icon('nota')+'Inserir trecho '+atual.id+'</button><textarea aria-label="Anotações" placeholder="Uma dúvida, um teste, uma ideia…"></textarea><p id="salvo">Armazenadas neste navegador, neste endereço.</p><button class="proximo" id="exportar">Exportar notas</button>');
    const area=corpo.querySelector('textarea');area.value=notas;
    area.oninput=()=>{notas=area.value;$('salvo').textContent=gravar('notas',notas)?'Salvo neste navegador.':'Memória temporária. Exporte antes de sair.'};
    $('citar').onclick=()=>{area.value+='\n\n['+atual.id+'] '+cap.nome+' · '+atual.refs.map(rotulo).join(' / ')+'\n'+atual.texto+'\n';area.oninput();area.focus();area.selectionStart=area.selectionEnd=area.value.length};
    $('exportar').onclick=()=>{
      const link=document.createElement('a');link.download='notas-da-ic.txt';link.href=URL.createObjectURL(new Blob([notas],{type:'text/plain;charset=utf-8'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
    };
  };
  document.addEventListener('click',e=>{
    const alvo=e.target.closest('button,img,.trecho');
    if(!alvo||getSelection().toString()&&alvo.matches('.trecho'))return;
    const d=alvo.dataset,el=alvo.closest('.trecho');
    if(alvo.matches('#apoio img'))return imagem(alvo);
    if(alvo.matches('.quiz button')){
      voz.pause();
      const quiz=alvo.closest('.quiz');
      quiz.classList.add('resp');
      for(const b of quiz.querySelectorAll('button')){
        b.classList.toggle('certo',b.hasAttribute('data-ok'));
        b.classList.toggle('errado',b===alvo&&!b.hasAttribute('data-ok'));
      }
      const explicacao=quiz.querySelector('.exp');
      if(explicacao){
        if(!explicacao.querySelector('strong.aviso'))explicacao.insertAdjacentHTML('afterbegin','<strong role="status" class="aviso"></strong>');
        explicacao.querySelector('strong.aviso').textContent=alvo.hasAttribute('data-ok')?'Resposta correta. ':'Reveja a alternativa em verde. ';
      }
      return;
    }
    if(d.cap){menu(false);return selecionar(+d.cap,0)}
    if(d.jump){
      if(modal.open)modal.close();
      const [n,j]=d.jump.split(',').map(Number);
      if(c===n&&i===j){voltar();rolar();return}
      return selecionar(n,j);
    }
    if(d.doi){
      const link='https://doi.org/'+fontes[d.doi].doi;
      const falha=()=>{const r=document.createRange();r.selectNodeContents(alvo.previousElementSibling);getSelection().removeAllRanges();getSelection().addRange(r);alvo.textContent='Link selecionado'};
      if(navigator.clipboard)navigator.clipboard.writeText(link).then(()=>alvo.textContent='Link copiado',falha);
      else falha();
      return;
    }
    if(d.nota!==undefined)return $('notas').click();
    if(d.pagina||d.modo)return trocarPagina(alvo);
    if(d.grifos!==undefined)return irAoGrifo(alvo);
    if(d.grupo){
      const grupo=cap.grupos[+d.grupo];
      if(atual.grupo!==grupo)selecionar(c,grupo.inicio,false,0,true);
      return caderno(grupo.leituras);
    }
    if(d.ref){
      if(modal.open)modal.close();
      if(el&&+el.dataset.i!==i)selecionar(c,+el.dataset.i,false,0,true);
      return fonte(d.ref);
    }
    if(el){
      if(+el.dataset.i!==i)selecionar(c,+el.dataset.i,!voz.paused);
      else if(!consulta.hidden)voltar();
      else if(alvo.matches('.fala'))$('play').click();
    }
  });
  document.addEventListener('keydown',e=>{
    if(modal.open||$('comparar').open||e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.key==='Escape'){menu(false);if(!consulta.hidden)voltar();else expandir(false);return}
    if(e.target.closest('input,select,button,textarea,summary'))return;
    if(e.key===' '){e.preventDefault();$('play').click()}
    if(e.key==='/'){e.preventDefault();pesquisar()}
    if(e.key==='ArrowLeft')avancar(-1);
    if(e.key==='ArrowRight')avancar(1);
  });
  const posicao=ler('posicao').split(',');
  const [n,j,t]=posicao.slice(0,3).map(Number);
  if(caps[n]?.trechos[j]&&Number.isFinite(t)){
    const id=caps[n].trechos[j].id;
    const de=posicao[3];
    selecionar(n,j,false,t>=marcas(de,id).at(-1)-.1?0:converterTempo(id,t,de,narrador));
  }else selecionar(0,0);
})();
