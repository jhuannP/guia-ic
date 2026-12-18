/* Guia narrado da IC — capítulos 11 a 14: fase e ressonância, rigor, ofício e o possível fim. */
(function () {
  'use strict';
  var G = window.GUIA, ILU = 'Ilustração didática: simulação feita aqui no navegador, não é saída do código do projeto.';
  var PROG = 'planning/research/programa_experimental_status.md';

  G.cap({ id: 'fase', n: '11', titulo: 'Fase dos eventos e ressonância', parte: 'Agora · frequências e fases', entrada: 'Entradas 11 e 14', cenas: [
    { titulo: 'Fase dos eventos e ressonância', selo: 'mapa', visual: { tipo: 'titulo', n: '11', parte: 'Agora', t: 'Fase dos eventos e ressonância', sub: 'Em que hora do ciclo as inversões acontecem, e o que faltaria para falar em ressonância estocástica.' }, falas: [
      'Capítulo 11. Fase dos eventos e ressonância.',
      'Este é o ponto em que o projeto pode ganhar ou perder uma afirmação forte. Por isso é o capítulo com mais avisos.' ] },
    { titulo: 'Duas perguntas diferentes', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'Oscilar no ritmo não é inverter no ritmo', itens: [
        'O espectro da posição responde: a bolinha oscila no ritmo da força?',
        'A pergunta do projeto é outra: as inversões acontecem no ritmo da força?',
        'Para a segunda pergunta eu preciso olhar os eventos, e não a posição.' ] }, falas: [
      '[0] O espectro do capítulo anterior responde a uma pergunta: a bolinha oscila no ritmo da força?',
      '[1] Mas a pergunta do projeto é outra: as inversões acontecem no ritmo da força?',
      '[2] Oscilar dentro do vale no compasso não é o mesmo que inverter no compasso. Para a segunda pergunta eu preciso olhar os eventos.' ] },
    { titulo: 'O relógio de fases', selo: 'ilustracao', fonte: 'Ilustração: fases sorteadas aqui. Não são eventos do projeto.', visual: { tipo: 'relogio' }, falas: [
      '[0] Para cada inversão eu anoto a hora do ciclo em que ela aconteceu: a fase. Coloco todas num relógio. Sem compasso, elas se espalham por toda a volta.',
      '[0] O vetor do meio resume a concordância. O tamanho dele se chama R.',
      '[1] Com compasso, as fases se juntam. E cada direção tem a sua hora: as inversões que sobem ficam de um lado, as que descem ficam do lado oposto.',
      '[2] Por isso eu preciso separar as direções. Misturadas, elas se cancelam, e o R despenca.',
      '[3] Outro cuidado: com poucos eventos, o acaso também produz R alto. No acaso puro, o valor esperado de R ao quadrado é 1 dividido pelo número de eventos.' ] },
    { titulo: 'Residências perto de meio período', selo: 'ilustracao', fonte: ILU + ' Parâmetros da ilustração: σ = 0,35, amplitude 0,25, período 260.',
      visual: { tipo: 'pocos', titulo: 'Quanto tempo em cada lado, com o compasso ligado', sigma: 0.35, modo: 'aditiva', A: 0.25, T: 260, meioPeriodo: true, hmax: 760, janela: 1600 }, falas: [
      'A segunda medida olha as durações. Se as inversões seguem o compasso, a bolinha tende a ficar meio período em cada lado.',
      'Quando perde uma oportunidade, espera mais um ciclo: um período e meio, depois dois e meio.',
      'Essa medida é cega para a fase absoluta, então as duas se complementam.',
      'No projeto, os dois instrumentos foram validados em sinais sintéticos. Nenhum resultado sobre eventos do modelo saiu deles ainda.' ] },
    { titulo: 'A ideia de ressonância estocástica', selo: 'ilustracao', fonte: ILU + ' A curva da direita é um esquema conceitual: o projeto ainda não mediu a resposta em função do ruído.', visual: { tipo: 'ressonancia' }, falas: [
      '[0] Agora a ideia de ressonância estocástica. São três ingredientes: uma barreira, um compasso fraco e ruído. Com pouco ruído, a bolinha quase nunca pula.',
      '[1] Com ruído demais, ela pula a qualquer hora e ignora o compasso.',
      '[2] Com ruído intermediário, o tempo típico de espera combina com meio período do compasso, e os pulos se organizam.',
      '[3] A assinatura é uma curva com máximo no meio: a organização cresce e depois cai quando o ruído aumenta.',
      '[3] O projeto ainda não mediu essa curva. Faltam o controle sem ruído aprovado, a escolha da métrica e a varredura em sigma.' ] },
    { titulo: 'O relógio como parte do estado', selo: 'ilustracao', fonte: ILU + ' Assunto da Entrada 14: formação teórica, sem cálculo numérico no projeto.', visual: { tipo: 'cilindro' }, falas: [
      'Um último ponto, mais teórico. Com empurrão periódico, o estado do sistema é um par: a posição e a hora do relógio.',
      'A hora só anda para a frente e dá a volta. Todo o acaso entra pela posição.',
      'Nesse estado ampliado, o tempo médio de saída vira uma equação em duas variáveis.',
      'Nada disso foi resolvido numericamente no projeto. É formação, para eu entender o que os instrumentos de fase estão medindo.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'Por que eu preciso separar as inversões por direção antes de medir a concordância das fases?', r: 'Porque as que sobem e as que descem acontecem em metades opostas do ciclo. Misturadas, os dois grupos se cancelam, e a concordância parece baixa mesmo quando cada um está preso ao compasso.' }, falas: [
      '[0] Uma pergunta para eu pensar. Por que eu preciso separar as inversões por direção antes de medir a concordância das fases?',
      '[1] Porque as que sobem e as que descem acontecem em metades opostas do ciclo. Misturadas, os dois grupos se cancelam, e a concordância parece baixa mesmo quando cada um está preso ao compasso.' ] }
  ] });

  G.cap({ id: 'rigor', n: '12', titulo: 'Rigor: convergência e inferência', parte: 'Agora · rigor e ofício', entrada: 'Entradas 12 e 13', cenas: [
    { titulo: 'Rigor: convergência e inferência', selo: 'mapa', visual: { tipo: 'titulo', n: '12', parte: 'Agora', t: 'Rigor: convergência e inferência', sub: 'O que precisa convergir numa simulação, e como a estatística pode me enganar.' }, falas: [
      'Capítulo 12. Rigor.',
      'Os registros do projeto pedem checagens de estabilidade e convergência antes de qualquer extensão do modelo. Aqui eu entendo o que isso significa.' ] },
    { titulo: 'O que precisa convergir?', selo: 'conceito', visual: { tipo: 'fluxo', titulo: 'Quatro objetos em cadeia', sub: 'A convergência de um não garante a do seguinte.', cols: 4, lins: 1, alt: 150, tam: 18, nos: [
        { t: 'Trajetória', s: 'a curva inteira', col: 0, lin: 0, p: 0 }, { t: 'Instante detectado', s: 'quando o detector marca o evento', col: 1, lin: 0, p: 1 },
        { t: 'Coleção de residências', s: 'a lista de durações', col: 2, lin: 0, p: 2 }, { t: 'Estatística', s: 'o CV, o espectro, a fase', col: 3, lin: 0, p: 3 } ], setas: [[0, 1], [1, 2], [2, 3]] }, falas: [
      '[0] Quando eu digo que uma simulação convergiu, preciso dizer o quê. Há quatro objetos em cadeia. A trajetória.',
      '[1] O instante em que cada evento é detectado.',
      '[2] A coleção de tempos de residência.',
      '[3] E a estatística final. A convergência de um não garante a do seguinte.' ] },
    { titulo: 'Refinar o passo com o mesmo ruído', selo: 'ilustracao', fonte: ILU, visual: { tipo: 'passos-dt' }, falas: [
      '[0] A convergência forte compara trajetórias. Esta é uma simulação com passo grosso.',
      '[1] Para comparar com o passo fino, os dois precisam usar o mesmo ruído: o sorteio do passo grosso é a soma dos sorteios finos. Assim as curvas ficam próximas.',
      '[2] Usar a mesma semente com passos diferentes não faz isso. Os caminhos saem diferentes, mesmo com estatísticas parecidas.',
      '[2] Histogramas iguais não provam trajetórias próximas. São convergências diferentes.' ] },
    { titulo: 'O que o projeto tem e o que não tem', selo: 'conceito', fonte: 'Entrada 12 do caderno; estado da validação do integrador com parecer humano pendente.', visual: { tipo: 'quadro', titulo: 'Convergência no projeto, hoje', itens: [
        'Validação do integrador em casos lineares, com ruído compartilhado: taxa de erro perto de 1. Parecer humano pendente.',
        'Ela não fala de saídas nem da força cúbica do modelo.',
        'As sensibilidades a Δt e ao limiar mudaram a semente junto: mostram robustez grosseira, não convergência.',
        'Uma validação de convergência para o sistema de dois vales continua por desenhar.' ] }, falas: [
      '[0] O que o projeto tem hoje? Uma validação do integrador em casos lineares, com ruído compartilhado. A taxa de erro ficou perto de 1, e o parecer humano está pendente.',
      '[1] Essa validação não fala de saídas, nem da força cúbica do modelo.',
      '[2] As sensibilidades ao passo de tempo e ao limiar mudaram a semente junto. Elas mostram robustez grosseira, não convergência.',
      '[3] Uma validação de convergência para o sistema de dois vales continua por desenhar.' ] },
    { titulo: 'Qual é a unidade experimental?', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'Inferência com dependência e seleção', itens: [
        'Nas simulações, a unidade é a semente. Nos dados da Terra, existe uma única série.',
        'Janelas vizinhas compartilham quase todos os intervalos: não são medidas independentes.',
        'Em condições pareadas, eu comparo dentro do par e reamostro o par inteiro.',
        'Procurar o mínimo entre muitas tentativas infla a chance de achar algo: com 20 tentativas a 5 por cento, 64 por cento.' ] }, falas: [
      '[0] Agora a inferência. Antes de qualquer barra de erro, eu pergunto qual é a unidade experimental. Nas simulações, é a semente. Nos dados da Terra, existe uma única série.',
      '[1] Janelas vizinhas compartilham quase todos os intervalos. Elas não são medidas independentes.',
      '[2] Quando as condições são pareadas, eu comparo dentro do par e reamostro o par inteiro.',
      '[3] E procurar o mínimo entre muitas tentativas infla a chance de achar algo. Com 20 tentativas independentes, cada uma com 5 por cento de chance, a probabilidade de pelo menos um acerto é 64 por cento.' ] },
    { titulo: 'Quatro fontes de incerteza', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'De onde vem a incerteza', itens: [
        'Discretização: o passo da simulação.', 'Sorteio: quantas sementes foram usadas.', 'Cronologia: qual reconstrução do registro das rochas.', 'Adequação do modelo: se a miniatura é a descrição certa.' ] }, falas: [
      '[0] A incerteza do projeto vem de quatro fontes. A discretização: o passo da simulação.',
      '[1] O sorteio: quantas sementes foram usadas.',
      '[2] A cronologia: qual reconstrução do registro das rochas eu escolhi.',
      '[3] E a adequação do modelo: se a miniatura é a descrição certa. Variar sementes cobre só uma das quatro.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'Rodei a mesma semente com dois passos de tempo e os resultados ficaram parecidos. Isso é convergência?', r: 'Não. Mesma semente com passos diferentes não usa o mesmo ruído. No máximo mostra robustez grosseira. Para convergência de trajetória é preciso somar os sorteios finos para formar o grosso.' }, falas: [
      '[0] Uma pergunta para eu pensar. Rodei a mesma semente com dois passos de tempo e os resultados ficaram parecidos. Isso é convergência?',
      '[1] Não. Mesma semente com passos diferentes não usa o mesmo ruído. No máximo mostra robustez grosseira. Para convergência de trajetória é preciso somar os sorteios finos para formar o grosso.' ] }
  ] });

  G.cap({ id: 'oficio', n: '13', titulo: 'Como a pesquisa é feita', parte: 'Agora · rigor e ofício', entrada: 'Entrada 15', cenas: [
    { titulo: 'Como a pesquisa é feita', selo: 'mapa', visual: { tipo: 'titulo', n: '13', parte: 'Agora', t: 'Como a pesquisa é feita', sub: 'Degraus, cadeia de evidência, pré-registro e portões.' }, falas: [
      'Capítulo 13. Como a pesquisa é feita.',
      'Este capítulo não tem resultado novo. Ele explica as regras que impedem que o meu entusiasmo com um gráfico pule etapas.' ] },
    { titulo: 'Três degraus', selo: 'conceito', visual: { tipo: 'fluxo', titulo: 'Instrumento, modelo, Terra', sub: 'Um resultado vale só no seu degrau.', cols: 3, lins: 1, alt: 170, tam: 19, nos: [
        { t: 'Instrumento', s: 'funciona em sinais artificiais, com resposta conhecida?', col: 0, lin: 0, p: 0 },
        { t: 'Modelo', s: 'o que a simulação mostra, nas condições executadas', col: 1, lin: 0, p: 1 },
        { t: 'Terra', s: 'exige observação e calibração', col: 2, lin: 0, p: 2 } ], setas: [[0, 1], [1, 2]] }, falas: [
      '[0] Todo resultado do projeto mora em um de três degraus. O primeiro é o instrumento: ele funciona em sinais artificiais, em que a resposta certa é conhecida?',
      '[1] O segundo é o modelo: o que a simulação mostra, nas condições executadas.',
      '[2] O terceiro é a Terra, que exige observação e calibração. Um resultado vale só no seu degrau.' ] },
    { titulo: 'A cadeia de evidência', selo: 'conceito', visual: { tipo: 'fluxo', titulo: 'Da pergunta à afirmação', sub: 'Cada elo deixa um arquivo. A seta só anda para a frente.', cols: 4, lins: 2, alt: 110, tam: 19, centro: true, nos: [
        { t: 'Pergunta', col: 0, lin: 0, p: 0 }, { t: 'Hipótese', col: 1, lin: 0, p: 0 }, { t: 'Desenho', col: 2, lin: 0, p: 1 }, { t: 'Código', col: 3, lin: 0, p: 1 },
        { t: 'Execução', col: 0, lin: 1, p: 2 }, { t: 'Arquivos de saída', col: 1, lin: 1, p: 2 }, { t: 'Análise', col: 2, lin: 1, p: 3 }, { t: 'Interpretação', col: 3, lin: 1, p: 3 } ],
        setas: [[0, 1], [1, 2], [2, 3], [3, 4, '', 'trac'], [4, 5], [5, 6], [6, 7]] }, falas: [
      '[0] Cada afirmação percorre uma cadeia. Ela começa na pergunta e na hipótese.',
      '[1] Passa pelo desenho do experimento e pelo código.',
      '[2] Pela execução e pelos arquivos de saída.',
      '[3] E só então pela análise e pela interpretação. Cada elo deixa um arquivo, e a seta só anda para a frente.',
      '[3] Daí vem a regra de citação: um resultado do projeto é um comando, mais os dados, mais o artefato, mais uma nota.' ] },
    { titulo: 'Pré-registro: decidir antes de olhar', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'O que o pré-registro garante', itens: [
        'Os critérios são escritos antes de rodar.', 'Resultado negativo é preservado.', 'Tentativa fora do combinado fica guardada, marcada como tal.', 'Mudou o método? É uma nova versão, e não um ajuste silencioso.' ] }, falas: [
      '[0] O pré-registro é decidir antes de olhar. Os critérios são escritos antes de rodar.',
      '[1] O resultado negativo é preservado.',
      '[2] Uma tentativa fora do combinado fica guardada, marcada como tal.',
      '[3] E se o método mudar, isso é uma nova versão, e não um ajuste silencioso.' ] },
    { titulo: 'Os portões do programa', selo: 'mapa', fonte: 'Portões G0 a G8: `planning/research/programa_experimental_mapa_perguntas_e_gates.md`.', visual: { tipo: 'fluxo', titulo: 'Nove portões, de G0 a G8', cols: 3, lins: 3, tam: 17, nos: [
        { t: 'G0 · Reconciliação', s: 'inventário e diagnóstico', col: 0, lin: 0, p: 0 }, { t: 'G1 · Formação', s: 'conceitos explicáveis; fórmula ligada ao código', col: 1, lin: 0, p: 0 }, { t: 'G2 · Robustez do estimador', s: 'escolhas sensíveis conhecidas', col: 2, lin: 0, p: 0 },
        { t: 'G3 · Desenho congelado', s: 'força, grade, sementes, critérios', col: 0, lin: 1, p: 1 }, { t: 'G4 · Piloto pequeno', s: 'custo e resolução adequados', col: 1, lin: 1, p: 1 }, { t: 'G5 · Resultado', s: 'controles satisfeitos, revisão científica', col: 2, lin: 1, p: 1 },
        { t: 'G6 · Fourier para Lévy', s: 'confirmação explícita do Breno', col: 0, lin: 2, p: 2 }, { t: 'G7 · Lévy sintético', s: 'sorteios e convergência documentados', col: 1, lin: 2, p: 2 }, { t: 'G8 · Entrega', s: 'comando, dados, nota, proveniência', col: 2, lin: 2, p: 2 } ],
        setas: [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8]] }, falas: [
      '[0] O programa do segundo ano avança por portões, os gates. Cada um é uma lista de condições. Os primeiros cuidam de arrumar o repositório, da minha formação e da robustez do estimador.',
      '[1] Depois vêm o desenho congelado, um piloto pequeno e o resultado revisado.',
      '[2] Só então a passagem de Fourier para Lévy, com confirmação explícita do Breno, os testes sintéticos de Lévy e a entrega.' ] },
    { titulo: 'O portão de Fourier', selo: 'mapa', fonte: 'Condições e estados: `' + PROG + '`, atualizado em 25/09/2026. Estados podem ter mudado depois sem registro.',
      visual: { tipo: 'tabela', titulo: 'O portão de Fourier: oito condições', cab: ['#', 'Condição', 'Estado em 25/09/2026'], larg: [0.06, 0.56, 0.38], tam: 16, tudo: true, linhas: [
        ['1', 'Eu explico série, transformada, DFT, FFT, Welch, amplitude, fase e SNR sem confundir', 'pendente: depende de mim'],
        ['2', 'Tabela que liga fórmula e código, preenchida e revisada', 'auditoria inicial feita; revisão pendente'],
        ['3', 'Testes sintéticos passam, com limites registrados', 'validado no escopo planejado'],
        ['4', 'Piloto auditado sem ser promovido', 'revisão do orientador pendente'],
        ['5', 'Métrica principal escolhida', 'pendente, com o Breno'],
        ['6', 'Protocolo de robustez do estimador definido', 'banda física ou em pontos: pendente'],
        ['7', 'Controle sem ruído, grade de σ e critérios pré-especificados', 'rascunho; nada autorizado'],
        ['8', 'Breno confirma que o conjunto basta', 'pendente'] ] }, falas: [
      'O portão que eu estou tentando atravessar é o de Fourier. Ele tem oito condições.',
      'A terceira, os testes do instrumento em sinais sintéticos, está validada no escopo planejado.',
      'A primeira depende só de mim: explicar os conceitos sem confundi-los. O diagnóstico pessoal ainda não foi respondido.',
      'As demais dependem de revisão ou de decisão do Breno.',
      'Enquanto o portão não fecha, eu posso estudar, auditar e desenhar. Não posso rodar varreduras nem afirmar ressonância.' ] },
    { titulo: 'Onde cada coisa vive', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'Pastas e papéis', itens: [
        'docs e outputs: evidência.', 'context: resumo do estado do projeto.', 'planning e writing: plano e comunicação. Não são evidência.', 'O envio de material ao Breno é sempre manual, feito por mim.' ] }, falas: [
      '[0] Por fim, onde cada coisa vive no repositório. As pastas docs e outputs guardam a evidência.',
      '[1] A pasta context resume o estado do projeto.',
      '[2] As pastas planning e writing guardam plano e comunicação. Elas não são evidência, e este guia também não é.',
      '[3] E o envio de material ao Breno é sempre manual, feito por mim.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'Um teste passou em sinais sintéticos. O que isso me autoriza a dizer?', r: 'Que o instrumento mede certo quando a resposta é conhecida. Não diz nada sobre o modelo, e muito menos sobre a Terra. Um resultado vale só no seu degrau.' }, falas: [
      '[0] Uma pergunta para eu pensar. Um teste passou em sinais sintéticos. O que isso me autoriza a dizer?',
      '[1] Que o instrumento mede certo quando a resposta é conhecida. Não diz nada sobre o modelo, e muito menos sobre a Terra. Um resultado vale só no seu degrau.' ] }
  ] });

  G.cap({ id: 'fim', n: '14', titulo: 'Onde estou e o possível fim', parte: 'Possível fim', entrada: 'apresentação e Entrada 15', cenas: [
    { titulo: 'Onde estou e o possível fim', selo: 'mapa', visual: { tipo: 'titulo', n: '14', parte: 'Possível fim', t: 'Onde estou e o possível fim', sub: 'O estado registrado, o caminho combinado e o que eu faço em seguida.' }, falas: [
      'Capítulo 14. Onde estou e o possível fim.',
      'Daqui em diante o guia descreve intenção, e não resultado.' ] },
    { titulo: 'Onde eu estou', selo: 'mapa', fonte: 'Etapas e estados: `' + PROG + '` (25/09/2026). Complementos em `docs/m01_math_review_2026-11-12/README.md` e `docs/stable_exit_reference_2026-12-03/README.md`.',
      visual: { tipo: 'fluxo', titulo: 'O programa do segundo ano', cols: 2, lins: 4, legenda: true, tam: 17, nos: [
        { t: '0A · Arrumar a casa', s: 'concluída tecnicamente', col: 0, lin: 0, p: 0, e: 'feito' }, { t: '0B · Meu diagnóstico de Fourier', s: 'pendente: depende só de mim', col: 1, lin: 0, p: 1, e: 'andamento', aqui: true },
        { t: '1 · Formação e instrumento', s: 'instrumento validado; meu domínio, pendente', col: 0, lin: 1, p: 1, e: 'andamento' }, { t: '2 · Auditoria do piloto', s: 'decisões de banda e de métrica com o Breno', col: 1, lin: 1, p: 2, e: 'planejado' },
        { t: '3 · Pré-registro de ressonância', s: 'rascunho com campos pendentes', col: 0, lin: 2, p: 2, e: 'andamento' }, { t: '4 · Experimento gaussiano', s: 'não iniciado', col: 1, lin: 2, p: 3, e: 'planejado' },
        { t: '5 · Ruído de Lévy', s: 'só depois do portão de Fourier', col: 0, lin: 3, p: 3, e: 'planejado' }, { t: '6 · Comparação e comunicação', s: 'futura', col: 1, lin: 3, p: 3, e: 'planejado' } ],
        setas: [[0, 1], [2, 3], [4, 5], [6, 7]] }, falas: [
      '[0] O programa de setembro separou a preparação técnica da minha formação. As revisões de novembro e dezembro acrescentaram material de estudo.',
      '[1] O que falta nesta etapa é meu: responder ao diagnóstico pessoal de Fourier e dominar o assunto.',
      '[2] Depois vêm a auditoria do piloto, com as decisões do Breno, e o pré-registro do teste de ressonância, que hoje é um rascunho.',
      '[3] Continuam pendentes a curva de resposta ao ruído, a aplicação de saltos ao sistema biestável e a comparação final.' ] },
    { titulo: 'O caminho combinado', selo: 'planejado', fonte: 'Leitura minha de `' + PROG + '` e `context/14_second_year_cycle.md`. Os critérios do teste ainda não foram aprovados.',
      visual: { tipo: 'fluxo', titulo: 'O que pode vir a ser o fim', sub: 'Tudo isto vem depois do portão de Fourier fechado, com a confirmação do Breno.', cols: 3, lins: 5, alt: 76, tam: 17, centro: true, nos: [
        { t: 'Experimento gaussiano', s: 'variar o ruído e medir como a resposta muda', col: 1, lin: 0, p: 0 },
        { t: 'Os critérios escritos antes foram cumpridos?', col: 1, lin: 1, p: 1, forma: 'losango', w: 0.9 },
        { t: 'Sim', s: 'base para falar em ressonância, no modelo', col: 0, lin: 2, p: 2 },
        { t: 'Não', s: 'resultado negativo registrado', col: 2, lin: 2, p: 2 },
        { t: 'Ruído de Lévy', s: 'o que os saltos acrescentam?', col: 1, lin: 3, p: 3 },
        { t: 'Relatório final e artigo', col: 1, lin: 4, p: 3 } ],
        setas: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]] }, falas: [
      '[0] Este é o caminho combinado. Com o portão de Fourier fechado, vem o experimento com ruído gaussiano: medir como a resposta muda quando o ruído varia.',
      '[1] A pergunta será respondida por critérios escritos antes de rodar.',
      '[2] Se forem cumpridos, haverá base para falar em ressonância estocástica, no modelo. Se não forem, o resultado negativo entra no relatório com o mesmo peso.',
      '[3] Nos dois casos, o passo seguinte é o ruído de Lévy. E, por fim, o relatório final e o artigo.' ] },
    { titulo: 'Dois tipos de acaso', selo: 'ilustracao', fonte: 'Ilustração genérica. Ver a nota de estudo `docs/levy_gao_methodological_note_2026-11-17.md`. Não há aqui simulação biestável validada com saltos.', visual: { tipo: 'levy' }, falas: [
      '[0] A equação usada até aqui é movida por um movimento browniano. A trajetória contínua pode mudar depressa sem saltar.',
      '[1] A alternativa estável com saltos admite, de vez em quando, um salto grande. A pergunta registrada é o que isso acrescenta, e se dá para simular de forma reprodutível.',
      '[1] Já existem notas matemáticas de referência. A extensão biestável ainda está em aberto. O caminho combinado começa pela leitura do capítulo 7 do livro de Duan e por testes dos sorteios em casos sintéticos.' ] },
    { titulo: 'Perguntas que podem mudar o fim', selo: 'planejado', fonte: 'Perguntas em aberto: `context/10_open_questions.md`.', visual: { tipo: 'tabela', titulo: 'Quatro perguntas de fundo, sem data', cab: ['Pergunta em aberto', 'O que a fecharia'], larg: [0.5, 0.5], tam: 19, linhas: [
        ['O sinal de 160 Ma pode ser tratado como fechado?', 'Uma nota de comparação defendida, em nível de projeto.'],
        ['O que mostrar além do CV?', 'Uma comparação das distribuições inteiras de intervalos.'],
        ['Como ajustar H1 aos dados de forma controlada?', 'Um desenho de calibração escrito antes de novas execuções.'],
        ['O que seria o empurrão de H1 na Terra?', 'Uma nota de mecanismo ancorada na literatura.'] ] }, falas: [
      '[0] Quatro perguntas de fundo podem mudar esse final. A primeira: o sinal de 160 Ma pode ser tratado como fechado? Só com uma nota de comparação defendida.',
      '[1] A segunda: o que mostrar além do CV? Uma comparação das distribuições inteiras de intervalos.',
      '[2] A terceira: como ajustar H1 aos dados de forma controlada? Com um desenho de calibração escrito antes de novas execuções.',
      '[3] A quarta: o que seria o empurrão de H1 na Terra? Isso pede uma nota de mecanismo ancorada na literatura.' ] },
    { titulo: 'O final que o projeto mira', selo: 'planejado', fonte: 'Alvo de entrega: `context/01_project_overview.md`.', visual: { tipo: 'quadro', titulo: 'O que o projeto mira e o que não promete', itens: [
        'Mira: mostrar que a família clássica não basta para o regime organizado, dentro do que foi testado.',
        'E que H1 é um candidato numericamente forte, com apoio parcial nos dados da Terra.',
        { t: 'Não promete: dizer que H1 é o mecanismo que age na Terra.', cor: 'rosa' } ] }, falas: [
      '[0] O final que o projeto mira é um relatório com qualidade de artigo. Ele deve mostrar que a família clássica não basta para o regime organizado, dentro do que foi testado.',
      '[1] E que H1 é um candidato numericamente forte, com apoio parcial nos dados da Terra.',
      '[2] O que o projeto não promete é dizer que H1 é o mecanismo que age na Terra.' ] },
    { titulo: 'Meus próximos passos', selo: 'planejado', fonte: 'Ações humanas registradas: `' + PROG + '`; relatório em `entregas/2026-10-05/`.', visual: { tipo: 'quadro', titulo: 'O que depende só de mim, na ordem', itens: [
        'Responder ao diagnóstico pessoal de Fourier, sem consultar nada.',
        'Estudar, nos capítulos 9, 10 e 11, só os pontos fracos que o diagnóstico apontar.',
        'Revisar a tabela que liga cada fórmula ao código.',
        'Revisar e enviar eu mesmo ao Breno o relatório preparado em 5 de outubro.',
        'Anotar a resposta dele com as palavras dele, separadas da minha interpretação.' ] }, falas: [
      '[0] Para fechar, os meus próximos passos, na ordem. Responder ao diagnóstico pessoal de Fourier, sem consultar nada.',
      '[1] Estudar, nos capítulos 9, 10 e 11, só os pontos fracos que o diagnóstico apontar.',
      '[2] Revisar a tabela que liga cada fórmula ao código.',
      '[3] Revisar e enviar eu mesmo ao Breno o relatório preparado em 5 de outubro.',
      '[4] E anotar a resposta dele com as palavras dele, separadas da minha interpretação.' ] },
    { titulo: 'A fronteira, mais uma vez', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'O que eu preciso saber de cor', tudo: true, tam: 23, itens: [
        'H0 fechado como referência clássica, na grade testada.', 'H1 numericamente forte.', 'Apoio observacional parcial.', 'A questão de 160 Ma em aberto.', 'Resposta na frequência imposta não é ressonância estocástica.' ],
        nota: 'Este guia é rascunho escrito com IA em meu nome. Só passa a ser meu quando eu conferir cada capítulo contra o caderno e o repositório.' }, falas: [
      'E a fronteira, mais uma vez, porque é ela que eu preciso saber de cor.',
      'H0 fechado como referência clássica, na grade testada. H1 numericamente forte. Apoio observacional parcial. A questão de 160 Ma em aberto.',
      'E resposta na frequência imposta não é ressonância estocástica.',
      'Este guia é um rascunho escrito com inteligência artificial em meu nome. Ele só passa a ser meu quando eu conferir cada capítulo contra o caderno e contra o repositório.' ] }
  ] });
})();
