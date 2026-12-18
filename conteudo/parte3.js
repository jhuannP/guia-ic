/* Guia narrado da IC — capítulos 7 a 10: o envelope H0 × H1, a comparação com a Terra, Fourier e o espectro. */
(function () {
  'use strict';
  var G = window.GUIA, ILU = 'Ilustração didática: simulação feita aqui no navegador, não é saída do código do projeto.';
  var ENV = 'outputs/h0-h1-envelope/2026-06-09_094218_549_article/data/';

  G.cap({ id: 'envelope', n: '7', titulo: 'H0 contra H1: o envelope', parte: 'Meio · H0, H1 e a Terra', entrada: 'Entrada 8', cenas: [
    { titulo: 'H0 contra H1: o envelope', selo: 'mapa', visual: { tipo: 'titulo', n: '7', parte: 'Meio', t: 'H0 contra H1: o envelope', sub: 'O resultado central do primeiro ano, aceito em 9 de junho de 2026.' }, falas: [
      'Capítulo 7. H0 contra H1.',
      'É neste capítulo e no próximo que mora a fronteira científica do projeto, a que eu preciso saber de cor antes de escrever qualquer frase de relatório.' ] },
    { titulo: 'Uma comparação justa', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'As regras da comparação', itens: [
        'Mesma paisagem de base, mesmo integrador, mesmo detector, mesma régua.',
        'H0 preserva a simetria e H1 inclui uma força aditiva. Os parâmetros variam dentro de cada grade.',
        'Um ponto é uma combinação de parâmetros. Uma varredura percorre muitos pontos. Um conjunto repete o mesmo ponto com sementes diferentes.',
        'O envelope é uma varredura: 412 pontos, um sorteio para cada.' ] }, falas: [
      '[0] Para a comparação ser justa, as duas famílias usam a mesma paisagem de base, o mesmo integrador, o mesmo detector e a mesma régua.',
      '[1] Em H0 a força preserva a simetria. Em H1 há um empurrão aditivo. Cada grade explora seus parâmetros.',
      '[2] Três palavras que eu não posso misturar. Um ponto é uma combinação de parâmetros. Uma varredura percorre muitos pontos. Um conjunto repete o mesmo ponto com sementes diferentes.',
      '[3] O envelope é uma varredura: 412 pontos, com um sorteio para cada.' ] },
    { titulo: 'O empurrão organiza os pulos', selo: 'ilustracao', fonte: ILU + ' Parâmetros escolhidos para a ilustração: σ = 0,35, amplitude 0,30, período 200.',
      visual: { tipo: 'pocos', titulo: 'Sem empurrão e com empurrão', sigma: 0.35, A: 0.3, T: 200, meioPeriodo: true, hmax: 500, janela: 1400, passos: [
        { modo: 'estatico', zera: true, nota: 'Sem empurrão: pulos em horas quaisquer.' }, { modo: 'aditiva', A: 0.3, T: 200, zera: true, nota: 'Com empurrão periódico: os pulos acompanham o compasso.' } ] }, falas: [
      '[0] Antes dos números, o efeito visto ao vivo. Primeiro a miniatura clássica: os pulos acontecem em horas quaisquer, e o CV fica perto de 1.',
      '[1] Agora eu ligo o empurrão periódico. A paisagem balança como uma gangorra, e a linha laranja mostra o compasso.',
      '[1] Os pulos passam a acontecer perto do momento em que o empurrão ajuda. O CV cai.',
      '[1] No histograma, as durações se juntam perto de meio período do compasso.' ] },
    { titulo: 'O envelope aceito', selo: 'evidencia', fonte: 'Evidência do projeto: `' + ENV + 'envelope_scan.csv` e `' + ENV + 'gts2020_windowed_cv_targets.csv`. Cada ponto é uma linha do arquivo.', visual: { tipo: 'envelope' }, falas: [
      '[0] Agora os números do projeto. Cada ponto azul é uma combinação de parâmetros da família clássica: 152 ao todo.',
      '[0] Todos ficam perto ou acima da linha do acaso puro. O menor CV foi 0,90.',
      '[1] Cada ponto laranja é uma combinação com empurrão: 260 ao todo. Eles se espalham para baixo, até 0,19.',
      '[2] O projeto adota 0,70 como limiar de organização forte. Nenhuma combinação de H0 fica abaixo dele. Em H1, são 154.',
      '[3] À direita entram os seis alvos medidos nas rochas. Eu volto a eles no próximo capítulo.' ] },
    { titulo: 'Onde a organização aparece', selo: 'evidencia', fonte: 'Evidência do projeto: `' + ENV + 'h0_symmetric_cv_matrix.csv` e `' + ENV + 'h1_additive_cv_matrix.csv`.', visual: { tipo: 'calor' }, falas: [
      '[0] Estes mapas mostram onde a organização aparece. Cada quadrado é uma simulação, com um período e uma amplitude do compasso.',
      '[0] Na modulação simétrica, da família H0, o mapa inteiro fica claro: CV perto de 1 em todo lugar.',
      '[1] Na força aditiva, da família H1, aparece uma região extensa de roxo forte. A organização cresce com a amplitude do empurrão.',
      '[1] Ou seja: o regime organizado é propriedade de uma faixa de parâmetros, e não de um ponto isolado.' ] },
    { titulo: 'Ler o envelope com cuidado', selo: 'conceito', fonte: 'Contagens de intervalos e frase permitida: Entrada 8 do caderno e `context/02_scientific_status.md`.', visual: { tipo: 'quadro', titulo: 'O que o envelope sustenta', itens: [
        'Ele vale para a grade testada. Não esgota todas as formas possíveis de H0.',
        'Cada ponto é um sorteio só: as bordas não são limites estatísticos.',
        'O ponto de menor CV de H0 tem apenas 4 intervalos. O de H1 tem 1.163.',
        'Frase permitida: na grade testada e segundo o CV, H0 não produziu regimes fortemente organizados, e H1 produziu.' ] }, falas: [
      '[0] Quatro cuidados na leitura. O envelope vale para a grade testada. Ele não esgota todas as formas possíveis de H0.',
      '[1] Cada ponto é um sorteio só. As bordas da nuvem não são limites estatísticos.',
      '[2] O ponto de menor CV de H0 tem apenas 4 intervalos. O de H1 tem mais de mil.',
      '[3] A frase que o projeto permite é esta: na grade testada e segundo o CV, H0 não produziu regimes fortemente organizados, e H1 produziu.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'O envelope prova que nenhum modelo clássico consegue organizar as inversões?', r: 'Não. Ele mostra que, nas 152 combinações testadas, nenhuma ficou abaixo de 0,70. Por isso a frase correta é: H0 fechado como referência clássica, na grade testada.' }, falas: [
      '[0] Uma pergunta para eu pensar. O envelope prova que nenhum modelo clássico consegue organizar as inversões?',
      '[1] Não. Ele mostra que, nas 152 combinações testadas, nenhuma ficou abaixo de 0,70. Por isso a frase correta é: H0 fechado como referência clássica, na grade testada.' ] }
  ] });

  G.cap({ id: 'terra', n: '8', titulo: 'A comparação com a Terra', parte: 'Meio · H0, H1 e a Terra', entrada: 'Entradas 8 e 13', cenas: [
    { titulo: 'A comparação com a Terra', selo: 'mapa', visual: { tipo: 'titulo', n: '8', parte: 'Meio', t: 'A comparação com a Terra', sub: 'Seis alvos medidos nas rochas, e por que o apoio é só parcial.' }, falas: [
      'Capítulo 8. A comparação com a Terra.',
      'Aqui o projeto encosta nos dados observados. É também onde é mais fácil eu dizer mais do que a evidência permite.' ] },
    { titulo: 'O lado observado', selo: 'evidencia', fonte: 'Figura do projeto: `writing/article/figures/gts2020_reconstructed_series.png`, reconstruída das Tabelas 5.3 e 5.4 do GTS2020.',
      visual: { tipo: 'figura', src: '../article/figures/gts2020_reconstructed_series.png', titulo: 'A reconstrução GTS2020', focos: [null, [0, 0, 1, 0.47], [0, 0.48, 1, 0.52]],
        notas: ['Em cima, a polaridade ao longo do tempo. Embaixo, a duração de cada intervalo. O passado mais distante fica à esquerda.', 'Azul: polaridade normal. Vermelho: reversa. Faixa amarela: a janela de 155 a 165 Ma. Faixa cinza: o supercron.', 'Duração de cada intervalo, em escala logarítmica. Na faixa amarela, os intervalos são curtos e parecidos.'] }, falas: [
      '[0] Do lado observado, o alvo preferido do projeto é a reconstrução GTS2020, de zero a 170 Ma.',
      '[1] Em cima, a sucessão de intervalos normais e reversos. A faixa amarela é a janela de 155 a 165 Ma.',
      '[2] Embaixo, a duração de cada intervalo. Nessa janela, os intervalos são curtos e parecidos entre si.' ] },
    { titulo: 'Os seis alvos', selo: 'evidencia', fonte: 'Evidência do projeto: `' + ENV + 'gts2020_windowed_cv_targets.csv`.', visual: { tipo: 'envelope' }, falas: [
      '[3] O projeto mediu o CV em janelas de 20, 30 e 40 intervalos nessa região. São seis alvos.',
      '[3] As janelas mais próximas de 160 Ma dão CV entre 0,59 e 0,72.',
      '[3] Os menores valores dentro da faixa, por volta de 164 Ma, ficam entre 0,36 e 0,46.',
      '[3] Todos caem abaixo do mínimo da família clássica e dentro da faixa que H1 alcança.' ] },
    { titulo: 'O efeito de escolher o mínimo', selo: 'ilustracao', fonte: 'Ilustração: série de acaso puro sorteada aqui. Não é dado nem resultado do projeto.', visual: { tipo: 'janelas', w: 20 }, falas: [
      '[0] Por que isso é só apoio parcial? Primeiro motivo: o efeito de escolher. Esta é uma série de puro acaso, sem nenhum mecanismo organizador.',
      '[0] Uma janela de 20 intervalos desliza por ela, e o CV de cada janela oscila bastante em torno de 1.',
      '[1] Se eu procurar a menor janela, encontro um CV bem abaixo de 1. Mesmo no acaso puro.',
      '[2] Então colocar um mínimo escolhido ao lado do CV de uma simulação inteira descreve. Não testa.' ] },
    { titulo: 'Por que o apoio é parcial', selo: 'conceito', fonte: 'Estado dos candidatos e das cronologias: `context/02_scientific_status.md`.', visual: { tipo: 'quadro', titulo: 'Cinco razões para a palavra “parcial”', tam: 20, itens: [
        'A comparação é local contra global, com busca de mínimo e janelas que se sobrepõem.',
        'Na faixa de 155 a 165 Ma cabem só de 3 a 5 janelas independentes.',
        'O resultado depende da cronologia: o candidato voltado ao GTS2020 não se alinha com a checagem GTS2012 e varia com a semente.',
        'A escala de tempo do modelo não está calibrada em anos.',
        'Ninguém identificou o que seria, na Terra, o empurrão de H1.' ] }, falas: [
      '[0] Juntando tudo, são cinco razões. A comparação é local contra global, com busca de mínimo e janelas que se sobrepõem.',
      '[1] Na faixa de 155 a 165 Ma cabem só de 3 a 5 janelas independentes.',
      '[2] O resultado depende da cronologia. O candidato do projeto voltado ao GTS2020 não se alinha com a checagem feita com o GTS2012, e varia com a semente.',
      '[3] A escala de tempo do modelo não está calibrada em anos.',
      '[4] E ninguém identificou o que seria, dentro da Terra, o empurrão de H1.' ] },
    { titulo: 'A fronteira que sai daqui', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'As quatro linhas da fronteira', tam: 24, itens: [
        'H0 fechado como referência clássica, na grade testada.', 'H1 numericamente forte.', 'Apoio observacional parcial.', 'A questão de 160 Ma em aberto.' ] }, falas: [
      '[0] A fronteira que sai deste capítulo tem quatro linhas. H0 fechado como referência clássica, na grade testada.',
      '[1] H1 numericamente forte.',
      '[2] Apoio observacional parcial.',
      '[3] E a questão de 160 Ma em aberto.',
      '[3] Uma comparação de verdade exigiria uma distribuição de referência com a mesma janela, a mesma seleção e a mesma contagem de eventos. Isso ainda não existe no projeto.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'Os seis alvos das rochas caem na faixa de H1. Isso valida H1?', r: 'Não. É uma compatibilidade descritiva: os alvos são valores de janelas curtas, alguns escolhidos como mínimos; a cronologia tem incerteza; e o empurrão de H1 não tem identificação física.' }, falas: [
      '[0] Uma pergunta para eu pensar. Os seis alvos das rochas caem na faixa de H1. Isso valida H1?',
      '[1] Não. É uma compatibilidade descritiva. Os alvos são valores de janelas curtas, alguns escolhidos como mínimos. A cronologia tem incerteza. E o empurrão de H1 não tem identificação física.' ] }
  ] });

  G.cap({ id: 'fourier', n: '9', titulo: 'Fourier do zero', parte: 'Agora · frequências e fases', entrada: 'Entrada 9', cenas: [
    { titulo: 'Fourier do zero', selo: 'mapa', visual: { tipo: 'titulo', n: '9', parte: 'Agora', t: 'Fourier do zero', sub: 'Amplitude e fase: os dois números que descrevem um ritmo.' }, falas: [
      'Capítulo 9. Fourier do zero.',
      'Aqui começa o trabalho do segundo ano. É a etapa em que eu estou agora.' ] },
    { titulo: 'Por que Fourier agora', selo: 'conceito', fonte: 'Decisão de sequência: `context/14_second_year_cycle.md` e `context/11_decision_log.md` (21/08/2026).', visual: { tipo: 'quadro', titulo: 'Fourier primeiro, Lévy depois', itens: [
        'Decisão tomada com o Breno em 21 de agosto de 2026.',
        'Se H1 organiza os intervalos por causa de um empurrão com período, deve dar para encontrar esse período na resposta.',
        'Para isso eu preciso de uma ferramenta que diga quanto de cada ritmo existe em um sinal.' ] }, falas: [
      '[0] Em 21 de agosto de 2026, o Breno definiu a sequência para esta etapa. Fourier primeiro, ruído de Lévy depois.',
      '[1] A lógica é simples. Se H1 organiza os intervalos por causa de um empurrão com período, deve dar para encontrar esse período na resposta da miniatura.',
      '[2] Para isso eu preciso de uma ferramenta que diga quanto de cada ritmo existe em um sinal.' ] },
    { titulo: 'Todo sinal é uma soma de ondas', selo: 'ilustracao', fonte: 'Ilustração com três ondas escolhidas para o desenho.', visual: { tipo: 'ondas' }, falas: [
      '[0] A ideia de Fourier: todo sinal pode ser escrito como uma soma de ondas simples. Começo com uma.',
      '[1] Somo uma segunda, mais rápida e menor.',
      '[2] E uma terceira. A soma já parece complicada, mas é feita só desses três ingredientes.',
      '[3] Fazer a análise de Fourier é o caminho inverso: partir do sinal e descobrir a receita. O gráfico da receita se chama espectro.' ] },
    { titulo: 'Amplitude e fase', selo: 'ilustracao', fonte: 'Ilustração.', visual: { tipo: 'fasor' }, falas: [
      '[0] Uma oscilação de frequência conhecida é descrita por um vetor que gira. A sombra dele desenha a onda.',
      '[1] O tamanho do vetor é a amplitude.',
      '[2] E o ângulo entre ele e o compasso é a fase: o quanto a resposta está atrasada em relação à força.',
      '[2] Amplitude e fase. Eram esses os dois números que eu procurava.' ] },
    { titulo: 'Como pesar um ritmo dentro do ruído', selo: 'ilustracao', fonte: 'Ilustração: sinal sintético gerado aqui, com amplitude 0,80 e fase 1,00 escondidas no ruído.', visual: { tipo: 'projecao' }, falas: [
      '[0] Como eu extraio esses dois números de um sinal com ruído? Aqui há um ritmo escondido.',
      '[1] Multiplico o sinal por um cosseno de teste, na frequência que eu quero, e tiro a média em ciclos inteiros. O que não tem aquele ritmo se cancela.',
      '[2] Repito com o seno. Fico com dois números: a e b.',
      '[3] Juntos, eles formam um vetor. O comprimento é a amplitude e o ângulo é a fase. Os valores recuperados ficam perto dos que eu escondi.' ] },
    { titulo: 'Quatro nomes que eu não posso confundir', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'Série, transformada, DFT e FFT', tam: 20, itens: [
        'Série de Fourier: para sinais periódicos.',
        'Transformada de Fourier: para sinais contínuos de duração qualquer.',
        'DFT: a versão para uma lista finita de amostras, que é o que o computador tem.',
        'FFT: só um algoritmo rápido para calcular a DFT.',
        'Resolução em frequência: 1 dividido pela duração do registro. Frequência máxima visível: metade da taxa de amostragem.' ] }, falas: [
      '[0] Quatro nomes que eu não posso confundir. A série de Fourier vale para sinais periódicos.',
      '[1] A transformada de Fourier vale para sinais contínuos de duração qualquer.',
      '[2] A DFT é a versão para uma lista finita de amostras, que é o que o computador tem.',
      '[3] E a FFT é só um algoritmo rápido para calcular a DFT.',
      '[4] Dois limites práticos. A resolução em frequência é 1 dividido pela duração do registro. E a frequência máxima visível é metade da taxa de amostragem.' ] },
    { titulo: 'Cuidados que o projeto já aprendeu', selo: 'conceito', fonte: 'Entrada 9 do caderno e `planning/research/fourier_auditoria_formula_codigo.md`.', visual: { tipo: 'quadro', titulo: 'Onde é fácil eu me enganar', itens: [
        'Fora de ciclos inteiros, a média não cancela tudo: sobra vazamento.',
        'Se eu zerar o relógio no meio da análise, a fase gira. O atraso só se preserva se a fase da força girar junto.',
        'Entre sementes, eu faço a média dos vetores, não dos tamanhos.',
        'A fase de um vetor quase nulo não significa nada.' ] }, falas: [
      '[0] Quatro pontos em que é fácil eu me enganar. Fora de ciclos inteiros, a média não cancela tudo: sobra vazamento.',
      '[1] Se eu zerar o relógio no meio da análise, a fase gira. O atraso só se preserva se a fase da força girar junto.',
      '[2] Entre sementes, eu faço a média dos vetores, e não dos tamanhos.',
      '[3] E a fase de um vetor quase nulo não significa nada.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'Qual é a diferença entre DFT e FFT?', r: 'A DFT é o objeto matemático: a decomposição de uma lista finita de amostras. A FFT é só um algoritmo rápido para calculá-la. O resultado é o mesmo.' }, falas: [
      '[0] Uma pergunta para eu pensar. Qual é a diferença entre DFT e FFT?',
      '[1] A DFT é o objeto matemático: a decomposição de uma lista finita de amostras. A FFT é só um algoritmo rápido para calculá-la. O resultado é o mesmo.' ] }
  ] });

  G.cap({ id: 'espectro', n: '10', titulo: 'Espectro de potência e o piloto', parte: 'Agora · frequências e fases', entrada: 'Entrada 10', cenas: [
    { titulo: 'Espectro de potência e o piloto', selo: 'mapa', visual: { tipo: 'titulo', n: '10', parte: 'Agora', t: 'Espectro de potência e o piloto', sub: 'Welch, relação sinal-ruído e o que o piloto espectral de agosto mostra e não mostra.' }, falas: [
      'Capítulo 10. Espectro de potência e o piloto.',
      'O portão de Fourier pede que eu explique o método de Welch e a relação sinal-ruído sem confundi-los com os conceitos do capítulo anterior.' ] },
    { titulo: 'O método de Welch', selo: 'ilustracao', fonte: 'Ilustração: sinal sintético gerado aqui. Não é a trajetória do projeto.', visual: { tipo: 'welch' }, falas: [
      '[0] Potência é a média do quadrado do sinal. O espectro de potência diz como essa potência se reparte entre as frequências.',
      '[0] O espectro calculado de um registro só é muito irregular, e alongar o registro não resolve.',
      '[1] O método de Welch fatia o registro em segmentos que se sobrepõem. Cada fatia é multiplicada por uma janela que suaviza as pontas.',
      '[2] O espectro de cada fatia, sozinho, é ruidoso.',
      '[3] Tirando a média de todas as fatias, o ruído se acalma, e o pico do ritmo escondido aparece.',
      '[3] Há um preço. Fatias mais longas enxergam frequências mais finas, mas sobram menos fatias para a média.' ] },
    { titulo: 'A relação sinal-ruído', selo: 'ilustracao', fonte: 'Ilustração. No projeto: alvo em ±2 pontos de frequência e fundo mediano entre 4 e 12 pontos de distância (Entrada 10 do caderno).', visual: { tipo: 'welch' }, falas: [
      '[4] Para dizer se o pico é grande, o projeto usa a relação sinal-ruído, a SNR, medida em decibéis.',
      '[4] O alvo é uma faixa estreita em torno da frequência do compasso. O fundo é a mediana de duas faixas vizinhas.',
      '[4] Em decibéis, 3 dB é mais ou menos o dobro, e 10 dB é dez vezes.',
      '[4] Um detalhe importante: quando eu mudo o tamanho da fatia, a faixa contada em número de pontos muda de largura física. Essa escolha ainda está pendente com o Breno.' ] },
    { titulo: 'O piloto espectral de agosto', selo: 'evidencia', fonte: 'Figura do projeto: `outputs/h1-spectral/2026-08-20_144520_440_pilot/figures/spectra_comparison.png`. Estado: piloto, aguardando revisão do orientador.',
      visual: { tipo: 'figura', src: '../../outputs/h1-spectral/2026-08-20_144520_440_pilot/figures/spectra_comparison.png', titulo: 'Piloto espectral de H1 (20/08/2026)',
        notas: ['Cinza: dois controles sem empurrão. Laranja e azul-escuro: duas condições com empurrão. Ruído fixo, σ = 0,35; dez sementes pareadas.'] }, falas: [
      '[0] Este é o piloto espectral do projeto, de agosto de 2026. O ruído é fixo, com sigma igual a 0,35, e há dez sementes pareadas.',
      '[0] As curvas cinzas são controles sem empurrão. As coloridas têm o empurrão e mostram um pico na frequência dele.',
      '[0] A condição candidata ficou, em média, 11 dB acima do seu controle. O controle forte, 22 dB.',
      '[0] O estado desse resultado é: piloto, aguardando revisão do orientador.' ] },
    { titulo: 'O teste de robustez', selo: 'evidencia', fonte: 'Evidência do projeto: `docs/h1_spectral_estimator_robustness_smoke_2026-09-25.md`.', visual: { tipo: 'quadro', titulo: 'O estimador aguenta mudanças de análise?', itens: [
        'Uma semente, nove variantes de análise: a detecção foi positiva em todas.',
        'Mas a magnitude variou 8,5 dB entre variantes, acima do limite de 3 dB escrito antes.',
        'Com banda física fixa, a variação cai para 0,3 dB.',
        'Resultado técnico misto: 20 de 21 critérios. Vale para esse controle e essa semente.' ] }, falas: [
      '[0] Em setembro, o projeto testou se o estimador aguenta mudanças na análise. Com uma semente e nove variantes, a detecção foi positiva em todas.',
      '[1] Mas a magnitude variou 8,5 dB entre as variantes, acima do limite de 3 dB que tinha sido escrito antes.',
      '[2] Com banda física fixa, a variação cai para 0,3 dB.',
      '[3] O resultado técnico é misto: 20 de 21 critérios. E vale só para aquele controle e aquela semente.' ] },
    { titulo: 'O que o piloto não mostra', selo: 'conceito', visual: { tipo: 'quadro', titulo: 'Três avisos', itens: [
        { t: 'Ele mostra resposta na frequência que eu mesmo impus. Só isso.', cor: 'rosa' },
        { t: 'Um pico na posição pode vir de oscilação dentro de um vale, sem nenhuma inversão.', cor: 'rosa' },
        { t: 'Ele usa um único nível de ruído. Ressonância estocástica exige variar o ruído.', cor: 'rosa' } ] }, falas: [
      '[0] Três avisos que eu carrego. O piloto mostra resposta na frequência que eu mesmo impus. Só isso.',
      '[1] Um pico no espectro da posição pode vir de oscilação dentro de um vale, sem nenhuma inversão.',
      '[2] E o piloto usa um único nível de ruído. Falar em ressonância estocástica exige variar o ruído.' ] },
    { titulo: 'Eu me testo', selo: 'conceito', visual: { tipo: 'pergunta', q: 'O piloto mostra um pico de 11 dB na frequência do empurrão. Posso chamar isso de ressonância estocástica?', r: 'Não. É resposta forçada: o sistema responde no ritmo que eu impus. Ressonância estocástica exigiria mostrar que a resposta passa por um máximo quando o ruído varia, com controles definidos antes.' }, falas: [
      '[0] Uma pergunta para eu pensar. O piloto mostra um pico de 11 dB na frequência do empurrão. Posso chamar isso de ressonância estocástica?',
      '[1] Não. É resposta forçada: o sistema responde no ritmo que eu impus. Ressonância estocástica exigiria mostrar que a resposta passa por um máximo quando o ruído varia, com controles definidos antes.' ] }
  ] });
})();
