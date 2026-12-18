// Exploração de saídas preservadas. Não integra trajetórias nem estima novos CVs.
(() => {
  'use strict';
  const G=window.GUIA, $=id=>document.getElementById(id), D=G.dados, base=$('ensaio');
  const fmt=(v,n=2)=>v.toFixed(n).replace('.',',');
  const azul='#176986', verde='#087562', cobre='#b85523', noite='#123448';
  let pintar=()=>{}, quadro;
  function eixos(x1,x2,y1,y2,xlabel,ylabel){
    const tela=$('grafico'),w=tela.clientWidth,h=tela.clientHeight;
    const ratio=Math.min(3,devicePixelRatio||1);
    tela.width=Math.round(w*ratio);tela.height=Math.round(h*ratio);
    const ctx=tela.getContext('2d');
    ctx.scale(ratio,ratio);
    const X=x=>46+(x-x1)/(x2-x1)*(w-72), Y=y=>h-55-(y-y1)/(y2-y1)*(h-90);
    const linha=(pontos,cor,esp=1)=>{
      ctx.strokeStyle=cor;ctx.lineWidth=esp;ctx.beginPath();
      for(const [x,y] of pontos)ctx.lineTo(X(x),Y(y));
      ctx.stroke();
    };
    const ponto=(x,y,cor,r=3)=>{
      ctx.beginPath();ctx.arc(X(x),Y(y),r,0,2*Math.PI);ctx.fillStyle=cor;ctx.fill();
    };
    ctx.font='12px system-ui';ctx.fillStyle=noite;ctx.fillText(ylabel,12,17);
    for(let j=0;j<=4;j++){
      const x=x1+(x2-x1)*j/4,y=y1+(y2-y1)*j/4;
      linha([[x1,y],[x2,y]],'#dce4e4');
      ctx.textAlign='right';ctx.fillText(fmt(y,Number.isInteger(y)?0:2),39,Y(y)+4);
      ctx.textAlign='center';ctx.fillText(fmt(x,Number.isInteger(x)?0:1),X(x),h-34);
    }
    ctx.fillText(xlabel,w/2,h-7);
    return {linha,ponto,X,Y,ctx};
  }
  function inicio(titulo,campos,legenda){
    cancelAnimationFrame(quadro);
    base.innerHTML='<div class="grafico"><canvas id="grafico" role="img" aria-label="'+titulo+'"></canvas></div><output id="leitura"></output><div class="campos">'+campos+'</div>';
    $('legenda').textContent=legenda;
  }
  const controle=(titulo,opcoes)=>'<label>'+titulo+' <select id="variavel">'+opcoes.map(v=>'<option>'+v+'</option>').join('')+'</select></label>';
  const faixa=texto=>'<label>'+texto+'<input id="faixaLab" type="range" min="0" step="1" value="0"></label>';
  function cronologia(){
    inicio('Qual janela representa 160 Ma?',
      controle('Intervalos',[20,30,40])+faixa('Posição na sequência')+
      '<button class="textoBotao" id="perto">Perto de 160 Ma</button><button class="textoBotao" id="minimo">Mínimo na faixa</button>',
      'CV por janela da GTS2020. O ponto laranja marca a seleção. O sombreado indica a faixa de 155 a 165 Ma. Cada deslocamento troca um único intervalo.');
    const f=$('faixaLab'),v=$('variavel');
    let serie;
    function alvo(k){
      const w=Number(v.value);
      serie=D.janelas.filter(r=>r[0]===w);
      f.max=serie.length-1;
      const [, ,t]=D.alvos.filter(r=>r[0]===w)[k];
      f.value=serie.findIndex(r=>Math.abs(r[2]-t)<.005);
      pintar();
    }
    pintar=()=>{
      const [w,i,t,cv]=serie[+f.value],j=i+w-1;
      $('leitura').textContent=fmt(t,3)+' Ma · CV '+fmt(cv,4)+' · '+D.crons[i-1]+' a '+D.crons[j-1];
      const max=Math.ceil(Math.max(...serie.map(r=>r[3])));
      const {linha,ponto,ctx,X,Y}=eixos(0,170,0,max,'Idade central (Ma)','CV');
      ctx.fillStyle='#f3dfbd99';ctx.fillRect(X(155),Y(max),X(165)-X(155),Y(0)-Y(max));
      linha(serie.map(r=>[r[2],r[3]]),azul,1.8);linha([[t,0],[t,max]],cobre);
      ponto(t,cv,cobre,5);
    };
    v.onchange=$('perto').onclick=()=>alvo(0);$('minimo').onclick=()=>alvo(1);f.oninput=pintar;alvo(0);
  }
  function grade(){
    inicio('Quais parâmetros produziram cada ponto?',
      controle('Família',['H0 · clássica','H1 · aditiva'])+faixa('Configuração')+'<button class="textoBotao" id="menor">Ver menor CV da família</button>',
      'Cada ponto é uma configuração, na ordem do CSV. Azul indica H0 e verde indica H1. A linha horizontal marca CV = 0,70. O eixo horizontal identifica a linha de dados e não representa tempo.');
    const f=$('faixaLab'),v=$('variavel');
    const modelos={static:'Estático',linear:'Barreira linear',symmetric_periodic:'Modulação simétrica',additive_periodic:'Força aditiva'};
    pintar=()=>{
      const j=Number(f.value),[h,m,cv,n,A,T,s]=D.envelope[j],[a,b,alpha,seed]=D.parametros[j];
      const termo=A!==null?' · A = '+fmt(A)+' · T = '+T:alpha!=='NaN'?' · α = '+alpha:'';
      $('leitura').innerHTML='Ponto '+(j+1)+' · CV '+fmt(cv,4)+'<br><span class="legenda">'+modelos[m]+' · a = '+fmt(a,1)+' · b₀ = '+fmt(b,1)+' · σ = '+fmt(s)+termo+' · semente '+seed+' · '+n+' residências</span>';
      const {linha,ponto}=eixos(0,412,0,2.5,'Ponto na grade','CV');
      linha([[0,.7],[412,.7]],cobre);
      D.envelope.forEach(([fam,_,y],i)=>ponto(i+1,y,(fam?verde:azul)+(fam===h?'ba':'42'),2.8));
      ponto(j+1,cv,noite,7);ponto(j+1,cv,'white',5);ponto(j+1,cv,cobre,4);
    };
    $('menor').onclick=()=>{
      const pontos=D.envelope.filter(r=>r[0]===v.selectedIndex);
      f.value=D.envelope.indexOf(pontos.reduce((p,q)=>p[2]<q[2]?p:q));pintar();
    };
    v.onchange=()=>{f.min=v.selectedIndex?152:0;f.max=v.selectedIndex?411:151;$('menor').click()};
    f.oninput=pintar;v.onchange();
  }
  function comparar(){
    inicio('Por que buscar um regime menos regular?',
      controle('Caso',['exp6','exp6-GTS2020','exp6-modern-common']),
      'Pontos verdes representam o CV global do caso escolhido. Em laranja estão os valores observados perto de 160 Ma e em azul os mínimos de 155 a 165 Ma, por tamanho de janela.');
    pintar=()=>{
      const [A,T,cv,ks,media]=[[.45,275,.2836,.4509,.2578],[.18,295,.5833,.2276,.6060],[.16,289,.6825,.1872,.6701]][$('variavel').selectedIndex];
      $('leitura').innerHTML='A = '+fmt(A)+' · T = '+T+' · CV '+fmt(cv,4)+'<br><span class="legenda">Distância KS à exponencial = '+fmt(ks,4)+' · CV médio entre simulações = '+fmt(media,4)+'</span>';
      const {linha,ponto}=eixos(10,50,0,1,'Intervalos por janela','CV');
      linha([[15,cv],[45,cv]],verde,2);
      D.alvos.forEach(([w,t,_,y])=>{ponto(w,cv,verde,4);ponto(w,y,t==='nearest_160'?cobre:azul,5)});
    };
    $('variavel').onchange=pintar;pintar();
  }
  function trajetoria(){
    inicio('Como o sinal responde ao empurrão?',
      controle('Condição',['Sem força','A = 0,16 · T = 289','A = 0,45 · T = 275'])+faixa('Tempo local')+'<button id="rodar" class="textoBotao">Reproduzir trecho</button>',
      'Trecho do piloto em unidades do modelo. O tempo local começa após o descarte. A linha vertical marca a amostra exibida. O gráfico mostra valores de uma trajetória, sem estimar o espectro novamente.');
    const f=$('faixaLab'),v=$('variavel'),botao=$('rodar');
    let serie,rodando=false,ultimo=0;
    function pausa(){rodando=false;cancelAnimationFrame(quadro);botao.textContent='Reproduzir trecho'}
    pintar=()=>{
      const [t,x,a]=serie[+f.value];
      $('leitura').textContent='t = '+fmt(t,1)+' · X = '+fmt(x,3)+' · força = '+fmt(a,3);
      const {linha,ponto}=eixos(0,1500,-1.6,1.6,'Tempo local do modelo','X e força');
      linha(serie.map(([tempo,y])=>[tempo,y]),azul,1);
      linha(serie.map(([tempo,_,forca])=>[tempo,forca]),cobre,2);
      linha([[t,-1.6],[t,1.6]],noite);ponto(t,x,noite,4);
    };
    function animar(t){
      if(!rodando||!$('rodar')||!base.offsetWidth||document.hidden)return pausa();
      if(t-ultimo>=50){
        f.value=Math.min(+f.max,+f.value+Math.round((t-ultimo)*.33));ultimo=t;pintar();
        if(f.value===f.max)return pausa();
      }
      quadro=requestAnimationFrame(animar);
    }
    botao.onclick=()=>{
      if(rodando)return pausa();
      if(f.value===f.max)f.value=0;
      rodando=true;ultimo=performance.now();botao.textContent='Pausar trecho';quadro=requestAnimationFrame(animar);
    };
    f.oninput=()=>{pausa();pintar()};
    v.onchange=()=>{pausa();serie=D.trajetorias[['null','modern','strong'][v.selectedIndex]];f.max=serie.length-1;f.value=0;pintar()};
    v.selectedIndex=1;v.onchange();
  }
  function passo(){
    inicio('De onde vem o próximo valor de X?',
      controle('Força',['H0 · estática','H1 · A = 0,16 em t = 0'])+
      '<label>Passo h <select id="passo"><option value="0.05">0,05</option><option value="0.0125">0,0125</option></select></label>'+
      '<label>Valor de Z <input type="range" id="z" min="-3" max="3" value="-1" step=".1"></label>',
      'A curva mostra o potencial instantâneo U(x) = x⁴ − x² − Ax. O ponto azul marca a posição inicial e o laranja, a posição após um passo. Escolher valores de Z ilustra a conta e não produz uma trajetória científica.');
    pintar=()=>{
      const a=$('variavel').selectedIndex*.16,z=Number($('z').value),h=Number($('passo').value);
      const drift=(.5+a)*h,ruido=.35*Math.sqrt(h)*z,x=.5+drift+ruido;
      const u=p=>p**4-p*p-a*p;
      $('leitura').innerHTML='Z = '+fmt(z,1)+' · X seguinte = '+fmt(x,5)+'<br><span class="legenda">Força × h = '+fmt(drift,5)+' · Ruído = '+fmt(ruido,5)+'</span>';
      const {linha,ponto}=eixos(-1.2,1.2,-.5,1,'Posição X','Potencial U');
      linha(Array.from({length:241},(_,i)=>{const t=(i-120)/100;return [t,u(t)]}),noite,2);
      ponto(.5,u(.5),azul,7);ponto(x,u(x),cobre,5);
    };
    $('variavel').onchange=$('passo').onchange=$('z').oninput=pintar;pintar();
  }
  const exercicios=[cronologia,grade,comparar,trajetoria,passo];
  G.laboratorio=(i,k)=>{
    exercicios[i]();
    if(i===0&&k)$('minimo').click();
    if(i===2){$('variavel').selectedIndex=k;pintar()}
  };
  new ResizeObserver(()=>{if(base.offsetWidth)pintar()}).observe(base);
})();
