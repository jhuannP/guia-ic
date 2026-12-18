/* Guia narrado da IC — capítulos 0 a 3: visão geral, o campo, o ritmo e a miniatura.
   Cada fala é uma frase da narração. "[n]" no início muda o passo do visual a partir dali. */
(function () {
  'use strict';
  var G = window.GUIA, GTS = 'Dado do projeto: `data/real/polarity_intervals_article_consistent.csv` (reconstrução GTS2020, 424 intervalos).';
  var ILU = 'Ilustração didática: simulação feita aqui no navegador, não é saída do código do projeto.';

  G.cap({ id: 'abertura', n: '0', titulo: 'O projeto em três tempos', parte: 'Visão geral', entrada: 'apresentação do caderno', cenas: [
    { titulo: 'O projeto em três tempos', selo: 'mapa', visual: { tipo: 'titulo', n: '0', parte: 'Visão geral', t: 'O projeto em três tempos', sub: 'A história inteira da minha iniciação científica, antes dos detalhes.' }, falas: [
      'Este é o guia narrado da minha iniciação científica.',
      'Aqui eu conto, do começo ao possível fim, o que o projeto pergunta, o que já foi feito e o que ainda falta.',
      'O percurso acompanha o caderno e termina com uma leitura guiada das fontes. Eu posso pausar, voltar e repetir quando quiser.' ] },
    { titulo: 'A pergunta', selo: 'ilustracao', fonte: 'Ilustração esquemática do campo; aprofundo no capítulo 1.', visual: { tipo: 'dipolo' }, falas: [
      '[0] A Terra tem um campo magnético. É ele que orienta a agulha da bússola.',
      '[1] Esse campo já trocou de sentido muitas vezes. Cada troca é uma reversão de polaridade.',
      '[2] A pergunta do projeto é sobre o ritmo dessas trocas. Ele é puro acaso, ou em alguma época existe algo que organiza esse ritmo?' ] },
    { titulo: 'A miniatura', selo: 'ilustracao', fonte: ILU, visual: { tipo: 'pocos', titulo: 'A miniatura: uma bolinha em dois vales', sigma: 0.42, semCV: true, semHist: true, janela: 700 }, falas: [
      'Para estudar isso eu uso uma miniatura matemática: uma bolinha em uma paisagem com dois vales.',
      'Cada vale representa um sentido do campo. A bolinha treme o tempo todo, empurrada pelo acaso.',
      'De vez em quando ela pula o morro. Cada pulo é uma inversão da miniatura.',
      'O nome do projeto vem daí. Um problema de saída estocástica pergunta quanto tempo um sistema leva para sair de um estado quando quem empurra é o acaso.' ] },
    { titulo: 'Começo, meio e possível fim', selo: 'mapa', fonte: 'Resumo meu a partir de `context/02_scientific_status.md`, `context/14_second_year_cycle.md` e `planning/research/programa_experimental_status.md`.',
      visual: { tipo: 'fluxo', titulo: 'O projeto em três tempos', sub: 'Primeira linha: começo. Segunda: meio. Terceira: possível fim.', cols: 3, lins: 3, legenda: true, tam: 17, nos: [
        { t: 'A pergunta', s: 'O ritmo das inversões é puro acaso?', col: 0, lin: 0, p: 0, e: 'feito' },
        { t: 'Miniatura clássica (H0)', s: 'Conferida com a teoria', col: 1, lin: 0, p: 0, e: 'feito' },
        { t: 'Primeiro resultado', s: 'Na grade testada, H0 não organiza', col: 2, lin: 0, p: 1, e: 'feito' },
        { t: 'Com empurrão (H1)', s: 'Aparecem intervalos organizados', col: 0, lin: 1, p: 2, e: 'feito' },
        { t: 'Dados da Terra', s: 'Apoio parcial; 160 Ma em aberto', col: 1, lin: 1, p: 3, e: 'feito' },
        { t: 'Fourier', s: 'Medir ritmo e fase direito', col: 2, lin: 1, p: 4, e: 'andamento', aqui: true },
        { t: 'Teste de ressonância', s: 'Critérios escritos antes', col: 0, lin: 2, p: 5, e: 'planejado' },
        { t: 'Ruído de Lévy', s: 'Saltos raros e grandes', col: 1, lin: 2, p: 5, e: 'planejado' },
        { t: 'Fechamento', s: 'Relatório final e artigo', col: 2, lin: 2, p: 5, e: 'planejado' } ],
        setas: [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8]] }, falas: [
      '[0] O projeto tem três tempos. No começo, eu monto a versão clássica da miniatura, que chamo de H0, e confiro contra a teoria.',
      '[1] O primeiro resultado: dentro do que foi testado, a versão clássica sozinha não produz ritmo organizado.',
      '[2] No meio, entra um empurrão com ritmo: a família H1. Com ele aparecem intervalos organizados.',
      '[3] A comparação com os dados da Terra dá um apoio parcial, e a questão de 160 Ma continua aberta.',
      '[4] Hoje eu estou na etapa de Fourier: aprender a medir ritmo e fase sem me enganar.',
      '[5] O possível fim ainda é plano: um teste de ressonância com critérios escritos antes, o estudo do ruído de Lévy e o relatório final.' ] },
    { titulo: 'A fronteira que eu não posso ultrapassar', selo: 'conceito', fonte: 'Fronteira científica vigente: `context/02_scientific_status.md` e `context/04_hypotheses_and_claims.md`.',
      visual: { tipo: 'tabela', titulo: 'O que está firme e o que está em aberto', cab: ['Posso dizer', 'Não posso dizer'], larg: [0.5, 0.5], tam: 19, cores: [null, 'rosa'], linhas: [
        ['H0 está fechado como referência clássica, na grade testada.', 'Que nenhum modelo clássico conseguiria organizar os intervalos.'],
        ['H1 é numericamente forte.', 'Que H1 é o mecanismo da Terra.'],
        ['O apoio dos dados observados é parcial.', 'Que os dados validam H1.'],
        ['A questão de 160 Ma continua aberta.', 'Que o sinal de 160 Ma está resolvido.'],
        ['A miniatura responde na frequência do empurrão que eu impus.', 'Que isso é ressonância estocástica.'] ] }, falas: [
      '[0] Antes dos detalhes, eu fixo a fronteira do projeto. H0 está fechado como referência clássica, na grade testada. Isso não prova que nenhum modelo clássico conseguiria.',
      '[1] H1 é numericamente forte. Mas eu não posso dizer que H1 é o mecanismo da Terra.',
      '[2] O apoio dos dados observados é parcial. Eles não validam H1.',
      '[3] A questão de 160 Ma continua aberta.',
      '[4] E a miniatura responder na frequência do empurrão que eu mesmo impus não é ressonância estocástica.' ] },
    { titulo: 'Como este guia está organizado', selo: 'mapa', visual: { tipo: 'fluxo', titulo: 'O caminho deste guia', cols: 1, lins: 5, alt: 70, nos: [
        { t: 'O problema e a miniatura', s: 'capítulos 1 a 4: o campo, o ritmo, os dois vales, o ruído', p: 0 },
        { t: 'Medir e prever', s: 'capítulos 5 e 6: densidade, tempo de saída, eventos', p: 1 },
        { t: 'H0, H1 e a Terra', s: 'capítulos 7 e 8: o envelope e a comparação com as rochas', p: 2 },
        { t: 'Frequências e fases', s: 'capítulos 9 a 11: Fourier, espectro, fase, ressonância', p: 3 },
        { t: 'Rigor, ofício e o possível fim', s: 'capítulos 12 a 15, incluindo a leitura das fontes', p: 4 } ], setas: [[0, 1], [1, 2], [2, 3], [3, 4]] }, falas: [
      '[0] O guia segue a ordem em que o assunto se constrói. Primeiro o problema e a miniatura.',
      '[1] Depois, como prever e como medir o que a miniatura faz.',
      '[2] Em seguida, a comparação entre as duas famílias de modelo e os dados da Terra.',
      '[3] Então as ferramentas do segundo ano: frequências e fases.',
      '[4] E por fim o rigor, o jeito de trabalhar e as perguntas que ficam quando volto às fontes.' ] }
  ] });

  G.cap({ id: 'campo', n: '1', titulo: 'O campo que inverte', parte: 'Começo · o problema e a miniatura', entrada: 'Entrada 1', cenas: [
    { titulo: 'O campo que inverte', selo: 'mapa', visual: { tipo: 'titulo', n: '1', parte: 'Começo', t: 'O campo que inverte', sub: 'De onde vem a lista de durações que o projeto inteiro tenta entender.' }, falas: [
      'Capítulo 1. O campo que inverte.',
      'Tudo o que o projeto simula é comparado, no fim, com uma lista de durações tirada das rochas. Eu preciso saber de onde ela vem.' ] },
    { titulo: 'Um ímã que troca de sentido', selo: 'ilustracao', fonte: 'Ilustração esquemática; não está em escala.', visual: { tipo: 'dipolo' }, falas: [
      '[0] O campo da Terra se parece com o de um ímã em barra. Ele é gerado por ferro líquido em movimento no núcleo externo.',
      '[0] A polaridade de hoje é chamada de normal.',
      '[1] Em uma reversão, o campo enfraquece e se reorganiza no sentido oposto. Essa é a polaridade reversa.',
      '[2] Os dois sentidos são igualmente possíveis. É essa simetria que a miniatura vai imitar, com dois vales iguais.' ] },
    { titulo: 'Como sabemos que aconteceu', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'Rochas que guardam bússolas', itens: [
        'Rochas vulcânicas guardam o sentido do campo do momento em que esfriaram.',
        'No fundo do oceano, a rocha nova forma faixas dos dois lados das dorsais.',
        'Datando essas faixas, monta-se a escala de polaridade: quando o campo esteve em cada sentido.',
        'Um cron é o intervalo entre duas reversões. A duração dele é o que o projeto mede.' ] }, falas: [
      '[0] Como sabemos disso? Rochas vulcânicas guardam o sentido do campo do momento em que esfriaram.',
      '[1] No fundo do oceano, a rocha nova vai formando faixas dos dois lados das dorsais, como uma fita gravada.',
      '[2] Datando essas faixas, os geólogos montam a escala de polaridade: quando o campo esteve em cada sentido.',
      '[3] O intervalo entre duas reversões se chama cron. A duração de cada cron é o tempo de residência que o projeto mede.' ] },
    { titulo: 'O dado do projeto', selo: 'evidencia', fonte: GTS, visual: { tipo: 'barras' }, falas: [
      '[0] Este é o dado do projeto: a reconstrução da escala GTS2020, com 424 intervalos em 170 milhões de anos.',
      '[0] Cada barra escura é um período de polaridade normal. O fundo claro é polaridade reversa.',
      '[1] Ampliando os últimos seis milhões de anos, aparecem os intervalos com nome próprio: Brunhes, Matuyama, Gauss e Gilbert.',
      '[2] No meio do registro há um intervalo enorme, o supercron: cerca de 37 milhões de anos sem nenhuma inversão.',
      '[3] E perto de 160 Ma está a janela que mais interessa ao projeto, com intervalos curtos e parecidos entre si.',
      '[4] Colocando a duração de cada intervalo em escala logarítmica, eu vejo a desigualdade: do mais curto, com 19 mil anos, ao mais longo, com 37 milhões.' ] },
    { titulo: 'Três problemas que parecem um só', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'Três problemas diferentes', itens: [
        'Problema físico: o que acontece no núcleo da Terra.',
        'Problema matemático: como se comporta um modelo simples, com dois estados e acaso.',
        'Problema computacional: se a simulação resolve esse modelo direito.' ], nota: 'O projeto trabalha no segundo e no terceiro, e compara com o primeiro com cuidado.' }, falas: [
      '[0] Aqui eu preciso separar três problemas. O problema físico: o que acontece no núcleo da Terra.',
      '[1] O problema matemático: como se comporta um modelo simples, com dois estados e acaso.',
      '[2] E o problema computacional: se a simulação resolve esse modelo direito.',
      '[2] Resolver um deles não resolve os outros. O projeto trabalha no segundo e no terceiro, e compara com o primeiro com muito cuidado.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'O registro mostra intervalos muito desiguais. Isso já prova que as inversões acontecem ao acaso?', r: 'Não. Desigualdade é o que o acaso produz, mas é preciso medir quanto. É para isso que serve o coeficiente de variação, no próximo capítulo.' }, falas: [
      '[0] Uma pergunta para eu pensar. O registro mostra intervalos muito desiguais. Isso já prova que as inversões acontecem ao acaso?',
      '[1] Não. Desigualdade é o que o acaso produz, mas é preciso medir quanto. É para isso que serve o coeficiente de variação, no próximo capítulo.' ] }
  ] });

  G.cap({ id: 'ritmo', n: '2', titulo: 'Medir ritmo: o acaso tem regras', parte: 'Começo · o problema e a miniatura', entrada: 'Entrada 2', cenas: [
    { titulo: 'Medir ritmo: o acaso tem regras', selo: 'mapa', visual: { tipo: 'titulo', n: '2', parte: 'Começo', t: 'Medir ritmo: o acaso tem regras', sub: 'A régua do projeto é um número só: o coeficiente de variação.' }, falas: [
      'Capítulo 2. Medir ritmo.',
      'O envelope do primeiro ano e os alvos medidos nas rochas são, todos, números de CV. Eu preciso saber calcular esse número e dizer o que ele não enxerga.' ] },
    { titulo: 'A régua: o coeficiente de variação', selo: 'ilustracao', fonte: 'Ilustração: intervalos sorteados aqui, para a animação.', visual: { tipo: 'riscos' }, falas: [
      '[0] Para comparar listas de intervalos eu preciso de um número que diga quão regulares eles são.',
      '[0] O projeto usa o coeficiente de variação, o CV: o desvio padrão das durações dividido pela duração média.',
      '[1] Em um relógio perfeito todos os intervalos são iguais. O desvio é zero, então o CV é zero.',
      '[3] No acaso puro, intervalos minúsculos aparecem colados em intervalos enormes. O CV fica perto de 1.',
      '[2] Entre os dois estão os processos organizados. Os intervalos variam, mas ficam perto de um tamanho típico, e o CV fica abaixo de 1.' ] },
    { titulo: 'Por que o acaso puro dá CV igual a 1', selo: 'ilustracao', fonte: 'Ilustração: sorteios feitos aqui no navegador.', visual: { tipo: 'histo', dists: ['exp', 'gama', 'mistura'] }, falas: [
      '[0] Por que o acaso puro dá CV igual a 1? Eventos sem memória têm intervalos com distribuição exponencial: muitos curtos, poucos longos.',
      '[0] Na exponencial, o desvio padrão é igual à média. Por isso o CV tende a 1 quando eu junto muitos intervalos.',
      '[1] Se depois de cada evento existe um tempo de recarga, os intervalos muito curtos somem, e o CV cai abaixo de 1.',
      '[2] E se eu misturo um regime rápido com um regime lento, o CV passa de 1. Fica mais irregular que o acaso puro.' ] },
    { titulo: 'O que o CV não enxerga', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'Os limites da régua', itens: [
        'Não tem unidade: se eu mudar a escala do tempo, ele não muda. Compara formas, não velocidades.',
        'Não vê a ordem dos intervalos nem a forma completa da distribuição.',
        'CV abaixo de 1 indica organização, mas não diz qual é o mecanismo.',
        'Com poucos intervalos ele oscila muito: a incerteza é da ordem de 1 dividido pela raiz do número de intervalos.' ] }, falas: [
      '[0] Agora os limites da régua. O CV não tem unidade. Se eu mudar a escala do tempo, ele não muda. Ele compara formas, não velocidades.',
      '[1] Ele não vê a ordem dos intervalos nem a forma completa da distribuição.',
      '[2] Um CV abaixo de 1 indica organização, mas não diz qual é o mecanismo.',
      '[3] E com poucos intervalos ele oscila muito. Para o acaso puro, a incerteza é da ordem de 1 dividido pela raiz do número de intervalos.' ] },
    { titulo: 'O CV da série inteira engana', selo: 'evidencia', fonte: GTS + ' O valor 4,66 está registrado na Entrada 2 do caderno.', visual: { tipo: 'barras' }, falas: [
      '[2] Um exemplo do próprio projeto. Se eu calcular o CV da série GTS2020 inteira, o resultado é 4,66.',
      '[2] Esse número é dominado por um único intervalo, o supercron. Ele não descreve o ritmo do resto do registro.',
      '[3] Por isso o projeto mede o CV em janelas locais, com 20, 30 ou 40 intervalos de cada vez.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'Uma lista de intervalos tem CV igual a 0,5. O que eu posso concluir?', r: 'Que os intervalos são mais regulares que no acaso puro. Não posso concluir qual é o mecanismo, nem confiar no número sem saber quantos intervalos entraram na conta.' }, falas: [
      '[0] Uma pergunta para eu pensar. Uma lista de intervalos tem CV igual a 0,5. O que eu posso concluir?',
      '[1] Que os intervalos são mais regulares que no acaso puro. Não posso concluir qual é o mecanismo, nem confiar no número sem saber quantos intervalos entraram na conta.' ] }
  ] });

  G.cap({ id: 'miniatura', n: '3', titulo: 'A miniatura: dois vales', parte: 'Começo · o problema e a miniatura', entrada: 'Entrada 3', cenas: [
    { titulo: 'A miniatura: dois vales', selo: 'mapa', visual: { tipo: 'titulo', n: '3', parte: 'Começo', t: 'A miniatura: dois vales', sub: 'O modelo reduzido que gera os intervalos, e as quatro maneiras de mexer nele.' }, falas: [
      'Capítulo 3. A miniatura.',
      'H0 e H1 são, antes de tudo, maneiras diferentes de escrever uma força. Aqui eu construo a paisagem que todas elas compartilham.' ] },
    { titulo: 'Sem ruído, a bolinha só desce', selo: 'ilustracao', fonte: ILU, visual: { tipo: 'pocos', titulo: 'Sem ruído, a bolinha só desce', semCV: true, semHist: true, sigma: 0, passos: [
        { sigma: 0, dt: 0.004, vel: 1, janela: 3, zera: true, x0: 0.1, nota: 'Sem ruído: escorrega até o fundo do vale e fica.' },
        { sigma: 0, dt: 0.004, vel: 1, janela: 3, zera: true, x0: -0.1, nota: 'Começando do outro lado do topo, cai no outro vale.' } ] }, falas: [
      '[0] O modelo troca o núcleo da Terra por uma única coordenada: a posição de uma bolinha numa paisagem. O sinal da posição é a polaridade.',
      '[0] Sem ruído, a bolinha só desce. Ela escorrega até o fundo do vale e fica lá para sempre.',
      '[1] Se começa do outro lado do topo, cai no outro vale. Sozinha, ela nunca troca de lado.' ] },
    { titulo: 'A paisagem em fórmula', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'A paisagem do projeto', formula: { t: 'U(x) = a·x⁴ − b₀·x²', leg: 'no exemplo, a = b₀ = 1', p: 0 }, itens: [
        { t: 'Dois vales, em x = +0,707 e x = −0,707.', p: 1 }, { t: 'Um morro no meio, em x = 0.', p: 2 }, { t: 'Altura do morro: um quarto.', p: 3 },
        { t: 'A razão entre barreira e difusão controla o fator exponencial de Kramers.', p: 4 } ] }, falas: [
      '[0] A paisagem do projeto é um polinômio simples: a vezes x à quarta, menos b zero vezes x ao quadrado. Neste exemplo, a e b zero valem 1.',
      '[1] Os dois vales ficam em mais e menos 0,707.',
      '[2] O morro fica no meio, em zero.',
      '[3] A altura do morro vale um quarto.',
      '[4] A razão entre a altura da barreira e a difusão entra no fator exponencial do tempo de escape.' ] },
    { titulo: 'Com ruído, ela finalmente pula', selo: 'ilustracao', fonte: ILU, visual: { tipo: 'pocos', titulo: 'Com ruído, ela finalmente pula', sigma: 0.27, passos: [
        { sigma: 0.27, zera: true, nota: 'Pouco ruído: os pulos são raros.' }, { sigma: 0.42, nota: 'Mais ruído: os pulos ficam frequentes.' } ] }, falas: [
      '[0] Agora eu ligo o ruído. A bolinha treme dentro do vale, e quase sempre os empurrões se cancelam.',
      '[0] Com pouco ruído, os pulos por cima do morro são raros.',
      '[1] Aumentando o ruído, os pulos ficam frequentes. Cada ponto colorido no gráfico da direita marca uma inversão.',
      '[1] Embaixo vai se formando o histograma dos tempos de residência: quanto tempo ela fica em cada lado antes de pular.' ] },
    { titulo: 'Quatro maneiras de mexer na paisagem', selo: 'ilustracao', fonte: 'Ilustração das quatro forças implementadas no projeto; amplitudes escolhidas para o desenho.', visual: { tipo: 'paisagens' }, falas: [
      '[0] O projeto compara quatro maneiras de mexer nessa paisagem.',
      '[1] A estática, em que nada muda.',
      '[2] A barreira lenta, em que o morro cresce devagar.',
      '[3] A modulação simétrica, em que o morro sobe e desce num compasso.',
      '[3] Essas três formam a família H0. Em todas, os dois lados continuam equivalentes.',
      '[4] A quarta é a força aditiva, a família H1. Ela inclina a paisagem para um lado e depois para o outro.',
      '[4] As amplitudes usadas no projeto, de 0,16 a 0,45, ficam abaixo do limite em que um dos vales desapareceria, que é cerca de 0,54.' ] },
    { titulo: 'O que a redução custa', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'A miniatura não é a Terra', itens: [
        'O tempo do modelo não está em anos.',
        'A miniatura não tem núcleo, rotação nem geometria.',
        'Ela serve para perguntar que tipo de mecanismo produz o mesmo grau de organização, não para descrever a Terra.' ] }, falas: [
      '[0] Toda redução tem um custo. O tempo do modelo não está em anos.',
      '[1] A miniatura não tem núcleo, nem rotação, nem geometria.',
      '[2] Ela serve para perguntar que tipo de mecanismo produz o mesmo grau de organização que as rochas mostram. Não serve para descrever a Terra.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'O que diferencia H1 das três variações de H0?', r: 'H1 quebra a simetria a cada instante: favorece um lado de cada vez. As variações de H0 só mudam a altura do morro e nunca favorecem um lado.' }, falas: [
      '[0] Uma pergunta para eu pensar. O que diferencia H1 das três variações de H0?',
      '[1] H1 quebra a simetria a cada instante: favorece um lado de cada vez. As variações de H0 só mudam a altura do morro e nunca favorecem um lado.' ] }
  ] });
})();
