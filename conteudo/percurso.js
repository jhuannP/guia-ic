// Cada linha falada liga uma passagem, uma cena (com passo opcional) e suas fontes.
// Os números no fim de cada título agrupam as seções do caderno local.
(() => {
  const G=window.GUIA;
  let cap, grupo;
  function capitulo(nome,titulo,pergunta,resposta){
    cap={nome,titulo,pergunta,resposta,trechos:[],grupos:[]};
    G.cap(cap);
  }
  function parte(titulo,...faixas){
    const leituras=[];
    for(const faixa of faixas){
      const [livro,inicio,fim]=faixa.split('.').map(Number);
      for(let i=inicio;i<=fim;i++)leituras.push(livro+'.'+i);
    }
    grupo={titulo,leituras,inicio:cap.trechos.length};
    cap.grupos.push(grupo);
  }
  // Ano da pesquisa de cada trecho: 1 = conteúdo do relatório entregue em junho de 2026;
  // 2 = o que veio depois (segundo ano). ano(n) vale para as falas seguintes.
  let anoAtual=1;
  const ano=n=>{anoAtual=n};
  function fala(cena,refs,texto,formula=''){
    const [tipo,p='0']=cena.split(':');
    cap.trechos.push({grupo,tipo,passo:Number(p),refs:refs.split(' '),texto,formula,ano:anoAtual});
  }
  // Trecho novo, só em texto: entra sem narração e o player o pula até o áudio ser gerado.
  function nova(cena,refs,texto,formula=''){
    fala(cena,refs,texto,formula);
    Object.assign(cap.trechos.at(-1),{ano:2,semVoz:true});
  }

  capitulo('A pergunta da IC','E se a bússola apontasse para o sul?','O que exatamente vamos medir?','O tempo que o campo permanece em cada polaridade. A duração da mudança entre elas é outra grandeza.');
  parte('Uma Terra, duas polaridades','1.1.4');
  fala('terra','campo','Imagine levar uma bússola para o passado. Hoje, a ponta marcada aponta aproximadamente para o norte. Em outros períodos, ela apontaria para o sul. Ogg chama esses dois estados de polaridade normal e reversa.');
  fala('terra:1','campo','Inverta o campo na figura. A Terra continua na mesma posição e as setas mudam de sentido. Essa é uma representação simplificada da parte dipolar do campo gerado pelo movimento do fluido condutor no núcleo externo.');
  fala('barras:1','campo crons','Como descobrir a direção de um campo que já desapareceu? Algumas rochas preservam a orientação da magnetização adquirida ao se formar. Ao ordenar esses registros por idade, obtemos uma sequência de intervalos de polaridade.');
  parte('A pergunta que virou projeto','1.5.7');
  fala('barras:4','projeto tempo','Em janeiro de 2025, a proposta de Jhuann Nogueira reunia reversões geomagnéticas e glaciações sob uma pergunta comum. Quanto tempo um sistema sujeito a flutuações leva para sair de um estado persistente? A bolsa começou em maio.');
  fala('pagina-origem','origem regular','Um rascunho de Raphaldini e colaboradores motivou a pergunta sobre episódios de maior regularidade perto de 160 milhões de anos atrás. O artigo de 2021 relaciona a taxa de inversões à complexidade da sequência. São documentos distintos.');
  fala('pocos','tempo escopo','Em abril de 2026, o primeiro registro disponível no Git já organiza a comparação. Um modelo com duas regiões estáveis e ruído consegue produzir intervalos muito regulares? O que muda se uma força periódica favorecer cada lado alternadamente?');
  fala('paisagens:4','escopo','Chamamos de H0 o conjunto clássico testado e de H1 a família com força periódica aditiva. H1 produz regularidade forte nas simulações. O apoio das observações é parcial e a interpretação de 160 milhões de anos segue aberta.');

  capitulo('Das rochas aos dados','Como se constrói uma escala de tempo?','Por que registrar os dois limites de um cron?','Eles permitem recalcular sua duração, localizar seu centro e conferir se existe uma lacuna ou uma sobreposição com o próximo intervalo.');
  parte('Da tabela ao intervalo','1.3.5');
  fala('pagina-crons','crons dados','No capítulo 5 da GTS2020, de James Ogg, cada cron é um intervalo de polaridade identificado por um código. Na tabela 5.3, localize C1n, que começa no presente, e o limite em 0,773 Ma. A idade em Ma aumenta em direção ao passado.');
  fala('barras:1','crons dados','O trecho seguinte, C1r.1r, vai de 0,773 a 0,990 Ma. Subtraindo a idade mais recente da mais antiga, obtemos 0,217 milhão de anos de permanência. Essa duração é a entrada da análise.','0,990 − 0,773 = 0,217 Myr');
  fala('pagina-jura','jura dados','Na sequência M, a tabela 5.4 dá outro exemplo. M33Cr vai de 159,783 a 160,026 Ma. Ele atravessa a idade de interesse, mas seus 243 mil anos representam uma única observação.','160,026 − 159,783 = 0,243 Myr');
  parte('Decisões de reconstrução','8.7.8');
  fala('barras:2','dados crons','Para ligar as sequências C e M, o script representa C34n como um intervalo contínuo de 83,650 a 120,964 Ma. Os três eventos curtos M−1r, M−2r e M−3r ficam fora dessa convenção. Isso muda a lista de durações.');
  fala('fig-gts2020_reconstructed_series','dados obs','O arquivo reconstruído tem 424 intervalos ao longo de cerca de 170 milhões de anos. Compare a faixa contínua de C34n com os trechos em que há muitas trocas. Uma única média esconderia essa diferença.');
  fala('fig-chronology_sensitivity_comparison','cronologia','O projeto usa a GTS2020 como referência principal e a GTS2012 para testar sensibilidade. Na KG86, o intervalo terminal de 9,67 milhões de anos afeta a borda. O tratamento histórico restringe a leitura depois de 155 Ma.');

  capitulo('Medir regularidade','O que é uma espera regular?','Uma série com CV igual a um tem necessariamente esperas exponenciais?','Não. Distribuições distintas podem compartilhar média e desvio. É preciso conferir a forma da distribuição e a dependência temporal.');
  parte('Uma régua sem unidade','2.1.4');
  fala('riscos','cv 2.4','Compare os espaços entre as marcas. Para separar a regularidade da velocidade das trocas, dividimos o desvio padrão das durações pela média. O resultado é o coeficiente de variação, ou CV.','CV = s / média');
  fala('riscos:2','cv 2.4','Com tempos de um, dois e três milhões de anos, a média é dois e o desvio amostral é um. O CV vale meio. Multiplique todos os tempos por dez e o quociente permanece o mesmo. Em Julia, usamos o desvio com divisor n menos um.');
  parte('Três maneiras de esperar','2.5.9');
  fala('histo','2.5','Se a chance de sair por unidade de tempo é constante, sem memória, a espera é exponencial. Nessa distribuição, o desvio é igual à média. Por isso o CV populacional vale um. Uma amostra finita pode ficar acima ou abaixo.');
  fala('histo:1','2.7','Quando os intervalos se concentram em torno de uma duração típica, o desvio cai em relação à média. A distribuição gama da ilustração mostra um exemplo com CV menor que um.');
  fala('histo:2','2.6 2.8','Misturar regimes com taxas diferentes pode alargar muito a distribuição. E embaralhar a ordem de uma série deixa o CV global intacto. O mesmo número pode descrever histórias bem distintas.');
  parte('A escala de observação','2.10.11','7.8.9');
  fala('barras:4','obs cv','Na série completa da GTS2020, o CV é 4,6628. Para investigar um trecho específico, repetimos a conta em blocos consecutivos. Cada janela recebe a média das idades centrais dos crons que contém.');
  ano(2);
  fala('janelas:1','13.6 13.8','Veja como aparece um vale até nesta série artificial. Se procurarmos o menor valor em muitas posições, selecionamos um extremo. Além disso, duas janelas consecutivas de vinte intervalos compartilham dezenove deles.');

  ano(1);
  capitulo('O modelo biestável','Dois vales para um dipolo','Qual força escolhe um dos lados quando X vale zero?','A aditiva, quando o cosseno é diferente de zero. A força clássica é proporcional a X perto da origem e se anula ali.');
  parte('Reduzir o campo a uma coordenada','3.1.5');
  fala('pocos','3.1 vales','Imagine uma partícula entre dois vales. Usamos o sinal de X para distinguir as polaridades. A partícula é uma forma de visualizar a equação. Ela não representa um objeto que viaja pelo núcleo.');
  fala('pocos','3.3 forcas','Escolhemos um potencial de quarto grau. A força é o negativo da derivada do potencial. Ela empurra a partícula para baixo em cada encosta. Com os dois coeficientes iguais a um, os mínimos ficam perto de menos e mais 0,707.','U(x) = ax⁴ − bx²   ·   F(x) = 2bx − 4ax³');
  fala('kramers:1','vales 3.4','Do fundo do vale até a origem, a subida tem altura igual ao quadrado de b dividido por quatro vezes a. A intensidade do ruído determina com que facilidade a trajetória vence essa barreira. O relógio do modelo ainda não tem unidade geológica.','ΔU = b² / (4a)');
  parte('Uma mudança de simetria','3.6.8','8.1.2');
  fala('paisagens:1','forcas historico','Em H0 começamos com uma barreira fixa. Depois deixamos a altura mudar linearmente no tempo. Nos dois casos a paisagem continua espelhada em torno da origem.');
  fala('paisagens:3','forcas','Na terceira versão de H0 o coeficiente de X oscila. Os vales mudam de profundidade juntos. Isso cria instantes mais favoráveis à passagem em qualquer direção.');
  fala('aditivo','forcas relogio','Em H1 somamos o cosseno diretamente à força. O potencial se inclina. Ao passar meio período, o vale favorecido troca de lado. Agora existe uma direção preferida em cada metade do ciclo.','F(x,t) = 2bx − 4ax³ + A cos(2πt/T)');

  capitulo('Simular em Julia','Como nasce uma trajetória?','O que muda se dividirmos o passo por quatro?','Com a mesma posição inicial e o mesmo valor normal, a deriva cai a um quarto e a parcela aleatória à metade. O acoplamento de trajetórias inteiras exige somar incrementos.');
  parte('O tamanho de uma flutuação','4.1.4');
  fala('passeio','4.2','Comece em zero. A cada instante some um pequeno deslocamento aleatório independente e centrado. Repetir a experiência produz caminhos diferentes, mesmo quando a regra é sempre a mesma.');
  fala('passeio:2','4.3 em','No movimento browniano, a variância do incremento é o tempo decorrido. Para gerar um incremento num passo de tamanho h, multiplicamos uma normal padrão pela raiz de h. Assim, a soma das variâncias continua correta ao refinar a malha.','ΔW = √h Z   ·   Z ~ N(0, 1)');
  parte('Do livro ao integrador','4.5.8');
  fala('pagina-em','em euler','Na página 146, Pavliotis separa o passo de Euler–Maruyama em deriva e difusão. No integrador da IC, avaliamos a força no início do passo. A amplitude do ruído é constante, e o gerador aleatório é passado à função.','Xₙ₊₁ = Xₙ + F(Xₙ,tₙ)h + σ√h Zₙ');
  fala('euler:1','euler forcas','Acompanhe as duas setas. A primeira aplica a força durante um passo. A segunda soma a flutuação. Guardamos a posição resultante e repetimos o processo com outro sorteio.');
  fala('lab4','euler forcas','Experimente começar em 0,5. Com a força estática, o passo de 0,05 acrescenta 0,025 pela deriva. Escolha menos um para o sorteio e veja o ruído superar esse avanço. Troque para H1 no início do ciclo e compare.');
  ano(2);
  fala('lab3','piloto 4.8','Uma semente permite repetir a sequência de sorteios sob o mesmo protocolo. Veja agora um trecho salvo da semente 9101. O azul mostra a posição e o laranja, a força externa. A tela exibe uma amostra a cada seis passos.');

  ano(1);
  capitulo('Tempo de saída','Quanto demora para escapar?','Chegar à origem equivale a alcançar o outro vale?','Depois de chegar ao topo existe a possibilidade de voltar. Fronteiras diferentes definem tempos de primeira passagem diferentes.');
  parte('Da trajetória à distribuição','5.1.7','6.1.3');
  fala('densidade','ito 5.2','Ao aplicar uma função a um caminho browniano, a soma dos quadrados dos incrementos sobrevive no limite. É daí que vem a segunda derivada na fórmula de Itô. O gerador reúne a contribuição da força e a do ruído.','L f = F f′ + (σ²/2) f″');
  fala('densidade:1','fp 6.2','Agora acompanhe muitas partículas. O histograma mostra onde elas se concentram ao longo do tempo. A equação de Fokker–Planck descreve a evolução dessa densidade pelo operador adjunto.','∂ₜp = −∂ₓ(Fp) + (σ²/2) ∂ₓₓp');
  fala('densidade:2','integral 6.3','No caso estático com fluxo nulo, a densidade estacionária tem mais peso perto dos mínimos. A curva teórica usa a difusão igual à metade do quadrado de sigma. Essa fórmula não descreve diretamente a paisagem oscilante de H1.','p(x) ∝ exp[−U(x)/D]   ·   D = σ²/2');
  parte('Escolher a fronteira','6.4.8');
  fala('pagina-mfpt','mfpt integral','Pavliotis formula o tempo médio de primeira passagem como uma equação com valor zero no destino. A rotina da IC integra numericamente a expressão unidimensional. Podemos escolher como destino o topo ou o mínimo oposto.','L m = −1   ·   m(destino) = 0');
  fala('kramers:1','vales 6.7','Na aproximação de Kramers, para ruído fraco, o tempo cresce exponencialmente com a altura da barreira dividida pela difusão. Uma pequena redução do ruído pode alongar muito a espera.','Tempo médio ∝ exp(ΔU/D)');
  fala('fig-exp0_panel','controle 6.8 detector','No controle exp0, com sigma de 0,35 e passo de 0,005, a média empírica foi 136,07 unidades. A integral até o outro mínimo dá 149,85. O detector dispara antes de chegar ao fundo. A diferença de cerca de 9% inclui essa diferença de definição.');

  capitulo('Detectar inversões','Quando uma passagem conta?','Partindo do lado positivo, qual amostra confirma a troca entre −0,1, −0,3 e −0,4?','Somente −0,4 satisfaz a desigualdade estrita. O estado fica negativo até uma leitura maior que +0,3.');
  parte('Memória entre dois limiares','7.1.6');
  fala('histerese','detector 7.2','Uma trajetória pode oscilar em torno do zero várias vezes durante uma única tentativa de passagem. Se cada troca de sinal virasse uma inversão, contaríamos idas e voltas muito curtas.');
  fala('histerese:1','detector','O detector em Julia guarda o último lado confirmado. Vindo do positivo, exige uma amostra estritamente abaixo de menos 0,3. Para voltar, exige uma acima de mais 0,3. Dentro da faixa ele conserva a memória.');
  ano(2);
  fala('histerese:1','detector 7.6','O código mede a primeira espera a partir da primeira amostra retida. Depois calcula diferenças entre tempos de eventos confirmados. A última espera ainda em curso no fim da trajetória exige atenção à censura.');
  ano(1);
  parte('Da lista de tempos ao resumo','7.7.10');
  fala('fig-exp0_panel','controle cv 2.9','Na execução preservada do controle, o CV é 1,0766. A distância de Kolmogorov–Smirnov à exponencial ajustada é 0,0462. Ela mede a maior diferença vertical entre as distribuições acumuladas. São duas maneiras complementares de conferir a forma das esperas.');
  ano(2);
  fala('janelas:2','7.9 13.6','Compare três contas. O CV global usa todas as esperas de uma série. O CV local usa só a janela. A média entre realizações calcula primeiro um CV por simulação. O peso de cada observação muda de uma conta para outra.');

  ano(1);
  capitulo('H0 contra H1','Até onde vai cada modelo?','Podemos usar o ponto mais baixo como estimativa típica?','Ele foi selecionado entre muitas configurações e pode ter poucas residências. Confira a contagem, a vizinhança e novas sementes.');
  parte('Dos experimentos à grade','8.3.4');
  fala('fig-exp2_parameter_sweep_heatmap','historico forcas','Em abril, o exp0 fixou o controle. O exp1 fez a barreira variar linearmente e o exp2 explorou a modulação simétrica. O mapa permite examinar o efeito conjunto da amplitude e do período.');
  fala('fig-exp4_additive_sweep_heatmap','historico','O exp3 introduziu a força aditiva. O exp4 percorreu combinações de amplitude e período. Os experimentos 5 e 6 exploraram respostas organizadas. Encontrar um exemplo era o começo. Faltava saber se a diferença persistia numa grade mais ampla.');
  parte('A comparação de junho','8.5.6');
  fala('envelope','grade','Na grade de 9 de junho de 2026, fixamos 100 mil unidades de tempo, passo de 0,05 e limiar de 0,3. H0 reúne 27 configurações estáticas, cinco lineares e 120 periódicas simétricas. Cada ponto representa uma configuração com uma semente.');
  fala('envelope:2','grade','H1 combina vinte amplitudes com treze períodos. Nenhum dos 152 pontos de H0 caiu abaixo de 0,70. Em H1 foram 154 de 260, dos quais 108 ficaram abaixo de 0,50.');
  ano(2);
  fala('lab1','grade','Selecione o menor CV de cada família. O mínimo de H0, 0,9045, vem de apenas quatro residências. O de H1, 0,1882, vem de 1.163. A quantidade de esperas disponíveis também determina o quanto podemos confiar em cada ponto.');
  ano(1);
  fala('calor:1','grade escopo','Compare as células vizinhas no mapa de H1. A separação numérica sustenta a força aditiva como candidata. A conclusão sobre H0 vale para o protocolo clássico testado. Outras famílias e outras grades exigem testes próprios.');

  parte('A grade sem dimensão (dezembro de 2026)','8.5.6');
  nova('fig-a1_cv_mapa_G1','a1grade protocolo','Em junho, tudo ficou num só ponto de trabalho, com uma semente por ponto. A troca de escala mostrou que três números bastam: ruído relativo à barreira, força relativa ao limiar e período relativo ao tempo médio de espera. Em dezembro, rodei 286 pontos nesses números, com 3 a 30 sementes cada.');
  nova('fig-a1_cv_mapa_G1','a1grade','Primeiro, as conferências. Trocar a e b mantendo os números sem dimensão deu exatamente as mesmas esperas. Mudar o passo mexe no CV em até 0,03. O limiar de detecção pesa mais: de 0,2 para 0,4, o CV cai cerca de 0,1. Por isso, o limiar precisa acompanhar cada número.');
  nova('fig-a1_cobre4_G1','a1grade a2','Em H1, os pontos que reproduzem as quatro estatísticas do bloco M formam uma faixa diagonal: quanto menos ruído e mais longo o período, menos força é preciso. A faixa moderada de junho é um corte dessa diagonal num só nível de ruído. Mesmo com 30 sementes, 25 pontos ficam na fronteira.');

  capitulo('O enigma de 160 Ma','Onde está o vale de 160 Ma?','Por que o ponto mais próximo e o mínimo na faixa não coincidem?','O primeiro critério minimiza a distância em idade. O segundo minimiza o CV depois de escolher uma região. Eles respondem a perguntas diferentes.');
  ano(2);
  parte('Conferir o artigo original','8.7.8');
  fala('pagina-regular:1','regular eixo','Na segunda página do artigo de Raphaldini e colaboradores, C é a razão entre desvio e média das durações. Na página seguinte aparecem grupos de trinta intervalos. A passagem não especifica o divisor usado para estimar o desvio.');
  fala('pagina-regular:2','regular eixo','Amplie a figura 2(a). A legenda chama a curva azul de C, mas o eixo diz log de C. A revisão de novembro deixou em aberto a base do logaritmo e a composição de cada janela. Ler o vale diretamente como CV de 0,2 seria injustificado.');
  ano(1);
  parte('Duas formas de escolher a janela','13.5.6');
  fala('lab0','obs cv','No gráfico da IC, selecione a janela mais próxima de 160 Ma. Para vinte, trinta e quarenta intervalos, os valores são 0,5947, 0,7158 e 0,7165. A largura em anos muda com o número e a duração dos crons.');
  fala('lab0:1','obs cronologia','Agora selecione o mínimo entre 155 e 165 Ma. Os valores passam a 0,3640, 0,3922 e 0,4589. A escolha do alvo já muda a comparação antes de modificarmos qualquer parâmetro da simulação.');
  parte('Recalibrar sem confundir os alvos','8.9.11');
  fala('lab2','ajuste','O exp6, com amplitude 0,45 e período 275, alcançou CV global de 0,2836. O ajuste orientado à GTS2020 reduziu a amplitude para 0,18 e adotou período 295. O CV subiu para 0,5833, mais próximo de parte das observações.');
  fala('lab2:2','ajuste escopo','O candidato comum às cronologias modernas usa amplitude 0,16 e período 289. Seu CV global foi 0,6825. A compatibilidade com a GTS2020 se manteve na execução principal e em duas de três sementes de robustez. A GTS2012 divergiu na validação longa. O apoio é parcial.');

  ano(2);
  capitulo('Ouvir uma frequência','A trajetória acompanha a força?','O que acontece se duas respostas iguais estiverem em oposição de fase?','Os coeficientes complexos podem se cancelar, embora os dois módulos sejam grandes. Por isso a ordem das operações importa.');
  parte('A mudança de pergunta em agosto','9.1.5');
  fala('lab3','sequencia piloto','O CV resume as esperas. A análise de Fourier pergunta se a própria posição oscila no ritmo da força externa. No piloto de 20 de agosto, compare uma trajetória sem força com os dois regimes de H1. A orientação do dia seguinte priorizou Fourier antes dos saltos de Lévy.');
  fala('ondas:3','fourier 9.5','Imagine somar três ondas. No gráfico do tempo elas se sobrepõem. Ao decompor a soma, cada frequência recupera seu peso. Chorin e Hald apresentam essa ideia em termos de modos complexos.');
  fala('fasor:2','fourier 9.4','Pense numa seta que gira uma vez por período. A sombra horizontal acompanha o cosseno e a vertical acompanha o seno. Se a resposta chega mais tarde, o deslocamento aparece como um ângulo.');
  parte('Como calculamos a resposta','9.6.12');
  fala('projecao:1','piloto 9.8','Para uma frequência escolhida, multiplicamos cada amostra por um cosseno e somamos. Oscilações alinhadas contribuem com o mesmo sinal. Repetimos a operação em quadratura para captar uma resposta defasada.');
  fala('projecao:3','piloto 9.11','O piloto usa duas vezes a média das projeções complexas por trajetória. Depois tira a média complexa entre sementes e só então calcula o módulo. A fase de atraso é o negativo do argumento dessa média.','c = (2/N) ∑ Xₙ exp(−2πi tₙ/T)');
  fala('fasepiloto','piloto 9.10','Dobrar a trajetória em ciclos permite comparar valores na mesma fase. O início do relógio precisa ser comum à força e à resposta. Deslocar a origem de apenas uma delas introduz uma defasagem artificial.');

  capitulo('Espectro e robustez','Um pico acima do fundo','Qual escolha precisa acompanhar uma SNR publicada?','Informe a janela, o tamanho e a sobreposição dos segmentos, o tratamento da média, a banda-alvo, a estimativa do fundo e a unidade de repetição.');
  parte('O método de Welch','10.1.7');
  fala('welch','welch 10.3','O periodograma transforma a série em uma estimativa da potência por frequência. Em um único registro, essa curva pode oscilar bastante. Welch propôs dividir o registro e fazer a média de estimativas por segmento.');
  fala('welch:1','welch piloto','No piloto foram dez sementes pareadas, de 9101 a 9110. Cada corrida teve 50 mil unidades de tempo, passo de 0,05 e descarte inicial de 10%. Os segmentos de 131.072 amostras compartilham metade de seus pontos.');
  fala('welch:3','piloto 10.5','Subtraímos a média de cada segmento, aplicamos uma janela de Hann e calculamos a potência. A média dos periodogramas suaviza a estimativa. Os segmentos sobrepostos ainda pertencem à mesma realização.');
  parte('O que sobreviveu ao teste','10.8.13','13.7.7');
  fala('espectros','piloto','O protocolo compara a região de até duas divisões em torno da frequência forçante com a mediana do fundo local entre quatro e doze divisões. Com sigma fixo em 0,35, a relação sinal-ruído foi 10,678 decibéis no regime moderno e 21,349 no forte.');
  fala('robusto','robustez','Em setembro, nove análises de uma mesma semente mantiveram positiva a diferença avaliada na relação sinal-ruído. Vinte dos 21 critérios passaram. A amplitude da variação foi 8,544 decibéis, acima do limite de três. O tamanho do efeito depende do estimador.');
  fala('robusto','robustez agenda','Entre três variantes com largura física fixa, a variação foi de 0,320 decibel. Mudar o tamanho do segmento altera a largura de cada divisão do espectro. Fixar uma banda física é uma proposta para o próximo teste e precisa de decisão prévia.');

  capitulo('Fase e ressonância','Em que hora do ciclo ocorre a troca?','Um pico na frequência externa demonstra ressonância estocástica?','O piloto manteve o ruído fixo. Para investigar ressonância é necessário estudar a dependência da resposta com o nível de ruído, incluindo controles.');
  parte('Um relógio para as inversões','11.1.8');
  fala('relogio','fase 11.3','Marque o instante de cada inversão num relógio que dá uma volta por período. A direção média dos pontos indica a fase preferida. O comprimento da média, chamado R, mede a concentração.','θ = 2π(t/T mod 1)   ·   R = |média de exp(iθ)|');
  fala('relogio:1','fase','No teste sintético, cada sentido de passagem tem cinco eventos concentrados em uma fase. Calculado separadamente, R vale 0,9996 em cada direção. A animação ilustra o princípio com outros pontos.');
  fala('relogio:2','fase','Ao misturar as duas direções, as setas opostas se cancelam. O resultado fica praticamente em zero. Esse teste verifica o cálculo com dados de resposta conhecida. Ainda falta medir o efeito nas trajetórias físicas de interesse.');
  fala('relogio:3','tamanho','Poucos eventos podem parecer alinhados por acaso. Os estudos sintéticos discutem quarenta e oitenta eventos como referências de precisão. A escolha depende do erro tolerado e da estatística que queremos estimar.');
  parte('A hipótese que ainda falta testar','11.9.12','14.1.10');
  fala('cilindro','14.2 relogio','Para representar uma dinâmica periódica, podemos acrescentar a fase à posição. O relógio dá voltas e a posição percorre o eixo do cilindro. Assim, uma espera pode depender da fase em que a partícula começou.');
  fala('ressonancia:3','relogio piloto agenda','Na hipótese de ressonância estocástica, um nível intermediário de ruído pode favorecer a resposta. O desenho ilustra a hipótese. Precisamos verificar a força abaixo do limiar determinístico e variar o ruído com controles. O piloto mediu resposta espectral em um único nível.');

  parte('O teste em sigma (dezembro de 2026)','11.9.12','14.1.10');
  nova('fig-r08_curvas_sigma','r08curva r08','Em 18 de dezembro rodei esse teste. Para quatro forças, variei o ruído em dez níveis, com as mesmas sementes em tudo. A medida é a amplitude coerente da polaridade na frequência da força: zero se as inversões ignoram o ciclo, 1,27 para uma onda quadrada perfeita.','M(σ) = |⟨c_P⟩|   ·   c_P = (2/N) ∑ P(tₙ) e^(−iΩtₙ)');
  nova('fig-r08_curvas_sigma','r08curva r08','Antes, os controles. Sem ruído, a força inverte o sistema só acima do limiar, em 1,10 vezes A_c. Até 0,83 vezes A_c, nenhuma inversão. Sem força, a amplitude fica abaixo de 0,07 em toda a grade.');
  nova('fig-r08_curvas_sigma','r08curva r08','Com força moderada, cerca de 0,29 vezes o limiar, a amplitude tem um máximo num nível intermediário de ruído, nos dois períodos testados. Ele se manteve com sementes novas: 30 no período de 289 e 10 no de 800. Com menos ruído, as inversões rareiam e a linha cai de 0,90 para 0,21.');
  nova('fig-r08_mapa_A_sigma','r08curva','Com força forte, de 0,6 vezes o limiar para cima, não apareceu máximo interior dentro da grade: um platô largo em 0,60 e, no exp6, uma curva que cresce até a borda de pouco ruído. Pela regra fixada antes, isso é inconclusivo, não resposta forçada.');
  nova('fig-r08_curvas_sigma','r08curva escopo','Ainda não posso dizer que é ressonância estocástica. Faltam fixar uma métrica de transições, e as duas candidatas, a concentração de fase e a massa em meios-períodos ímpares, crescem sem máximo; e falta o teste com Welch. O resultado é do modelo, não da Terra.');

  capitulo('Auditar a simulação','Que erro estamos medindo?','Por que repetir a mesma semente pode ser insuficiente?','Uma malha fina usa mais sorteios. Para comparar o mesmo caminho, cada incremento grosso deve agregar os incrementos finos do intervalo correspondente.');
  parte('Comparar caminhos comparáveis','4.9.10','12.1.4');
  fala('pagina-higham','higham ou','No exemplo de Higham, a malha grossa soma incrementos da malha fina. Isso permite medir erro forte no mesmo caminho. Para testar a implementação, o processo linear de Ornstein–Uhlenbeck oferece uma referência analítica discutida por Duan.');
  fala('passos-dt:1','m01 higham','Na revisão M01, a comparação linear usa ruído acoplado. Veja como as duas malhas acompanham flutuações comuns. Comparar médias de funções das trajetórias responderia a outra pergunta, a do erro fraco.');
  fala('passos-dt:2','m01 12.4','A terceira curva usa outro ruído. A distância entre caminhos agora mistura discretização e sorteio. A revisão do caso linear ainda requer leitura humana. Ela não certifica a força cúbica nem a detecção de saídas.');
  parte('O risco de perder uma passagem','12.5.8','13.1.4','13.8.10');
  fala('histerese:1','brown 12.6','Um caminho contínuo pode cruzar a barreira e voltar entre duas observações. Outro pode continuar no vale quando a simulação termina. Para distinguir essas situações, precisamos registrar a malha de observação, o horizonte e a censura.');
  fala('registro-brown','brown','Nos controles brownianos de dezembro, seis subcasos tiveram divergências iniciais. A revisão encontrou compatibilidade numérica com quadratura de Simpson de 320 subdivisões e arredondamento. A origem histórica desses números permanece sem comprovação.');
  fala('lab1','grade 13.8','Há também incerteza de seleção. Uma grade com centenas de linhas não equivale a centenas de repetições de um mesmo modelo. Se escolhemos um candidato pela grade, devemos avaliar sua estabilidade em sementes reservadas.');

  parte('O que avançamos desde junho','8.5.6');
  fala('fig-envelope_cv_ranges','escopo','Em junho, o relatório do primeiro ano fechou H0 como referência clássica na grade testada, mostrou H1 numericamente forte e deixou o apoio observacional parcial. Desde então, a pergunta mudou. Medir o CV não basta: quero saber o que organiza H1, se é a força ou o ruído.');
  fala('robusto','robustez piloto','De agosto a setembro, construí e validei o instrumento espectral. O piloto mostrou resposta na frequência da força, mas com o ruído fixo. Isso é resposta forçada, não prova de ressonância. O teste de robustez deu resultado misto: a razão sinal-ruído muda com a escolha da banda.');
  fala('fig-cv_janelas_tamanho_registro','a2','Em dezembro, revi o critério do CV. Medi o registro e as simulações do mesmo jeito, em blocos de 234 intervalos. Nenhum dos 743 blocos de H0 alcança o mínimo observado, de 0,364. Em H1, só 12 de 260 pontos reproduzem mínimo, máximo, média e mediana, todos com força moderada, entre 22 e 44 por cento do limiar. Forças maiores organizam demais.');
  fala('fig-rota_b','rotab lorito','Lorito e colaboradores argumentaram, em 2005, que a força aditiva deixaria um pico no espectro, ausente nos dados da Terra. Testei a ideia na sequência de polaridade de 121 a 170 milhões de anos. A linha que H1 moderado prevê não aparece, e o teste teria poder para vê-la com idades exatas. Com erros de idade de dez por cento ou mais, ele deixa de ser decisivo.');
  fala('registro-protocolo','protocolo','A revisão também achou fragilidades. O mínimo de H0 citado em junho, 0,905, veio de um ponto com só quatro inversões. A grade usava uma única trajetória por ponto. O novo protocolo usa várias sementes, exige um mínimo de inversões e reduz os parâmetros a três números sem dimensão.');
  fala('fig-h1_estatisticas_vs_amplitude','a2 rotab r08','Em resumo, com resultados de 18 de dezembro ainda em revisão: H0 continua sem alcançar a organização do registro. H1 alcança, mas só com força moderada, e essa faixa prevê uma linha espectral que o registro não mostra, se as idades forem precisas. O apoio observacional segue parcial, e a ressonância estocástica ainda não foi testada.');

  nova('fig-r08_mapa_A_sigma','r08curva r08','Ainda em 18 de dezembro, rodei a pergunta do segundo ano no modelo. Com força moderada, a resposta à força tem um máximo num nível intermediário de ruído, confirmado com sementes novas. Com força forte, como no exp6, não houve máximo dentro da grade. Detalhes no capítulo 12.');

  capitulo('Projetos próximos','Que outras explicações existem?','Que observação poderia separar dois modelos com o mesmo CV?','Compare a forma das esperas e, se houver dados de intensidade, a assimetria da evolução do dipolo antes e depois das inversões. A segunda comparação requer outro conjunto de dados.');
  parte('Comparar objetos observáveis','1.7.7');
  fala('pagina-prl','prl prlnota','Consolini e De Michelis, em 2003, estudam uma possível assinatura de ressonância nas durações. Compare o eixo horizontal da figura 1 com nossas janelas de idade. Reproduzir a distribuição deles exige recuperar a lista histórica e as regras de inclusão de eventos.');
  fala('pagina-molina','molina','Molina-Cardín e colaboradores usam um modelo estocástico de duas partículas e estudam a assimetria temporal do momento dipolar. Uma comparação futura poderia perguntar se o modelo de uma coordenada também descreve a forma de uma transição.');
  fala('pagina-crise','crise','Raphaldini e colaboradores investigam a intermitência induzida por crise nas transições de supercrons. Uma pergunta para a IC seria comparar a distribuição de intervalos ao redor de longos períodos sem troca.');
  fala('pagina-buffett','buffett morz','Buffett e Davis tratam da probabilidade de uma próxima inversão. Morzfeld e Buffett ajustam parâmetros em múltiplas escalas temporais. Para a IC, vale estudar como escolher estatísticas informativas e propagar incertezas antes de pensar em previsão.');
  parte('Se o ruído der saltos','15.10.11');
  fala('levy','saltos levy','Duan discute processos com saltos. Num salto, a trajetória pode sair do domínio e aterrissar além da fronteira. O tempo da primeira saída e a posição de chegada passam a responder a perguntas complementares.');
  fala('registro-levy','levy sequencia','As notas sobre Gao e os controles de saída estável de dezembro preparam essa extensão. Ainda precisamos fixar a convenção do ruído e validar exemplos simples antes de comparar uma versão biestável com o modelo gaussiano.');

  capitulo('Plano de pesquisa','O que testar a seguir?','Que frase já cabe no relatório?','Dentro do protocolo testado, a força aditiva permite uma regularidade que a referência clássica não atingiu. O apoio observacional é parcial e a questão de 160 Ma permanece aberta.');
  parte('O que levar para a orientação','15.1.9');
  fala('pauta:0','escopo a2 rotab','Esta é a pauta da orientação. Primeiro, o que mudou desde junho: medi o CV do mesmo jeito no registro e na simulação, testei a linha espectral no registro e revi as fragilidades da grade. Depois, seis decisões que preciso tomar com o Breno. Cada uma traz o que fizemos e a pergunta completa.');
  fala('pauta:1','r08 robustez','Primeira decisão: a pergunta do segundo ano. Proponho perguntar quanto da organização de H1 vem de ressonância estocástica e quanto vem só da força. O teste mede a potência na frequência da força enquanto o ruído varia, com a força abaixo do limiar. Essa é a pergunta certa para o relatório final? E esse teste a responde?');
  fala('pauta:2','rotab lorito','Segunda decisão: o argumento de Lorito. No registro, a linha espectral que H1 moderado prevê não aparece. Como o Breno lê esse resultado? Qual é a incerteza das idades relativas na sequência M do GTS2020? E vale incluir uma força multiplicativa, ou de fase variável, como hipótese nova?');
  fala('pauta:3','a2','Terceira decisão: o critério de comparação. Passei a comparar mínimo, máximo, média e mediana do CV em blocos do tamanho do registro. O alvo deve ser o bloco de 121 a 170 milhões de anos, o registro completo ou o registro sem o supercron do Cretáceo?');
  fala('pauta:4','protocolo','Quarta decisão: parâmetros e incerteza. De onde vieram a e b iguais a um, sigma igual a 0,35 e o limiar 0,3? A grade nova, sem dimensão, com várias sementes e um mínimo de inversões por ponto, está adequada? Quantas sementes ele considera suficientes para o relatório?');
  fala('pauta:5','escopo','Quinta decisão: o relatório final. A proposta segue o relatório de junho com o método explicado em detalhe e termina na pergunta de Fourier. Ele concorda com essa estrutura? As correções do relatório entregue, como o sinal da derivada do potencial e o mínimo de H0, entram como errata? E qual é o prazo e o período exato da bolsa?');
  fala('pauta:6','levy','Sexta decisão: o escopo até o fim da bolsa. A extensão com ruído de Lévy continua como perspectiva, ou fica fora até o relatório final? Ao terminar a reunião, registro cada resposta com as palavras do Breno antes de rodar qualquer coisa nova.');
  parte('Sugestões para novos testes','13.8.10','15.10.11');
  fala('lab0','eixo obs','Sugestão de auditoria. Monte uma tabela com os identificadores dos trinta crons de cada janela, os dois limites de idade e o divisor do desvio. Recalcule a curva nas convenções plausíveis e procure a lista original com os autores antes de escolher uma leitura.');
  fala('janelas:2','13.6 13.8','Sugestão de controle. Aplique a mesma busca pelo mínimo a séries artificiais com o mesmo número de intervalos. Compare também com permutações da ordem observada. Os dois testes preservam aspectos diferentes dos dados.');
  fala('lab1','grade detector','Sugestão para a grade. Reserve sementes antes de escolher os parâmetros e defina uma contagem mínima de residências. Repita o cálculo com limiares próximos. Se o contraste desaparecer, investigue o detector antes de atribuir o efeito à força.');
  fala('robusto','robustez piloto','Sugestão para Fourier. Use as mesmas sementes para as duas definições de banda. Guarde uma linha por par, estime a incerteza entre pares e confira se tanto o sinal quanto a magnitude do contraste se mantêm.');
  fala('relogio:1','fase tamanho','Sugestão para a fase. Separe as direções e estime a concentração com intervalos de incerteza. Desloque a fase de referência independentemente entre realizações para criar um controle de coerência coletiva. Um deslocamento comum apenas gira todas as setas.');
  fala('levy','levy agenda','Sugestão para a extensão. Antes de trocar o ruído no potencial, compare leis conhecidas de saída num intervalo simples. Registre a fração que ainda não saiu no fim da corrida e o excesso além da fronteira. Esse seria um teste de método, com interpretação geofísica em aberto.');
})();
