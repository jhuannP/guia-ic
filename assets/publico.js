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
