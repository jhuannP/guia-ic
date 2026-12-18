// A comparação é independente da posição e da reprodução do guia.
(() => {
  'use strict';
  const $=id=>document.getElementById(id), {caps,icon}=window.GUIA, casos=window.cenarios;
  const modelos=[
    ['pf_dora','Dora','Kokoro 1.0'],
    ['lua','Lua Nova','Lua Nova V1 · F1'],
    ['pm_alex','Alex','Kokoro 1.0 · amostra'],
    ['faber','Faber','Piper · medium'],
    ['luciana','Luciana','macOS · amostra']
  ];
  const janela=$('comparar'), som=$('amostra'), cena=$('cenario'), cego=$('cego');
  const chave='guia:preferencias-voz';
  const trilhas={lua:'lua',pf_dora:'dora',faber:'faber'};
  const escolhida=()=>Object.keys(trilhas).find(k=>trilhas[k]===$('narrador').value);
  let votos={}, voz=escolhida(), ordem=modelos.slice(), restantes=0;
  try{votos=JSON.parse(localStorage.getItem(chave))||{}}catch{}
  const trecho=()=>casos[cena.selectedIndex];
  const nome=k=>cego.checked?'Voz '+String.fromCharCode(65+ordem.findIndex(m=>m[0]===k)):modelos.find(m=>m[0]===k)[1];
  const estrela='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M12 2 15 9 22 9.7 16.8 14.5 18.2 22 12 18 5.8 22 7.2 14.5 2 9.7 9 9Z"/></svg>';
  const ordenar=()=>{
    ordem=modelos.slice();
    if(cego.checked)for(let n=ordem.length-1;n>0;n--){
      const j=Math.floor(Math.random()*(n+1));
      [ordem[n],ordem[j]]=[ordem[j],ordem[n]];
    }
  };
  function atualizar(){
    const eleito=votos[trecho()[0]];
    for(const b of $('listaVoz').querySelectorAll('[data-nome]')){
      const k=b.dataset.nome, ativo=k===voz, tocando=ativo&&!som.paused;
      b.classList.toggle('selecionada',ativo);
      const botao=b.querySelector('.ouvirVoz'),favorita=b.querySelector('.favorita');
      botao.firstElementChild.innerHTML=icon(tocando?'pause':'play');
      botao.setAttribute('aria-label',(tocando?'Pausar ':'Ouvir ')+nome(k));
      favorita.setAttribute('aria-label','Preferir '+nome(k)+' neste trecho');
      favorita.setAttribute('aria-pressed',eleito===k);
    }
    $('nomeVoz').textContent=nome(voz);
    const botao=$('usarVoz');
    botao.hidden=cego.checked||!trilhas[voz];
    botao.disabled=escolhida()===voz;
    botao.textContent=botao.disabled?nome(voz)+' já é a voz do guia':'Usar '+nome(voz)+' em todos os capítulos';
    const escolhas=casos.map(([id])=>votos[id]).filter(Boolean);
    $('totalEscolhas').textContent='Minhas escolhas · '+escolhas.length+' de '+casos.length;
    $('contagens').innerHTML=ordem.map(([k])=>[nome(k),escolhas.filter(x=>x===k).length])
      .sort((a,b)=>b[1]-a[1]).map(([n,v])=>'<div><span>'+n+'</span><b>'+v+'</b></div>').join('');
  }
  function carregar(k,ouvir,emFila=false){
    if(!emFila)restantes=0;
    som.pause();voz=k;
    som.src='assets/amostras/'+k+'-'+trecho()[0]+'.m4a';
    som.playbackRate=+$('ritmo').value;
    atualizar();
    if(ouvir)reproduzir();
  }
  function reproduzir(){
    som.playbackRate=+$('ritmo').value;
    som.play().catch(e=>{if(e.name!=='AbortError')$('nomeVoz').textContent='Toque para tentar de novo.'});
  }
  function desenharVozes(){
    $('listaVoz').innerHTML=ordem.map(([k,_,modelo])=>'<div data-nome="'+k+'"><button class="ouvirVoz"><span></span><span>'+nome(k)+
      (cego.checked?'':'<small>'+modelo+'</small>')+'</span></button><button class="favorita">'+estrela+'</button></div>').join('');
  }
  function mudar(n){
    cena.selectedIndex=n;
    const [id,_,titulo,dica]=trecho(), [c,i]=id.split('-').map(Number);
    const {texto,formula}=caps[c-1].trechos[i-1];
    $('metaVoz').textContent='Capítulo '+c+' · Trecho '+i;
    $('questaoVoz').textContent=titulo;$('trechoVoz').textContent=texto;
    $('formulaVoz').hidden=!formula;$('formulaVoz').textContent=formula;
    $('dicaVoz').textContent=dica;
    $('cenarioAntes').disabled=n===0;$('cenarioDepois').disabled=n===casos.length-1;
    carregar(voz,false);
    janela.querySelector('.conteudoVoz').scrollTop=0;
  }
  function abrir(){
    if(janela.open)return;
    $('voz').pause();
    $('modal').open&&$('modal').close();
    if(!cego.checked)voz=escolhida();
    janela.showModal();
    desenharVozes();mudar(cena.selectedIndex);
  }
  cena.innerHTML=casos.map(([,nome],j)=>'<option>'+String(j+1).padStart(2,'0')+' / '+casos.length+' · '+nome+'</option>').join('');
  cena.onchange=()=>mudar(cena.selectedIndex);
  $('cenarioAntes').onclick=()=>mudar(cena.selectedIndex-1);
  $('cenarioDepois').onclick=()=>mudar(cena.selectedIndex+1);
  $('ritmo').onchange=()=>som.playbackRate=+$('ritmo').value;
  $('listaVoz').onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const k=b.parentElement.dataset.nome;
    if(b.matches('.favorita')){
      const id=trecho()[0];
      if(votos[id]===k)delete votos[id];else votos[id]=k;
      try{localStorage.setItem(chave,JSON.stringify(votos))}catch{$('salvarVoz').textContent='Preferências temporárias, válidas enquanto o guia estiver aberto.'}
      atualizar();
    }else if(k!==voz)carregar(k,true);
    else if(som.paused)reproduzir();
    else som.pause();
  };
  cego.onchange=()=>{
    if(cego.checked){
      ordenar();desenharVozes();carregar(ordem[0][0],false);
    }else{
      // Ao revelar, mantém a ordem das letras e o áudio que está tocando.
      desenharVozes();atualizar();
    }
    $('placar').open=false;
  };
  som.onplaying=()=>{
    if(!janela.open){som.pause();return}
    if($('fila').checked&&!restantes)restantes=ordem.length;
    atualizar();
  };
  $('fila').onchange=()=>{restantes=$('fila').checked?ordem.length:0};
  som.onpause=atualizar;
  som.onerror=()=>{$('nomeVoz').textContent='Amostra indisponível'};
  som.onended=()=>{
    const j=ordem.findIndex(m=>m[0]===voz);
    if(janela.open&&$('fila').checked&&--restantes>0)carregar(ordem[(j+1)%ordem.length][0],true,true);
    else atualizar();
  };
  $('vozes').onclick=abrir;
  function fechar(){
    som.pause();janela.close();
  }
  $('usarVoz').onclick=()=>{
    if(!trilhas[voz]||cego.checked)return;
    fechar();
    $('narrador').value=trilhas[voz];
    $('narrador').dispatchEvent(new Event('change'));
  };
  $('sairVoz').onclick=fechar;
  janela.oncancel=()=>som.pause();
  janela.onclick=e=>{if(e.target===janela)fechar()};
  janela.onclose=()=>{
    som.pause();
    if(location.hash==='#vozes')location.hash='';
  };
  window.addEventListener('hashchange',()=>{if(location.hash==='#vozes')abrir()});
  if(location.hash==='#vozes')abrir();
})();
