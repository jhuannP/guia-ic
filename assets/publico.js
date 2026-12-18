/* Versão pública do guia: sem páginas de livros e artigos (direitos autorais)
   e sem links para arquivos do repositório interno. */
(function(){
  const G=window.GUIA, esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const proprias=new Set(['origem2']);
  const original=G.paginas;
  G.paginas=(k,j=0,modo)=>{
    const f=G.fontes[k], par=f&&f.pages&&f.pages[j];
    const id=par?par[1].split('/').pop().split('.')[0]:'';
    if(proprias.has(id))return original(k,j,'original');
    const nums=(f&&f.pages||[]).map(p=>p[0]).join(', ');
    return '<div class="aviso-publico"><b>'+esc(f?f.title:k)+'</b><br>'+esc(f?f.label:'')+
      (nums?' · página(s) do PDF: '+esc(nums):'')+(f&&f.doi?'<br>DOI: '+esc(f.doi):'')+
      '<p>A imagem da página não está nesta versão pública, por direitos autorais. A referência completa está acima.</p></div>';
  };
  function limpar(raiz){
    raiz.querySelectorAll('a[href^="../"],a[href^="references/"],a[href^="docs/"]').forEach(a=>{
      a.removeAttribute('href');a.classList.add('link-interno');
      a.title='Arquivo do repositório interno; não incluído na versão pública';
    });
  }
  new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(n=>n.querySelectorAll&&limpar(n)))).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',()=>limpar(document));
  const css=document.createElement('style');
  css.textContent='.aviso-publico{padding:1.2rem 1.4rem;border:1px dashed #8a9a95;border-radius:10px;line-height:1.5;font-size:.95rem}.aviso-publico p{margin:.6rem 0 0;color:#5b6b66}a.link-interno{color:inherit;text-decoration:underline dotted;cursor:help}';
  document.head.appendChild(css);
})();
/* Cena "pauta": as seis decisões para a orientação, com a atual destacada. */
(function(){
  const G=window.GUIA,$=id=>document.getElementById(id);
  const itens=[
    ['O que mudou desde junho','CV medido do mesmo jeito no registro e na simulação; teste da linha espectral no bloco M; fragilidades da grade revistas. Resultados de 18/12, ainda em revisão.'],
    ['A pergunta do segundo ano','Quanto da organização de H1 vem de ressonância estocástica e quanto vem só da força? O teste: potência na frequência da força com o ruído variando e a força abaixo do limiar. É a pergunta certa? O teste a responde? Primeira rodada em 18/12: máximo interior em σ com força moderada (≈ 0,29 A_c), confirmado com sementes novas; força forte sem máximo na grade (cap. 12).'],
    ['O argumento de Lorito (2005)','A linha que H1 moderado prevê não aparece no bloco M (p = 0,755; poder 1,00 com idades exatas). Como ler isso? Qual a incerteza das idades relativas na sequência M? Incluir força multiplicativa ou de fase variável?'],
    ['O critério de comparação','Mínimo, máximo, média e mediana do CV em blocos de 234 intervalos. O alvo é o bloco M (121–170 Ma), o registro completo ou o registro sem o supercron?'],
    ['Parâmetros e incerteza','Origem de a = b = 1, σ = 0,35 e limiar 0,3. A grade sem dimensão, com várias sementes e mínimo de inversões, está adequada? Quantas sementes bastam? A grade rodou em 18/12 (cap. 8): em H1, cobertura do bloco M numa faixa diagonal; o resultado sobre H0 espera a leitura de Jhuann.'],
    ['O relatório final','Estrutura que segue junho, com o método detalhado e fim na pergunta de Fourier. Errata do relatório entregue (sinal de U′, mínimo de H0 de 0,905 com 4 inversões). Prazo e período da bolsa.'],
    ['O escopo até o fim da bolsa','Ruído de Lévy continua como perspectiva ou fica fora até o relatório final? As respostas são registradas antes de qualquer corrida nova.']
  ];
  const orig=G.mostrar;
  G.mostrar=(cena)=>{
    if(!cena||cena.tipo!=='pauta')return orig(cena);
    orig({...cena,tipo:'fig-envelope_cv_ranges'});
    const n=cena.passo||0;
    $('tipo').textContent='Pauta para a orientação';
    $('figura').innerHTML='<ol class="pauta">'+itens.map(([t,d],j)=>'<li class="'+(j===n?'atual':'')+'"><b>'+(j?j+'. ':'')+t+'</b><span>'+d+'</span></li>').join('')+'</ol>';
    $('legenda').textContent='Resultados de 18/12 ainda não revisados por Jhuann. Fronteira: H0 fechado na grade testada; H1 numericamente forte; apoio observacional parcial; 160 Ma em aberto.';
  };
  const css=document.createElement('style');
  css.textContent='.pauta{list-style:none;margin:0;padding:0;display:grid;gap:.5rem}.pauta li{padding:.6rem .8rem;border-radius:8px;border:1px solid #d5dfdb;opacity:.55;line-height:1.4;font-size:.9rem}.pauta li b{display:block;margin-bottom:.15rem}.pauta li.atual{opacity:1;border-color:#1f6f5c;background:#e7f3ee}';
  document.head.appendChild(css);
})();
