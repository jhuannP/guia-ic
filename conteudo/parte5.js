/* A mesma ficha fornece o original, a legenda da biblioteca e o roteiro de leitura.
   Na versão falada, o texto curto guia o olhar e evita a leitura literal de fórmulas. */
(() => {
  const G=window.GUIA;
  const roteiro = {
    origem: ['A proposta começava com um problema comum a duas áreas. Olhe o primeiro parágrafo.','Tanto uma reversão magnética como uma transição glacial pode ser pensada como a saída de um estado persistente. O tempo nessa condição virou a grandeza a comparar.'],
    gts: ['Começo pela ordem dos crons na sequência C. Para conferir as duas primeiras idades usadas pelo código, consulto também as páginas dez e onze do arquivo.','O primeiro limite está a setecentos e setenta e três mil anos do presente. Subtraindo essa idade da seguinte, obtenho duzentos e dezessete mil anos para o segundo intervalo.'],
    jurassico: ['Agora volto à tabela que entra na parte mais antiga da reconstrução.','Um dos limites está a cento e sessenta milhões e vinte e seis mil anos do presente. Uma janela que contém esse limite pode ter seu centro em outra idade.'],
    regularidade: ['A revisão de novembro encontrou um cuidado de leitura na figura dois.','A escala à esquerda indica o logaritmo do coeficiente. Sem confirmar a transformação e a janela, não posso ler o fundo da curva como um coeficiente de variação de zero vírgula dois.'],
    vales: ['Na figura do livro de Pavliotis, sigo as curvas perto do fundo e do topo.','A aproximação por parábolas ajuda a estimar o tempo de escape quando a barreira é alta. Para comparar com a simulação, preciso decidir onde termina a saída.'],
    euler: ['Nestas duas equações, a mudança decisiva é a escala do sorteio.','O incremento browniano tem variância igual ao passo. Por isso multiplico uma normal padrão pela raiz quadrada do passo. É essa operação que aparece no integrador em Julia.'],
    ou: ['Aqui há um caso em que posso comparar a simulação com uma solução conhecida.','A auditoria de novembro separou duas perguntas. A média amostral está perto da média da recorrência discreta? E quanto essa recorrência se afasta do processo contínuo?'],
    passo: ['No exemplo de Higham, procuro a soma dos incrementos no laço interno.','Para comparar duas malhas, uso a mesma realização do ruído. Assim a diferença das trajetórias informa sobre o erro do método. A ordem do exemplo depende do tipo de ruído.'],
    fourier: ['Quando vejo a série de Fourier, começo pensando em uma única frequência.','Projetar o sinal procura uma componente com amplitude e fase. Medir a potência de uma banda, como fazemos com Welch, responde a outra pergunta.'],
    fase: ['Agora o potencial muda periodicamente. O instante de partida importa.','Se eu estiver no mesmo vale meio período depois, o empurrão pode apontar para o outro lado. Por isso o relógio entra na descrição do estado.'],
    ressonancia: ['Consolini e De Michelis estudaram durações entre reversões.','A distribuição de durações do artigo, o coeficiente de variação numa janela geológica e o espectro da trajetória simulada são três objetos diferentes. Para defender ressonância, ainda preciso estudar o papel da intensidade do ruído.']
  };
  const focos = {
    origem:[.10,.09,.80,.24],gts:[.10,.32,.78,.30],jurassico:[.15,.775,.60,.105],
    regularidade:[.52,.075,.365,.168],vales:[.07,.045,.84,.29],euler:[.09,.05,.82,.22],
    ou:[.08,.11,.85,.30],passo:[.10,.07,.82,.35],fourier:[.10,.18,.80,.30],
    fase:[.07,.77,.86,.18],ressonancia:[.10,.63,.80,.30]
  };
  const cenas=G.acervo.paginas.map(([id,aba,t,p,n,img])=>({
    titulo:aba+' · '+t,selo:'referencia',fonte:t+' · PDF '+n+' · `'+p+'`.',
    visual:{tipo:'figura',src:'assets/paginas/'+img+'.jpg',titulo:t,notas:['Página '+n+' do PDF local. A biblioteca permite ampliar o original.',roteiro[id][1]],focos:[null,focos[id]]},
    falas:['[0] '+roteiro[id][0],'[1] '+roteiro[id][1]]
  }));
  cenas.push({
    titulo:'Dezembro · tempo ou posição de saída?',selo:'conceito',
    fonte:'Estudos metodológicos em `docs/stable_exit_reference_2026-12-03/README.md` e `docs/brownian_control_review_2026-12-08/README.md`.',
    visual:{tipo:'quadro',titulo:'Três perguntas sobre a fronteira',itens:['Quando o processo sai pela primeira vez?','A grade de observação registrou a travessia?','Onde o processo está quando sai?'],nota:'Controles matemáticos isolados. A aplicação ao modelo biestável permanece em aberto.'},
    falas:['[0] Em dezembro, os controles de saída trouxeram uma distinção importante. Posso estudar o primeiro instante em que um movimento browniano sai de um intervalo.',
    '[1] Se observo em uma grade, posso perder uma saída seguida de retorno. E se a observação acaba antes da saída, preciso registrar a censura.',
    '[2] Com saltos, há ainda a posição de saída. O processo pode ultrapassar a fronteira de uma vez. Essa referência matemática ainda precisa ser distinguida de uma aplicação ao modelo da Terra.']
  },{
    titulo:'Três sugestões para a próxima conversa',selo:'sugestao',fonte:'Propostas didáticas para discussão, sem execução ou aprovação.',
    visual:{tipo:'quadro',titulo:'O que valeria a pena testar?',itens:['Permutar os intervalos dentro de um regime.','Comparar as caudas de distribuições com CV parecido.','Separar a oscilação dentro dos poços das trocas de polaridade.'],nota:'Anote uma previsão e o que faria você mudar de ideia antes de testar.'},
    falas:['[0] Para encerrar, três ideias que eu poderia discutir. Se eu trocar a ordem dos intervalos, a média e o CV global ficam iguais. O que muda nas janelas?',
    '[1] Se duas séries têm o mesmo CV, será que os tempos de espera muito longos também aparecem com a mesma frequência?',
    '[2] E se eu comparar o espectro da posição com o da polaridade, consigo distinguir as oscilações dentro de um vale das trocas entre vales?',
    '[2] Essas são sugestões de estudo. H0 segue como referência clássica. H1 é numericamente forte, com apoio observacional parcial. A questão de 160 Ma continua aberta.']
  });
  G.cap({id:'fontes',n:'15',titulo:'Leitura guiada das fontes e novas ideias',parte:'Revisão · do livro à IC',cenas});
})();
