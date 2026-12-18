/* Guia narrado da IC — capítulos 4 a 6: ruído e simulação, previsão teórica, eventos. */
(function () {
  'use strict';
  var G = window.GUIA, ILU = 'Ilustração didática: simulação feita aqui no navegador, não é saída do código do projeto.';

  G.cap({ id: 'ruido', n: '4', titulo: 'Ruído e simulação', parte: 'Começo · o problema e a miniatura', entrada: 'Entradas 4 e 5', cenas: [
    { titulo: 'Ruído e simulação', selo: 'mapa', visual: { tipo: 'titulo', n: '4', parte: 'Começo', t: 'Ruído e simulação', sub: 'Como se escreve o acaso numa equação, e como o computador anda um passo.' }, falas: [
      'Capítulo 4. Ruído e simulação.',
      'Toda trajetória do projeto sai de uma mesma receita de simulação. Se eu não souber de onde vem cada termo dela, não consigo defender nenhum número que venha depois.' ] },
    { titulo: 'Empurrões ao acaso se acumulam', selo: 'ilustracao', fonte: 'Ilustração: setenta passeios sorteados aqui.', visual: { tipo: 'passeio' }, falas: [
      '[0] O ruído do modelo é uma soma de empurrões independentes. Começo pelo caso mais simples: cada passo é um empurrão para cima ou para baixo.',
      '[1] Repetindo muitas vezes, os caminhos se espalham em leque.',
      '[2] A largura do leque cresce como a raiz quadrada do número de passos. Esse é o fato central deste capítulo.',
      '[2] No limite de passos muito pequenos, esse passeio vira o processo de Wiener, também chamado de movimento browniano.' ] },
    { titulo: 'A equação que o projeto simula', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'A equação do modelo', formula: { t: 'dX = F(X, t) dt + σ dW', leg: 'variação da posição = força × tempo + ruído', p: 0 }, itens: [
        { t: 'F é a força: aponta ladeira abaixo na paisagem.', p: 1 }, { t: 'σ mede a intensidade do ruído. No projeto, valores como 0,35.', p: 2 },
        { t: 'A parte da força encolhe na proporção de Δt.', p: 3 }, { t: 'A parte do ruído encolhe só com a raiz de Δt.', p: 4 } ] }, falas: [
      '[0] A equação do modelo diz que a variação da posição tem duas partes: a força vezes o tempo, mais o ruído.',
      '[1] A força aponta ladeira abaixo na paisagem.',
      '[2] O sigma mede a intensidade do ruído. No projeto, ele vale em torno de 0,35.',
      '[3] Em um passo de tempo pequeno, a parte da força encolhe na proporção de Δt.',
      '[4] A parte do ruído encolhe só com a raiz de Δt. Por isso, em tempos curtos, quem domina é o ruído.' ] },
    { titulo: 'Um passo de Euler–Maruyama', selo: 'ilustracao', fonte: 'Ilustração com passo de tempo exagerado. No projeto, Δt = 0,05.', visual: { tipo: 'euler' }, falas: [
      '[0] Para simular, o projeto usa o método de Euler–Maruyama. Em cada passo eu congelo a força no início e ando um pouquinho.',
      '[1] Depois somo o sorteio do ruído, multiplicado por sigma e pela raiz de Δt.',
      '[1] Se eu usasse Δt no lugar da raiz, o ruído sumiria ao refinar o passo. A raiz é o que mantém o tremor vivo.',
      '[2] Repetindo o passo milhares de vezes, sai a trajetória.' ] },
    { titulo: 'O cálculo de Itô em uma ideia', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'Por que o cálculo comum não basta', itens: [
        'Um incremento do ruído tem tamanho √Δt. O quadrado dele tem média Δt.',
        'Somando os quadrados ao longo do tempo, o resultado não some: tende ao tempo decorrido.',
        'Por isso a regra da cadeia ganha um termo novo, com a segunda derivada.',
        'Desse termo saem as equações do próximo capítulo: a da densidade e a do tempo médio de saída.' ] }, falas: [
      '[0] Aqui entra o cálculo de Itô, em uma ideia só. Um incremento do ruído tem tamanho raiz de Δt, então o quadrado dele tem média Δt.',
      '[1] Somando esses quadrados ao longo do tempo, o resultado não desaparece. Ele tende ao tempo decorrido.',
      '[2] Por causa disso, a regra da cadeia do cálculo comum ganha um termo novo, com a segunda derivada.',
      '[3] É desse termo que saem as duas equações do próximo capítulo: a da densidade e a do tempo médio de saída.' ] },
    { titulo: 'Sementes e validação', selo: 'conceito', fonte: 'Estado da validação do integrador: Entradas 4 e 12 do caderno.', visual: { tipo: 'quadro', titulo: 'O que uma simulação garante', itens: [
        'A semente torna o sorteio reprodutível. Não o torna representativo.',
        'Erro de passo grande demais e erro de poucos sorteios são coisas diferentes.',
        'O projeto validou o integrador em casos lineares, com solução conhecida. O parecer humano dessa validação ainda está pendente.' ] }, falas: [
      '[0] Três cuidados. A semente torna o sorteio reprodutível, mas não o torna representativo.',
      '[1] O erro de usar um passo grande demais e o erro de fazer poucos sorteios são coisas diferentes, e precisam ser medidos separadamente.',
      '[2] O projeto validou o integrador em casos lineares, que têm solução conhecida. O parecer humano dessa validação ainda está pendente.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'Por que o ruído é multiplicado pela raiz de Δt, e não por Δt?', r: 'Porque a variância de uma soma de empurrões independentes cresce com o tempo. Com Δt no lugar da raiz, a variância acumulada iria a zero ao refinar o passo, e o ruído desapareceria.' }, falas: [
      '[0] Uma pergunta para eu pensar. Por que o ruído é multiplicado pela raiz de Δt, e não por Δt?',
      '[1] Porque a variância de uma soma de empurrões independentes cresce com o tempo. Com Δt no lugar da raiz, a variância acumulada iria a zero ao refinar o passo, e o ruído desapareceria.' ] }
  ] });

  G.cap({ id: 'previsao', n: '5', titulo: 'Da trajetória à previsão', parte: 'Começo · medir e prever', entrada: 'Entrada 6', cenas: [
    { titulo: 'Da trajetória à previsão', selo: 'mapa', visual: { tipo: 'titulo', n: '5', parte: 'Começo', t: 'Da trajetória à previsão', sub: 'Densidade, tempo médio de saída e a lei de Kramers: o que a teoria clássica prevê.' }, falas: [
      'Capítulo 5. Da trajetória à previsão.',
      'Este é o assunto que dá título à minha iniciação científica, e é o que está por trás da frase: H0 fechado como referência clássica.' ] },
    { titulo: 'De uma partícula para a nuvem', selo: 'ilustracao', fonte: ILU + ' Aqui σ = 0,45, para a nuvem se espalhar depressa.', visual: { tipo: 'densidade' }, falas: [
      '[0] Uma trajetória responde onde está esta partícula. A densidade responde outra pergunta: que fração das partículas está em cada lugar.',
      '[1] Solto quinhentas bolinhas no mesmo vale. Aos poucos, parte delas atravessa o morro.',
      '[1] A equação de Fokker–Planck descreve essa nuvem. Ela é só a conservação da probabilidade: o que sai de um lugar entra no vizinho.',
      '[2] No modelo estático, a nuvem se acomoda numa forma fixa, a densidade estacionária. Ela é alta nos vales e quase zero no topo.',
      '[2] No projeto, com sigma igual a 0,35, a densidade no topo é menos de 2 por cento da densidade no fundo dos vales.',
      '[2] Essa forma fixa só existe no modelo estático. Com força periódica, ela não vale.' ] },
    { titulo: 'O tempo médio de saída', selo: 'conceito', fonte: 'Valores 73,5 e 149,85: Entrada 6 do caderno, para a = b₀ = 1 e σ = 0,35.', visual: { tipo: 'quadro', titulo: 'Quanto tempo até chegar à fronteira?', itens: [
        'A pergunta: saindo do fundo de um vale, quanto tempo leva, em média, para chegar a uma fronteira?',
        'A resposta resolve uma equação diferencial, com a fronteira de chegada como condição.',
        'A fronteira define o evento: até o topo do morro, cerca de 73,5. Até o outro vale, 149,85.',
        'Mesmo modelo, mesmos parâmetros, dois números. Por isso eu sempre digo qual fronteira usei.' ] }, falas: [
      '[0] Agora a pergunta do projeto, em versão exata. Saindo do fundo de um vale, quanto tempo leva, em média, para chegar a uma fronteira?',
      '[1] A resposta é a solução de uma equação diferencial, em que a fronteira de chegada entra como condição.',
      '[2] E a fronteira define o evento. Até o topo do morro, o tempo médio é cerca de 73,5. Até o outro vale, 149,85.',
      '[3] Mesmo modelo, mesmos parâmetros, dois números. Por isso eu sempre preciso dizer qual fronteira usei.' ] },
    { titulo: 'A lei de Kramers', selo: 'conceito', fonte: 'Curva da fórmula assintótica de Kramers para a = b₀ = 1. Valores do projeto: Entrada 6 do caderno.', visual: { tipo: 'kramers', sigmas: [0.5, 0.35, 0.28] }, falas: [
      '[0] A lei de Kramers resume o resultado. O tempo médio de saída cresce exponencialmente com a razão entre a altura do morro e a intensidade do ruído.',
      '[1] Com sigma igual a 0,35, o valor do projeto, Kramers dá cerca de 131,6 unidades de tempo.',
      '[1] É uma fórmula aproximada. Ela fica cerca de 12 por cento abaixo da integral completa, que dá 149,85.',
      '[2] Diminuindo um pouco o ruído, o tempo de espera dispara. É por isso que pequenas mudanças em sigma mudam tanto o ritmo.' ] },
    { titulo: 'A simulação conferida com a teoria', selo: 'evidencia', fonte: 'Figura do projeto: `writing/article/figures/exp0_panel.png` (experimento exp0, a referência clássica).',
      visual: { tipo: 'figura', src: '../article/figures/exp0_panel.png', titulo: 'Experimento zero: a assinatura da referência clássica', focos: [null, [0.5, 0, 0.5, 0.5], [0, 0.5, 1, 0.5]],
        notas: ['Quatro painéis: trajetória, histograma dos tempos de residência, CV em janelas e CV de várias simulações.', 'Histograma dos tempos de residência com a curva exponencial de referência. CV medido: 1,0766.', 'À esquerda, o CV em janelas de 30 intervalos. À direita, o CV de um conjunto de simulações. Os dois ficam em torno de 1.'] }, falas: [
      '[0] Com essa teoria em mãos, o projeto conferiu a simulação. Este é o painel do experimento zero, a referência clássica.',
      '[1] O histograma dos tempos de residência acompanha a curva exponencial. O CV medido foi 1,08.',
      '[1] A escala de tempo ficou 9,2 por cento abaixo da previsão teórica. Ela é sensível ao passo e, principalmente, ao limiar de detecção.',
      '[2] Em janelas e em conjuntos de simulações, o CV fica em torno de 1. Isso é compatível com a referência exponencial. O CV sozinho não prova ausência de memória.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'Kramers dá 131,6 e a integral completa dá 149,85. Qual dos dois está certo?', r: 'Os dois, para perguntas diferentes. Kramers é uma aproximação para morro alto. A integral é o cálculo completo para a fronteira escolhida. A diferença de 12 por cento é esperada.' }, falas: [
      '[0] Uma pergunta para eu pensar. Kramers dá 131,6 e a integral completa dá 149,85. Qual dos dois está certo?',
      '[1] Os dois, para perguntas diferentes. Kramers é uma aproximação para morro alto. A integral é o cálculo completo para a fronteira escolhida. A diferença de 12 por cento é esperada.' ] }
  ] });

  G.cap({ id: 'eventos', n: '6', titulo: 'Da trajetória aos eventos', parte: 'Começo · medir e prever', entrada: 'Entrada 7', cenas: [
    { titulo: 'Da trajetória aos eventos', selo: 'mapa', visual: { tipo: 'titulo', n: '6', parte: 'Começo', t: 'Da trajetória aos eventos', sub: 'A regra que transforma uma curva tremida em uma lista de inversões.' }, falas: [
      'Capítulo 6. Da trajetória aos eventos.',
      'Todo número do primeiro ano é um CV de tempos de residência. Se eu não souber de onde vem cada duração, não consigo defender nem criticar esses números.' ] },
    { titulo: 'Cruzar o zero não é inverter', selo: 'ilustracao', fonte: ILU + ' Aqui σ = 0,50, para haver muitos cruzamentos.', visual: { tipo: 'histerese' }, falas: [
      '[0] A simulação devolve uma trajetória. Para medir ritmo eu preciso transformá-la em uma lista de eventos, e a regra que faz isso é parte da medida.',
      '[0] A regra ingênua seria contar cada vez que a bolinha cruza o zero. Mas perto do topo o ruído a faz ir e voltar muitas vezes.',
      '[1] O projeto usa histerese. Só conta uma inversão quando a bolinha, vinda de um lado, ultrapassa o limiar do outro lado. O limiar é 0,3.',
      '[2] O tremor em torno do zero deixa de contar. Os dois contadores mostram a diferença.' ] },
    { titulo: 'Da curva ao número', selo: 'conceito', visual: { tipo: 'fluxo', titulo: 'Cinco etapas, da trajetória ao CV', cols: 1, lins: 5, alt: 72, nos: [
        { t: 'Trajetória', s: 'a posição da bolinha em cada instante', p: 0 }, { t: 'Detector com histerese', s: 'limiares em +0,3 e −0,3', p: 1 },
        { t: 'Lista de eventos', s: 'cada um com instante e direção', p: 2 }, { t: 'Tempos de residência', s: 'as diferenças entre instantes vizinhos', p: 3 },
        { t: 'CV', s: 'desvio padrão das durações dividido pela média', p: 4 } ], setas: [[0, 1], [1, 2], [2, 3], [3, 4]] }, falas: [
      '[0] O caminho completo tem cinco etapas. Começa na trajetória.',
      '[1] Passa pelo detector com histerese.',
      '[2] Sai uma lista de eventos. Cada evento tem um instante e uma direção.',
      '[3] As diferenças entre instantes vizinhos são os tempos de residência. O primeiro trecho é parcial e o último é interrompido, então nenhum dos dois conta como intervalo completo.',
      '[4] Só então vem o CV: o desvio padrão das durações dividido pela média.' ] },
    { titulo: 'Três CVs, três perguntas', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'CV global, em janelas e de conjunto', itens: [
        'CV global: um número para a simulação inteira.',
        'CV em janelas: o CV de 20, 30 ou 40 intervalos seguidos. Janelas vizinhas compartilham quase todos os intervalos.',
        'CV de conjunto: o mesmo ponto de parâmetros repetido com sementes diferentes.',
        'Eles respondem a perguntas diferentes e não podem ser comparados como se fossem a mesma coisa.' ] }, falas: [
      '[0] O projeto usa o CV de três jeitos. O global é um número para a simulação inteira.',
      '[1] O CV em janelas olha 20, 30 ou 40 intervalos seguidos. Janelas vizinhas compartilham quase todos os intervalos.',
      '[2] O CV de conjunto repete o mesmo ponto de parâmetros com sementes diferentes.',
      '[3] Eles respondem a perguntas diferentes. Não posso comparar um com o outro como se fossem a mesma coisa.' ] },
    { titulo: 'A régua aplicada à miniatura clássica', selo: 'ilustracao', fonte: ILU, visual: { tipo: 'pocos', titulo: 'A régua aplicada à miniatura clássica', sigma: 0.4, limiares: true, hmax: 320 }, falas: [
      'Aplicando tudo isso à miniatura clássica, o CV vai se aproximando de 1 conforme os intervalos se acumulam.',
      'No começo, com poucos intervalos, o número oscila bastante. Um CV sem o número de intervalos ao lado não vale nada.',
      'O histograma embaixo tem a forma exponencial: muitos intervalos curtos e poucos longos.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'Por que o projeto não conta simplesmente os cruzamentos por zero?', r: 'Porque perto do topo do morro o ruído faz a trajetória cruzar o zero várias vezes sem inverter de verdade. A histerese conta a inversão e ignora o tremor.' }, falas: [
      '[0] Uma pergunta para eu pensar. Por que o projeto não conta simplesmente os cruzamentos por zero?',
      '[1] Porque perto do topo do morro o ruído faz a trajetória cruzar o zero várias vezes sem inverter de verdade. A histerese conta a inversão e ignora o tremor.' ] }
  ] });
})();
