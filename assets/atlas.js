// Painel de demonstração. Uma única cena ativa acompanha o trecho selecionado.
(() => {
  const G=window.GUIA,$=id=>document.getElementById(id);
  const paths={
    menu:'M3 6h18M3 12h18M3 18h18',busca:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',
    livro:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    nota:'M19 14v6H4V5h9M10 15l1-4L19 3l3 3-8 8z',x:'M5 5l14 14M19 5 5 19',
    ampliar:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',reduzir:'M9 4v5H4m11-5v5h5M4 15h5v5m6 0v-5h5',
    antes:'M6 5v14m12-14L8 12l10 7z',depois:'M18 5v14M6 5l10 7-10 7z',
    play:'M7 4v16l13-8z',pause:'M7 5h3v14H7zM14 5h3v14h-3z',voltar:'M20 12H4m7-7-7 7 7 7',
    seta:'M4 12h16m-7-7 7 7-7 7',girar:'M4 9a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 15a8 8 0 0 1-14 3l-2-3m0 6v-6h6',
    som:'M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4',check:'M4 12l5 5L20 6'
  };
  const icon=G.icon=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="'+(['play','pause','antes','depois'].includes(k)?'currentColor':'none')+'"><path d="'+paths[k]+'"/></svg>';
  document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
  document.querySelector('.ondas').innerHTML=icon('som');
  const figura=$('figura'),ensaio=$('ensaio'),parar=$('parar'),cores=G.cores();
  let animado,frame,pausa,ultimo;
  function rotulo(){
    parar.innerHTML=icon(pausa?'play':'pause');
    parar.title=pausa?'Animar figura':'Pausar figura';
    parar.setAttribute('aria-label',parar.title);
    figura.classList.toggle('parada',pausa);
  }
  parar.onclick=()=>{pausa=!pausa;rotulo();if(!pausa&&frame){ultimo=performance.now();frame(ultimo)}};
  function globo(inicial){
    let seed=671;
    const rng=()=>(seed=seed*16807%2147483647)/2147483647;
    const estrelas=Array.from({length:390},()=>'<circle cx="'+(rng()*1000-500)+'" cy="'+(rng()*650-325)+'" r="'+(rng()*1.5+.25)+'" opacity="'+rng()*.75+'"/>').join('');
    // Campo dipolar idealizado. r = L sen² θ. Fora da Terra, em polaridade
    // normal, a linha emerge ao sul e entra ao norte. As setas indicam sentido.
    let linhas='';
    for(const lado of [-1,1])for(let j=0;j<26;j++){
      const L=173+7*j+.41*j*j,a=Math.asin(Math.sqrt(155/L)),pts=[];
      for(let k=0;k<=90;k++){
        const t=a+(Math.PI-2*a)*k/90,r=L*Math.sin(t)**2;
        pts.push([lado*r*Math.sin(t),-r*Math.cos(t)].map(n=>n.toFixed(1)).join(' '));
      }
      const d='M'+pts.join('L'),c=j%4===1?'#f9cd85':'#7bdef5';
      linhas+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(j%4===1?1.85:1)+'" opacity="'+((j%4===1?.94:.55)*Math.min(1,(26-j)/5))+'"/>';
      if(j%4===1)linhas+='<path class="pulso" fill="none" d="'+d+'" pathLength="1000" stroke="#fff4c9" stroke-width="4" style="animation-delay:-'+rng()*6+'s"/><g transform="translate('+lado*L+' 0)"><path class="seta" d="M0 -12L-8 7L0 4L8 7Z" fill="#ffda89"/></g>';
    }
    figura.innerHTML='<div class="universo"><svg viewBox="-500 -325 1000 650" role="img" aria-label="Terra e linhas do campo dipolar, com norte e sul geográficos"><g fill="white">'+estrelas+'</g><g transform="rotate(-12)">'+linhas+'</g><image href="assets/terra.webp" x="-158" y="-158" width="316" height="316"/><circle r="157" fill="none" stroke="#adf2ff" stroke-width="2" opacity=".65"/><path d="M0 -253V-162M0 162V253" stroke="#fff" stroke-dasharray="5 6" opacity=".8" stroke-width="2"/><g fill="white" font-family="Georgia" text-anchor="middle" font-size="30"><text y="-265">N</text><text y="292">S</text></g></svg><span id="polaridade"></span><button id="inverter">'+icon('girar')+'Inverter campo</button></div>';
    function polaridade(reversa){
      figura.firstChild.classList.toggle('reversa',reversa);
      $('inverter').setAttribute('aria-pressed',!!reversa);
      $('polaridade').textContent=reversa?'Reversa':'Normal';
      $('legenda').textContent=reversa?'Na polaridade reversa, as linhas externas saem perto do norte e entram perto do sul.':'Na polaridade normal, as linhas externas saem perto do sul e entram perto do norte. As setas indicam o sentido do campo.';
    }
    polaridade(inicial);$('inverter').onclick=()=>polaridade(!figura.firstChild.classList.contains('reversa'));
  }
  const parametros={
    pocos:{sigma:.42,titulo:'A posição e os dois vales',semCV:true,semHist:true,janela:700},
    aditivo:{modo:'aditiva',A:.3,T:200,sigma:.35,titulo:'A inclinação alterna a cada meio ciclo',meioPeriodo:true,hmax:500,janela:1400},
    histo:{dists:['exp','gama','mistura']},janelas:{w:20},kramers:{sigmas:[.5,.35,.28]}
  };
  const nomes={barras:'Cronologia de polaridade na GTS2020',pocos:'Movimento em um potencial biestável',aditivo:'Poço duplo sob força aditiva',paisagens:'As quatro paisagens da IC',riscos:'Eventos em uma linha do tempo',histo:'Distribuição de tempos de espera',janelas:'Janelas sobre uma série sintética',kramers:'Barreira e tempo de escape',passeio:'Caminhos aleatórios',euler:'Deriva e flutuação',densidade:'Evolução de uma população de partículas',histerese:'Cruzamentos de zero e eventos confirmados',envelope:'Distribuição dos valores de CV por família',calor:'CV na grade aditiva',ondas:'Decomposição de uma onda',fasor:'Fase de uma oscilação',projecao:'Projeção em seno e cosseno',welch:'Segmentos sobrepostos',relogio:'Fase das inversões',cilindro:'Posição e fase',ressonancia:'Hipótese de resposta máxima a ruído intermediário','passos-dt':'Malhas sobre o mesmo caminho',levy:'Trajetória contínua e trajetória com saltos'};
  function desenho(tipo,passo){
    const fabrica=G.visuais[tipo==='aditivo'?'pocos':tipo],draw=fabrica(parametros[tipo]||{},G.util);
    figura.innerHTML='<canvas role="img" aria-label="'+nomes[tipo]+'" width="1600" height="960"></canvas>';
    const ctx=figura.firstChild.getContext('2d'),g=G.ferramentas(ctx,cores);
    g.passo=passo;ctx.scale(1.6,1.6);
    function pintar(dt){
      g.dt=dt;g.t+=dt;g.tp=g.t;g.tocando=!$('voz').paused;
      ctx.save();ctx.fillStyle=cores.painel;ctx.fillRect(0,0,1000,600);draw(g);ctx.restore();
    }
    if(pausa)for(let i=0;i<68;i++)pintar(.05);
    ultimo=performance.now();
    frame=t=>{
      const delta=(t-ultimo)/1000;
      if(delta>=.03&&figura.offsetWidth){ultimo=t;pintar(Math.min(.05,delta))}
      if(!pausa)animado=requestAnimationFrame(frame);
    };
    pintar(.016);frame(ultimo);
  }
  const piloto='figuras/';
  const graficos={
    fasepiloto:[piloto+'phase_folded_response.png','Resposta média do piloto em função da fase'],
    espectros:[piloto+'spectra_comparison.png','Espectros de potência do piloto de agosto'],
    robusto:['figuras/estimator_robustness_panel.png','Nove variantes do estimador na mesma semente'],
    exp0_panel:'Controle estático e distribuição das residências',exp2_parameter_sweep_heatmap:'Varredura simétrica do exp2',
    exp4_additive_sweep_heatmap:'Varredura aditiva do exp4',gts2020_reconstructed_series:'Cronologia reconstruída para o artigo',
    chronology_sensitivity_comparison:'Comparação entre as três cronologias',envelope_cv_ranges:'Faixas de CV na grade e nas observações',
    cv_janelas_tamanho_registro:'CV em blocos do tamanho do registro (resultado preliminar de 18/12)',h1_estatisticas_vs_amplitude:'Estatísticas do CV de H1 contra a força relativa ao limiar (18/12)',rota_b:'Linha espectral no bloco M e poder do teste (resultado preliminar de 18/12)',
    r08_curvas_sigma:'Resposta à força em função do ruído, quatro condições (18/12, em revisão)',r08_mapa_A_sigma:'Mapa força × ruído da resposta coerente (18/12, em revisão)',a1_cv_mapa_G1:'Grade sem dimensão: CV de H1 (18/12, em revisão)',a1_cobre4_G1:'Grade sem dimensão: onde H1 cobre o bloco M (18/12, em revisão)',a1_cv_mapa_G2:'Grade sem dimensão: CV de H0 simétrica (18/12, em revisão)'
  };
  G.mostrar=({tipo,passo})=>{
    cancelAnimationFrame(animado);frame=null;parar.hidden=true;
    pausa=matchMedia('(prefers-reduced-motion: reduce)').matches;rotulo();
    figura.innerHTML='';ensaio.innerHTML='';ensaio.hidden=true;figura.hidden=false;
    const categoria=$('tipo'),legenda=$('legenda');
    legenda.textContent='';
    if(tipo.startsWith('lab')){
      categoria.textContent=tipo==='lab4'?'Exemplo interativo':'Dados interativos';
      figura.hidden=true;ensaio.hidden=false;G.laboratorio(+tipo[3],passo);
    }else if(tipo.startsWith('pagina-')||tipo.startsWith('registro-')){
      const k=tipo.split('-')[1], f=G.fontes[k];
      categoria.textContent=f.pages?'Página da referência':'Registro da IC';
      if(f.pages)figura.innerHTML=G.paginas(k,passo);
      else figura.innerHTML=G.excertos(k);
      legenda.textContent=f.note;
    }else if(tipo.startsWith('fig-')||graficos[tipo]){
      const k=tipo.slice(4),[src,nome]=graficos[tipo]||['figuras/'+k+'.png',graficos[k]];
      categoria.textContent='Figura da IC';
      figura.innerHTML='<img class="foto" alt="'+nome+'" src="'+src+'">';
      legenda.textContent=nome+' · Clique na imagem para ampliar.';
    }else{
      const dados=['barras','envelope','calor'].includes(tipo);
      categoria.textContent=dados?'Dados da IC':tipo==='terra'?'Campo magnético terrestre':'Demonstração';
      parar.hidden=false;
      if(tipo==='terra')globo(passo);
      else{
        legenda.textContent=nomes[tipo]+(dados?' · Valores preservados no projeto.':' · Ilustração didática, sem valor de evidência.');
        desenho(tipo,passo);
      }
    }
    G.categoria=categoria.textContent;
  };
})();
