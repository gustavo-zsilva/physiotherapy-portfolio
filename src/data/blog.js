export const topics = ["Ombro", "Footwork", "Cadeia", "Punho", "Cervical", "Quadril", "Retorno", "Vídeo"];

export const posts = [
  {
    slug: "por-que-o-jab-cansa-o-ombro",
    topic: "Ombro",
    title: "Por que o jab cansa o ombro: o serrátil anterior e a rotação da escápula",
    seoTitle: "Por que o jab cansa o ombro | Fisioterapia no boxe",
    description:
      "O jab repetido cansa o ombro quando a escápula deixa de acompanhar o úmero. Entenda o serrátil anterior, a rotação ascendente e o que observar no round.",
    published: "2026-10-08",
    updated: "2026-12-10",
    lede: "O jab sustentável não é só um problema de deltoide. É um problema de escápula que acompanha o braço dezenas de vezes por round.",
    sections: [
      {
        id: "gesto",
        heading: "O que o jab pede da escápula",
        paragraphs: [
          "Cada jab pede que a escápula protrai e rode para cima, para a glenoide acompanhar a cabeça do úmero. Sem essa rotação ascendente, o braço sobe e a escápula fica para trás. O espaço entre o acrômio e a cabeça do úmero fica mais apertado justo quando o gesto se repete.",
          "Quem organiza essa rotação é um acoplamento de força: serrátil anterior, fibras superiores e inferiores do trapézio. O deltoide acelera o braço. A escápula é o trilho. Trilhar pouco e acelerar muito é o caminho curto para o ombro “pesar” no fim do round.",
        ],
      },
      {
        id: "fadiga",
        heading: "Por que a fadiga aparece antes da força acabar",
        paragraphs: [
          "O serrátil fadiga em endurance, não necessariamente em um teste de força máxima. No saco, o volume continua. A escápula começa a perder a borda medial estável, a rotação sobe menos e o ombro migra em direção à orelha. O atleta sente o deltoide, mas o primeiro elo que cedeu foi a escápula.",
          "Isso não significa que todo ombro cansado é uma lesão. Significa que o gesto mudou de forma. Um jab que era longo vira um soco curto de ombro alto. A mão chega menos, e o pescoço começa a ajudar. O custo sai do padrão, não de um número de repetição mágico.",
        ],
      },
      {
        id: "treino",
        heading: "O que treinar sem transformar o jab em musculação",
        paragraphs: [
          "Força de empurrar para a frente não substitui controle de protração e de rotação ascendente. Faz diferença sustentar a escápula no gesto, em séries mais longas do que um teste de uma repetição, e devolver o braço à guarda sem encolher o ombro.",
          "No treino técnico, o critério é simples: a mão sai e volta, e o ombro não sobe para a orelha quando o round aperta. Se isso só acontece nos primeiros trinta segundos, o limitante não é a ideia do jab. É a escápula que não aguenta a cadência.",
        ],
        seeAlso: { slug: "core-e-antirotacao-no-boxe", label: "como o tronco segura o torque enquanto o braço trabalha" },
      },
      {
        id: "leitura",
        heading: "Como ler isso sem um laboratório",
        paragraphs: [
          "Filme de lado e de frente, na altura do peito. Marque o fim do primeiro e do último minuto. Compare a altura do ombro da frente e se a escápula ainda desliza para a frente ou só encolhe.",
          "Se o queixo sobe junto com o ombro, o problema já vazou para a guarda. A leitura útil não é “ombro fraco”. É “a escápula parou de acompanhar o úmero”.",
        ],
      },
    ],
    watch: [
      "O ombro da frente sobe em direção à orelha no fim do round",
      "O jab encurta mesmo com o pé ainda organizado",
      "A volta à guarda puxa o pescoço junto",
    ],
    check: {
      question: "No último minuto de jab no saco, o que muda primeiro?",
      options: [
        {
          id: "escapula",
          label: "O ombro sobe e a mão encurta",
          reading:
            "Leitura mais compatível com fadiga escapular: a escápula deixou de orientar o braço e o deltoide passou a “carregar” o gesto sozinho.",
        },
        {
          id: "pe",
          label: "O pé da frente apaga e a distância some",
          reading:
            "Aqui o limitante parece ser a base, não o serrátil. O ombro pode cansar depois, como consequência de um jab alcançado no desespero.",
        },
        {
          id: "mao",
          label: "A mão dói e o punho abre",
          reading:
            "Dor e perda de alinhamento no punho pedem outra leitura. O ombro pode estar no mesmo round, mas o elo que cedeu primeiro é distal.",
        },
      ],
    },
    faqs: [
      {
        q: "Fortalecer o deltoide resolve o jab que cansa?",
        a: "Não como primeira resposta. O deltoide acelera o braço, mas a escápula precisa rodar e protraír junto. Sem serrátil e trapézio aguentando a cadência, mais força de ombro aumenta o volume de um gesto mal orientado.",
      },
      {
        q: "Sentir o ombro queimar no jab é lesão?",
        a: "Queima no fim do round, com ombro subindo para a orelha, é sobretudo um sinal de que o padrão mudou. Dor que permanece, pinça à noite ou perda de força fora do treino pede avaliação presencial. Este texto não faz esse diagnóstico.",
      },
    ],
    related: ["punho-estavel-no-impacto", "core-e-antirotacao-no-boxe"],
  },
  {
    slug: "footwork-rigidez-reativa-e-dorsiflexao",
    topic: "Footwork",
    title: "Footwork explosivo: rigidez reativa do calcâneo e mobilidade de dorsiflexão",
    seoTitle: "Footwork no boxe: calcâneo e dorsiflexão",
    description:
      "Trocar a base no boxe pede rebote do tendão calcâneo e dorsiflexão para a canela avançar. Veja como os dois se equilibram no footwork.",
    published: "2026-10-15",
    updated: "2026-12-10",
    lede: "Pé rápido não é pé mole nem pé travado. O footwork vive no meio: retorno elástico do calcâneo e ângulo suficiente de canela.",
    sections: [
      {
        id: "duas-qualidades",
        heading: "Duas qualidades que parecem opostas",
        paragraphs: [
          "Na troca de base, o tendão calcâneo alonga um pouco sob carga e devolve energia. Esse retorno é a rigidez reativa: o pé rebate em vez de afundar. Sem isso, cada passo tem um tempo morto e a guarda chega atrasada.",
          "Ao mesmo tempo, o tornozelo precisa de dorsiflexão para a tíbia avançar. Sem esse ângulo, o joelho não passa à frente e o atleta compensa no quadril ou encurta o passo. Alongar até perder o rebote, ou enrijecer até perder o ângulo, empobrece o mesmo footwork.",
        ],
      },
      {
        id: "erros",
        heading: "Dois erros que se parecem no ringue",
        paragraphs: [
          "Calcanhar que descola cedo demais na investida costuma ser pressa ou pouca confiança na frente do pé. A base fica alta e estreita, e o jab sai de um corpo que ainda não chegou.",
          "Tíbia que não avança é o outro lado: o tornozelo não deixa a canela inclinar, o passo fica curto e o cruzado nasce sem transferência. Os dois deixam o pé “errado”. O mecanismo não é o mesmo, e o treino também não.",
        ],
      },
      {
        id: "equilibrio",
        heading: "Como dosar sem virar alongamento infinito",
        paragraphs: [
          "Mobilidade de dorsiflexão só é útil se o pé ainda devolve. O teste prático no treino é a troca de base curta: o calcanhar pode tocar ou quase tocar, a canela inclina, e o pé sai de novo sem um colapso para dentro.",
          "Pular corda e deslocamentos curtos treinam o rebote. Agachamento com o calcanhar fugindo, ou um pivô que torce o joelho porque o tornozelo não roda, mostram o outro limite. O objetivo não é um tornozelo solto. É um tornozelo que entra no ângulo e volta.",
        ],
        seeAlso: { slug: "quadril-pivo-e-esquiva", label: "o pivô que começa no pé e segue no quadril" },
      },
      {
        id: "round",
        heading: "O que o round revela",
        paragraphs: [
          "No primeiro minuto o pé parece vivo. No terceiro, a troca vira arrasto. Se a canela parou de inclinar, o limitante é amplitude sob fadiga. Se o pé afunda e demora a sair, o limitante é retorno.",
          "Filmar o pé de apoio de lado, baixo, resolve a dúvida melhor do que a sensação. Sensação de “perna pesada” cabe nos dois quadros.",
        ],
      },
    ],
    watch: [
      "O calcanhar descola antes do joelho passar à frente",
      "A troca de base afunda e demora a devolver",
      "O pivô acontece no joelho porque o pé não roda",
    ],
    check: {
      question: "Na entrada curta, o que o pé da frente faz?",
      options: [
        {
          id: "cedo",
          label: "O calcanhar sobe cedo e o corpo fica alto",
          reading: "Falta ângulo de canela ou há pressa. O golpe sai antes da transferência. Não é falta de rebote.",
        },
        {
          id: "afunda",
          label: "O pé afunda e a saída atrasada",
          reading: "O retorno elástico do calcâneo não está devolvendo a tempo. Mobilidade sem rebote deixa o footwork lento.",
        },
        {
          id: "dentro",
          label: "O tornozelo cai para dentro na aterrissagem",
          reading: "Além de rebote e dorsiflexão, o pé perdeu o controle do arco. A leitura inclui estabilidade, não só amplitude.",
        },
      ],
    },
    faqs: [
      {
        q: "Alongar a panturrilha deixa o footwork mais rápido?",
        a: "Só se a dorsiflexão for o limite e o tendão ainda devolver energia. Alongar até o pé ficar mole tira o rebote que faz a troca de base ser curta.",
      },
      {
        q: "Pular corda substitui o footwork do boxe?",
        a: "A corda treina retorno elástico e ritmo. Não treina distância, ângulo de entrada nem pivô. Serve como parte da equação, não como o gesto inteiro.",
      },
    ],
    related: ["quadril-pivo-e-esquiva", "voltar-ao-ringue-com-criterio"],
  },
  {
    slug: "cadeia-cinetica-do-cruzado",
    topic: "Cadeia",
    title: "A cadeia cinética do cruzado: como a perda de rotação torácica sobrecarrega o punho",
    seoTitle: "Cadeia cinética do cruzado no boxe",
    description:
      "O cruzado nasce no pé e no quadril, passa pelo tórax e só então chega à luva. Veja como a rotação torácica perdida cobra a conta no punho.",
    published: "2026-10-22",
    updated: "2026-12-10",
    featured: true,
    lede: "A luva é o fim da linha. Quando o tórax não roda, o punho vira a dobradiça de um golpe que deveria ter sido conduzido pelo tronco.",
    sections: [
      {
        id: "ordem",
        heading: "A ordem que o cruzado precisa respeitar",
        paragraphs: [
          "Na guarda ortodoxa, o cruzado de trás começa no pé de apoio empurrando o chão. O quadril roda, a coluna torácica continua essa rotação, o ombro entrega e o punho chega alinhado para conduzir a força. Pular um elo não aumenta a potência. Muda quem absorve o que não foi transmitido.",
          "Separação entre quadril e ombro é o tempo em que o cinto já girou e o peito ainda completa o arco. Sem esse tempo, o braço parte antes do tronco. O gesto fica forte de mão e mudo de corpo.",
        ],
      },
      {
        id: "torax",
        heading: "O que acontece quando o tórax não roda",
        paragraphs: [
          "Rigidez torácica, pressa ou um tronco que só inclina fazem o esterno ficar para trás enquanto o quadril já foi. A força encontra um freio no meio da cadeia. O ombro e o punho tentam acelerar o que o tórax não conduziu.",
          "No contato, o punho que deveria estar neutro chega em desvio ou extensão. O complexo carpal, feito para transmitir, passa a dissipar. É por isso que um cruzado “de braço” dói na mão mesmo quando o atleta descreve o problema como falta de potência.",
        ],
        seeAlso: { slug: "punho-estavel-no-impacto", label: "o alinhamento do punho no instante do impacto" },
      },
      {
        id: "inclinacao",
        heading: "Inclinar não é rodar",
        paragraphs: [
          "Uma queda lateral do tronco pode parecer agressiva e ainda assim não produzir rotação torácica. O ombro da frente desce, a lombar segura o desequilíbrio e a mão procura o alvo num arco curto. A foto parece poder. O vídeo de lado mostra o cinto e o esterno saindo juntos, sem separação.",
          "Anti-rotação, aqui, não é “não girar”. É não vazar o giro para uma dobra lombar. O tórax roda de propósito. A lombar não substitui esse ofício.",
        ],
      },
      {
        id: "filme",
        heading: "O que marcar no vídeo",
        paragraphs: [
          "Câmera baixa, de lado, um cruzado por vez. Marque o instante em que o calcanhar de trás pivota, o instante em que o cinto aponta para o alvo e o instante em que o esterno chega. Se os dois últimos coincidem sempre com o braço já estendido, o tórax está atrasado.",
          "Olhe também o punho no frame do contato. Se a mão quebra para trás, a cadeia distal herdou um trabalho que o tronco não fez.",
        ],
      },
    ],
    watch: [
      "O cinto roda e o peito fica para trás",
      "O tronco inclina em vez de rodar",
      "O punho estende no frame do impacto",
    ],
    check: {
      question: "No cruzado filmado de lado, o que chega primeiro ao alvo?",
      options: [
        {
          id: "mao",
          label: "A mão, com o peito ainda de perfil",
          reading: "O braço antecipou a cadeia. A rotação torácica não conduziu o golpe, e o punho tende a pagar o alinhamento.",
        },
        {
          id: "junto",
          label: "Peito e cinto giram juntos, sem atraso",
          reading: "Falta separação quadril-ombro. Há giro, mas pouco tempo para o tórax acelerar em cima de um quadril que já organizou o chão.",
        },
        {
          id: "ordem",
          label: "Pé, cinto, peito e só então a luva",
          reading: "A ordem da cadeia está reconhecível. O próximo critério é o punho neutro no contato, não a pressa de procurar potência no braço.",
        },
      ],
    },
    faqs: [
      {
        q: "Girar mais a lombar aumenta o cruzado?",
        a: "Aumenta o risco de a lombar fazer o papel do tórax. A rotação que interessa ao cruzado é torácica, continuando o quadril. A lombar que dobra ou gira no lugar costuma ser vazamento, não potência.",
      },
      {
        q: "Punho dolorido no cruzado é sempre fratura por estresse?",
        a: "Não. Muitas vezes é alinhamento e cadeia. Dor que persiste, inchaço local ou dor à carga axial da mão pede avaliação presencial. O texto explica o mecanismo, não confirma uma lesão.",
      },
    ],
    related: ["punho-estavel-no-impacto", "core-e-antirotacao-no-boxe"],
  },
  {
    slug: "punho-estavel-no-impacto",
    topic: "Punho",
    title: "Punho estável no impacto: o que o direto pede do complexo carpal",
    seoTitle: "Punho estável no direto e no cruzado",
    description:
      "No direto e no cruzado, o punho precisa chegar neutro para transmitir a força. Veja o papel do complexo carpal e dos metacarpais no impacto.",
    published: "2026-10-29",
    updated: "2026-12-10",
    lede: "A mão não gera o direto. Ela o entrega. Quando o punho quebra, a força que vinha da cadeia para no lugar errado.",
    sections: [
      {
        id: "neutro",
        heading: "Neutro não é detalhe estético",
        paragraphs: [
          "No direto e no cruzado, o punho útil chega alinhado com o antebraço, nem dobrado para trás nem caído para a frente. Nessa posição o complexo carpal conduz a carga para a coluna dos metacarpais. Fora dela, os ligamentos e os ossos pequenos viram freio.",
          "Os metacarpais do indicador e do médio são a coluna mais estável para o soco reto. Procurar o alvo com a mão aberta em desvio ulnar, ou com o punho estendido, tira o impacto dessa coluna.",
        ],
      },
      {
        id: "luva",
        heading: "Luva e bandagem não corrigem a trajetória",
        paragraphs: [
          "A bandagem aperta e lembra. A luva distribui um pouco o contato. Nenhuma das duas recoloca um punho que já quebrou no ar. Se a trajetória chega em extensão, o material só muda o som do erro.",
          "Bandagem frouxa demais não estabiliza. Bandagem que tenta imobilizar o punho num ângulo estranho também não cria alinhamento. O critério continua sendo o antebraço e a mão na mesma linha no frame do impacto.",
        ],
        seeAlso: { slug: "mao-do-boxeador-metacarpos", label: "o custo do impacto fora do eixo dos metacarpais" },
      },
      {
        id: "cadeia",
        heading: "Punho cansado às vezes é tórax atrasado",
        paragraphs: [
          "Se o cruzado sai de braço, o punho chega tarde e aberto. A correção exclusiva de “fechar mais a mão” não devolve a rotação que faltou. Vale olhar o peito no mesmo vídeo em que a mão quebra.",
          "Já um jab em que só a mão da frente abre, com o tronco ainda organizado, pede leitura local: preensão, volta à guarda e o hábito de relaxar o punho cedo demais antes do contato.",
        ],
      },
      {
        id: "treino-mao",
        heading: "O que observar no saco, não no espelho",
        paragraphs: [
          "O espelho mostra a pose. O saco mostra o impacto. Filme em câmera lenta três diretos e três cruzados. Pause no contato. A linha do antebraço deve continuar na mão, e os nós dos dedos do indicador e do médio encontram o alvo antes do punho dobrar.",
          "Dor aguda, estalo ou inchaço não são “detalhe de técnica para o próximo round”. São motivo para parar e avaliar presencialmente. Técnica explica prevenção. Não substitui um osso que já cedeu.",
        ],
      },
    ],
    watch: [
      "O punho estende no frame em que a luva toca o saco",
      "O contato acontece mais com o dedo mínimo do que com o indicador",
      "A mão abre na volta, antes de recolocar a guarda",
    ],
    check: {
      question: "No pause do vídeo, onde a linha do antebraço encontra a luva?",
      options: [
        {
          id: "neutro",
          label: "Segue reto até os nós do indicador e do médio",
          reading: "O complexo carpal está em posição de transmitir. O próximo passo é ver se isso sobrevive ao último minuto do round.",
        },
        {
          id: "extensao",
          label: "A mão quebra para trás no contato",
          reading: "O punho virou dobradiça. Olhe também se o tórax chegou junto. Muitas vezes a extensão é o fim de uma cadeia atrasada.",
        },
        {
          id: "ulnar",
          label: "O golpe escorrega para o lado do dedo mínimo",
          reading: "Há desvio. A coluna estável dos metacarpais centrais não é quem recebe. A luva não corrige essa trajetória.",
        },
      ],
    },
    faqs: [
      {
        q: "Uma luva mais pesada protege o punho?",
        a: "Mais peso não alinha o punho. Pode até mascarar um contato ruim. A proteção mecânica continua sendo o punho neutro e a cadeia chegando junto.",
      },
      {
        q: "Fechar o punho com mais força resolve?",
        a: "Preensão faz parte da estabilidade, mas força de aperto sem alinhamento só segura um ângulo errado com mais tensão. Primeiro a linha, depois a firmeza.",
      },
    ],
    related: ["cadeia-cinetica-do-cruzado", "mao-do-boxeador-metacarpos"],
  },
  {
    slug: "pescoco-na-guarda",
    topic: "Cervical",
    title: "Pescoço na guarda: controle cervical diante do impacto e do olhar",
    seoTitle: "Pescoço e guarda no boxe: controle cervical",
    description:
      "Queixo baixo e olhar alto pedem controle cervical, não um pescoço travado. Entenda o que a guarda exige do pescoço no boxe e o que observar.",
    published: "2026-11-05",
    updated: "2026-12-10",
    lede: "Encolher o pescoço não é ter guarda. A cervical precisa sustentar um queixo baixo com os olhos no adversário, e ainda lidar com o impacto que passa.",
    sections: [
      {
        id: "queixo",
        heading: "Queixo baixo não é olhar para o chão",
        paragraphs: [
          "A guarda pede flexão discreta da cervical para tirar o queixo da linha, sem perder o horizonte. Se o olhar cai, a postura parece protegida e a informação some. Se o queixo sobe para “ver melhor”, a mandíbula volta para a linha do jab contrário.",
          "Esse meio-termo é controle, não rigidez máxima. Um pescoço travado em extensão ou em retração extrema cansa, reduz a rotação de que o jogo de cabeça precisa e transfere tranco para a transição cérvico-torácica.",
        ],
      },
      {
        id: "impacto",
        heading: "O impacto não termina na luva",
        paragraphs: [
          "Quando um soco chega, parte da energia sobe pela caixa torácica e pela cervical se a cabeça está solta no espaço. Os músculos profundos e a capacidade de antecipar o contato mantêm a cabeça conectada ao tronco. Força de “pescoço de lutador” sem esse timing só deixa a região dolorida no dia seguinte.",
          "Antecipar não é adivinhar. É guarda alta, queixo no lugar e olhos que viram o soco sair. Quem só fortalece o pescoço e abaixa a mão está treinando o elo errado para o problema que o round apresenta.",
        ],
        seeAlso: { slug: "por-que-o-jab-cansa-o-ombro", label: "quando o ombro sobe e o pescoço passa a segurar a guarda" },
      },
      {
        id: "fadiga-cervical",
        heading: "O pescoço que assume o serviço do ombro",
        paragraphs: [
          "Ombro da frente fadigado sobe. O trapézio superior e a cervical entram para segurar o braço. O atleta sente a nuca, troca de lado o gelo e no round seguinte o jab continua alto. A nuca é o sintoma de um serviço que não era dela.",
          "Dor cervical com irradiação, formigamento no braço, perda de equilíbrio ou dor após um impacto específico não são tema de ajuste de guarda por conta própria. São motivo de avaliação presencial.",
        ],
      },
      {
        id: "pratica",
        heading: "O que film para ver a cervical de verdade",
        paragraphs: [
          "De lado, em deslocamento, não só na foto da guarda parada. Marque se o queixo permanece recolhido quando o atleta entra e quando ele leva um jab no bloco. A guarda de estúdio que desaparece no primeiro recuo não é controle cervical. É pose.",
          "Compare também o fim do round. Se o queixo sobe junto com o ombro, a leitura começa na escápula e no fôlego, não num alongamento de pescoço entre os rounds.",
        ],
      },
    ],
    watch: [
      "O queixo sobe quando o ombro da frente cansa",
      "O olhar cai para o chão na entrada",
      "A cabeça balança solta no bloqueio",
    ],
    check: {
      question: "No recuo filmado de lado, o que a cabeça faz?",
      options: [
        {
          id: "sobe",
          label: "O queixo sobe e o olhar fica alto demais",
          reading: "A guarda cervical se desfez. Veja se o ombro subiu junto. Muitas vezes a nuca está compensando a escápula.",
        },
        {
          id: "chao",
          label: "O queixo entra, mas o olhar vai para o chão",
          reading: "Há flexão demais para a tarefa. A proteção do queixo custou a informação. O ajuste é de olhar, não de mais força.",
        },
        {
          id: "conectada",
          label: "Queixo discreto, olhos no parceiro, cabeça estável no bloco",
          reading: "O controle cervical está servindo à guarda. O próximo critério é se isso dura quando o ombro da frente fadigar.",
        },
      ],
    },
    faqs: [
      {
        q: "Treinar pescoço com carga alta deixa a guarda mais segura?",
        a: "Força cervical pode ajudar a tolerar contato, mas não coloca o queixo no lugar nem substitui a mão. Carga alta mal orientada ainda irrita a região. O critério da guarda continua sendo posição e timing.",
      },
      {
        q: "Dor na nuca depois do sparring é normal?",
        a: "Cansaço muscular pode aparecer. Dor que irradia, formigamento, tontura ou uma piora clara depois de um impacto não entram como “normal do esporte”. Precisam de avaliação presencial.",
      },
    ],
    related: ["por-que-o-jab-cansa-o-ombro", "voltar-ao-ringue-com-criterio"],
  },
  {
    slug: "quadril-pivo-e-esquiva",
    topic: "Quadril",
    title: "Quadril, pivô e esquiva: a cadeia posterior que organiza o boxe",
    seoTitle: "Quadril, pivô e esquiva no boxe",
    description:
      "O pivô do boxe começa no pé e segue no quadril. Entenda a cadeia posterior na transferência de peso, na esquiva em pêndulo e no joelho que torce no lugar.",
    published: "2026-11-12",
    updated: "2026-12-10",
    lede: "Quem pivota no joelho está pedindo à articulação errada que gire o corpo. O pé roda, o quadril conduz, a cadeia posterior segura o tronco em cima disso.",
    sections: [
      {
        id: "pivo",
        heading: "O pivô não é um joelho que torce",
        paragraphs: [
          "No cruzado e na mudança de ângulo, o pé de trás gira no antepé, o quadril roda por cima e o joelho acompanha o pé. Se o pé fica pregado e o joelho torce por dentro, o giro parece existir e a estrutura que paga é a do joelho, não a do golpe.",
          "Essa rotação pede quadril que rode de verdade e um glúteo que segure a pelve. Sem isso, a lombar ajuda e a esquiva vira uma dobra. O atleta chama de “costas cansadas” um pivô que nunca saiu do chão.",
        ],
      },
      {
        id: "pendulo",
        heading: "Esquiva em pêndulo é transferência, não abdominais",
        paragraphs: [
          "O pêndulo tira a cabeça da linha mudando o peso e o quadril, com o tronco inclinando por cima de uma base que continua capaz de responder. Não é um abdominal lateral isolado nem um pulo para trás.",
          "Se o quadril não desloca, a cabeça mexe sozinha. A esquiva fica curta, o equilíbrio some e o contragolpe nasce tarde. A cadeia posterior — glúteo, isquiotibiais, a capacidade de estender o quadril — é o que devolve o corpo para a base depois do pêndulo.",
        ],
        seeAlso: { slug: "footwork-rigidez-reativa-e-dorsiflexao", label: "o tornozelo que deixa esse peso passar à frente" },
      },
      {
        id: "sinais",
        heading: "Sinais de que o quadril não está no golpe",
        paragraphs: [
          "Calcanhar de trás que não gira, joelho que aponta para dentro no cruzado, e um tronco que inclina enquanto a bacia fica de frente. São três jeitos de dizer a mesma coisa: a rotação parou antes do quadril.",
          "Dor na virilha ou um pinçamento anterior do quadril na guarda muito baixa também merecem leitura própria. Não são “falta de alongamento de posterior” por definição. Amplitude que dói no fundo da flexão pede avaliação, não mais repetição do gesto.",
        ],
      },
      {
        id: "pratica-quadril",
        heading: "Um jeito simples de ensaiar o pivô",
        paragraphs: [
          "Sem luva, de lado para o espelho ou para a câmera: pé de trás gira, joelho segue o pé, cinto aponta para o alvo, peito completa. Se o joelho entra e o pé não, pare. O ensaio já mostrou o erro que o saco ia esconder com barulho.",
          "Depois leve o mesmo critério para um cruzado lento. Potência só entra quando a ordem sobrevive. Acelerar um pivô de joelho só torna o erro mais convicto.",
        ],
      },
    ],
    watch: [
      "O pé de trás permanece pregado enquanto o joelho torce",
      "A esquiva mexe a cabeça e não a bacia",
      "A lombar dói nos rounds em que o cruzado é o golpe principal",
    ],
    check: {
      question: "No cruzado lento, o que gira primeiro embaixo?",
      options: [
        {
          id: "joelho",
          label: "O joelho entra e o pé fica no chão",
          reading: "O pivô está na articulação errada. Volte ao pé de apoio antes de procurar potência.",
        },
        {
          id: "pe",
          label: "O antepé gira e o joelho acompanha",
          reading: "A base do pivô está correta. O próximo frame é o cinto e, só depois, o peito.",
        },
        {
          id: "ombro",
          label: "Nada gira embaixo; o ombro puxa o golpe",
          reading: "Não há pivô. O cruzado virou soco de braço. Quadril e pé ainda não entraram na cadeia.",
        },
      ],
    },
    faqs: [
      {
        q: "Agachar mais resolve a esquiva?",
        a: "Abaixar a cabeça sem transferir o quadril só tira o olhar e a base. A esquiva em pêndulo é mudança de peso, não profundidade de agachamento.",
      },
      {
        q: "Alongar o posterior aumenta o pivô?",
        a: "Pode ajudar se a limitação for de fato a extensão e a rotação do quadril. Não corrige um pé que não gira nem um joelho que torce no lugar. O ensaio do pivô mostra qual dos dois é o caso.",
      },
    ],
    related: ["cadeia-cinetica-do-cruzado", "footwork-rigidez-reativa-e-dorsiflexao"],
  },
  {
    slug: "core-e-antirotacao-no-boxe",
    topic: "Cadeia",
    title: "Core e anti-rotação no boxe: onde o torque do golpe se perde",
    seoTitle: "Core e anti-rotação no boxe",
    description:
      "O boxe precisa de rotação torácica e de um tronco que não vaze essa força. Entenda a anti-rotação sem transformar o core em prancha infinita.",
    published: "2026-11-19",
    updated: "2026-12-10",
    lede: "Anti-rotação não significa golpe sem giro. Significa que a força gerada no quadril não escapa numa dobra lombar antes de chegar ao ombro.",
    sections: [
      {
        id: "vazamento",
        heading: "Onde a força vaza",
        paragraphs: [
          "Entre o quadril que já rodou e o ombro que ainda vai rodar existe um tronco que precisa transmitir. Se a lombar estende, inclina ou gira no lugar, parte do torque dissipa ali. O braço continua e o atleta sente que “faltou quadril”, quando o quadril até foi. Quem não segurou foi o meio.",
          "Prancha longa prova que a pessoa aguenta uma posição. Não prova que o tronco transmite um cruzado. O gesto pede rotação de propósito no tórax e resistência à rotação indesejada na lombar, ao mesmo tempo.",
        ],
      },
      {
        id: "diferenca",
        heading: "Rotação e anti-rotação não são inimigas",
        paragraphs: [
          "A coluna torácica deve rodar. A lombar não deve substituir essa rotação com uma torção local ou com um arqueamento para “empurrar” o soco. Anti-rotação, no treino, é a capacidade de não aceitar esse vazamento enquanto o ombro completa o arco.",
          "Um tronco que não roda nada também falha. O cruzado fica de braço, o punho herda a pressa e o core “forte” só estabilizou a ausência de golpe. Os dois excessos têm cara de trabalho duro e produzem pouco.",
        ],
        seeAlso: { slug: "cadeia-cinetica-do-cruzado", label: "a ordem pé, quadril, tórax e luva" },
      },
      {
        id: "sinais-core",
        heading: "Sinais no round, não na prancha",
        paragraphs: [
          "Costela que abre para o teto no cruzado, quadril que vai e peito que não, e uma lombar que reclama só nos dias de saco pesado. São sinais de vazamento ou de tórax mudo. A prancha de três minutos não aparece nesse filme.",
          "Respiração presa o round inteiro também endurece o tronco sem organizar a rotação. O atleta sai “inteiro travado” e chama isso de core. É apneia.",
        ],
      },
      {
        id: "pratica-core",
        heading: "Um critério para o treino de tronco",
        paragraphs: [
          "O exercício serve se ele aparece no golpe: peito que completa a rotação, lombar que não arqueia para buscar alcance, e a capacidade de soltar o ar no contato em vez de inflar as costelas.",
          "Se o treino de core só aumenta o tempo de prancha e o cruzado filmado continua igual, o tronco foi treinado para outra tarefa. Troque o exercício ou cobre o mesmo critério dentro do gesto lento.",
        ],
      },
    ],
    watch: [
      "As costelas abrem e a lombar arqueia para buscar alcance",
      "O quadril gira e o peito não completa",
      "A respiração trava e o tronco fica uniforme, sem rotação",
    ],
    check: {
      question: "No cruzado, o que o tronco faz entre o cinto e o peito?",
      options: [
        {
          id: "arqueia",
          label: "A lombar arqueia e as costelas sobem",
          reading: "Há vazamento em extensão. A força não está sendo conduzida em rotação. O alcance foi comprado com a coluna.",
        },
        {
          id: "trava",
          label: "Nada se move; o braço faz o caminho",
          reading: "O core travou a rotação em vez de organizar a transmissão. Anti-rotação virou ausência de golpe.",
        },
        {
          id: "conduz",
          label: "O peito completa o giro sem a lombar dobrar",
          reading: "Rotação torácica e controle lombar estão no mesmo gesto. É isso que o treino de tronco deveria reconhecer.",
        },
      ],
    },
    faqs: [
      {
        q: "Prancha todo dia melhora o cruzado?",
        a: "Melhora a tolerância àquela posição. O cruzado pede transmissão de rotação. Se o vídeo do golpe não muda, a prancha não é o treino que está faltando.",
      },
      {
        q: "Respirar soltando no soco tira estabilidade?",
        a: "Soltar o ar no contato não é desmontar o tronco. Prender o ar o round inteiro é que transforma estabilidade em rigidez e cansaço.",
      },
    ],
    related: ["cadeia-cinetica-do-cruzado", "quadril-pivo-e-esquiva"],
  },
  {
    slug: "mao-do-boxeador-metacarpos",
    topic: "Punho",
    title: "A mão do boxeador: metacarpais, eixo do impacto e o que a luva não corrige",
    seoTitle: "Mão do boxeador: metacarpais e impacto",
    description:
      "O soco reto carrega melhor nos metacarpais centrais, com o punho neutro. Veja o que acontece quando o impacto sai do eixo e o que a luva não corrige.",
    published: "2026-11-26",
    updated: "2026-12-10",
    lede: "A mão do boxeador quebra quando o impacto chega fora da coluna que foi feita para recebê-lo. A luva muda o som. Não muda o eixo.",
    sections: [
      {
        id: "coluna",
        heading: "A coluna que aguenta o reto",
        paragraphs: [
          "No direto e no cruzado, a carga segue melhor pela coluna do segundo e do terceiro metacarpais, com o punho neutro. É um osso mais estável para compressão ao longo do eixo. O quarto e o quinto, no lado do dedo mínimo, toleram pior um reto que escorrega para ulnar.",
          "Ganchos e uppercuts têm outro caminho e outro risco. Misturar o eixo de um reto com a mão de um gancho — punho flexionado ou desviado — é um jeito comum de transformar volume de saco em dor no dorso da mão.",
        ],
      },
      {
        id: "fora",
        heading: "Três jeitos de sair do eixo",
        paragraphs: [
          "Punho em extensão: a mão quebra para trás e a carga encontra a articulação em vez da coluna. Desvio ulnar: o contato migra para o dedo mínimo. Punho fechado tarde: os dedos ainda estão acomodando quando a luva toca, e o metacarpal recebe a carga sem a mão organizada.",
          "Nenhum desses três é resolvido por uma luva de onça a mais. O material espalha pressão na superfície. A linha do osso continua a linha do osso.",
        ],
        seeAlso: { slug: "punho-estavel-no-impacto", label: "como reconhecer o punho neutro no frame do impacto" },
      },
      {
        id: "volume",
        heading: "Volume sem eixo é ensaio de lesão",
        paragraphs: [
          "Cem diretos alinhados ensinam uma mão. Cem diretos com o punho abrindo no fim ensinam uma irritação. O metacarpal não “acostuma” com repetição fora do eixo do mesmo jeito que a técnica acostuma. Ele inflama, dói ao apoio e, em alguns casos, falha.",
          "Dor local no dorso da mão, inchaço que não some ou dor quando se apoia o peso na mão fechada não são detalhes para ignorar até o campeonato do mês. Avaliação presencial existe para isso. Este texto serve para ler o gesto antes desse ponto, não para nomear uma fratura à distância.",
        ],
      },
      {
        id: "higiene",
        heading: "Higiene de impacto no treino",
        paragraphs: [
          "Comece o bloco de saco devagar o suficiente para ver a mão. Três golpes filmados valem mais do que um round barulhento com o punho invisível. Pause. Se o dedo mínimo chega antes, o round seguinte não é de potência. É de eixo.",
          "Bandagem firme, punho neutro, contato nos nós centrais, volta à guarda com a mão ainda fechada. É uma lista curta. Quase ninguém a perde por falta de teoria. Perde quando o volume manda mais do que o frame.",
        ],
      },
    ],
    watch: [
      "O contato do reto migra para o dedo mínimo",
      "O dorso da mão dói ao apoiar depois do saco",
      "A bandagem é refeita toda hora porque a mão abre no meio do round",
    ],
    check: {
      question: "Depois de um round de direto, onde a mão reclama?",
      options: [
        {
          id: "dorso",
          label: "No dorso, do lado do dedo mínimo",
          reading: "Compatível com impacto fora do eixo, em desvio. Volte ao vídeo do contato antes de aumentar a luva.",
        },
        {
          id: "punho",
          label: "Na dobra do punho, como se dobrasse para trás",
          reading: "Compatível com extensão no impacto. A linha do antebraço se perdeu. Olhe também se o tórax chegou atrasado.",
        },
        {
          id: "nada",
          label: "Não reclama, e o pause mostra os nós centrais",
          reading: "O eixo está respeitado nesse volume. O critério seguinte é manter isso quando a velocidade subir.",
        },
      ],
    },
    faqs: [
      {
        q: "Trocar de luva resolve dor no metacarpal?",
        a: "Uma luva destruída não ajuda, mas luva nova não realinha o punho. Se o vídeo mostra desvio ou extensão, a troca de equipamento só adia a leitura do gesto.",
      },
      {
        q: "Posso continuar o saco com dor leve na mão?",
        a: "Dor que muda o jeito de fechar a mão já mudou o eixo. Insistir em volume é como ensaiar o erro. Dor com inchaço ou apoio impossível pede avaliação presencial, não um round mais leve.",
      },
    ],
    related: ["punho-estavel-no-impacto", "cadeia-cinetica-do-cruzado"],
  },
  {
    slug: "voltar-ao-ringue-com-criterio",
    topic: "Retorno",
    title: "Voltar ao ringue com critério: carga, dor e progressão depois da interrupção",
    seoTitle: "Voltar ao boxe depois de uma pausa",
    description:
      "Retorno ao ringue não é uma data no calendário. Veja critérios de dor, carga e progressão do shadow ao sparring, e quando a avaliação presencial é inegociável.",
    published: "2026-12-03",
    updated: "2026-12-10",
    lede: "A data do próximo sparring não repara o que a carga ainda não tolerou. Voltar ao ringue é uma progressão de tarefas, não um dia marcado.",
    sections: [
      {
        id: "criterio",
        heading: "Critério no lugar de calendário",
        paragraphs: [
          "Depois de uma pausa — dor, corte de treino, semana perdida — o erro comum é copiar o volume antigo no primeiro dia livre. O tecido e o gesto toleram uma exposição, não uma biografia. O critério é o que a região faz durante o treino, nas horas seguintes e na manhã seguinte.",
          "Dor que aparece, muda a técnica e ainda está maior no dia seguinte é informação de que a carga passou do que aquele momento aguenta. Desconforto leve que não altera o gesto e que não acorda pior pode caber numa progressão. Essa distinção não é um diagnóstico. É um jeito de não mentir para o próprio treino.",
        ],
      },
      {
        id: "escada",
        heading: "Uma escada, não um atalho",
        paragraphs: [
          "Uma progressão típica de retorno ao boxe sobe de tarefa: movimento sem impacto, sombra com o gesto completo, saco leve e curto, parceiro em combinação combinada, sparring técnico com limite claro, e só então o sparring que pede leitura de verdade. Pular do sombra para o combate porque “a dor sumiu em repouso” ignora que repouso não é soco.",
          "Cada degrau precisa sobreviver a dois critérios: a técnica do gesto que machucou continua reconhecível, e a resposta no dia seguinte não piora. Se o punho só fica honesto no sombra e abre no saco, o saco ainda não é o degrau.",
        ],
        seeAlso: { slug: "como-analisar-o-golpe-em-video", label: "como filmar o degrau antes de subir o próximo" },
      },
      {
        id: "sinais-parar",
        heading: "Quando a progressão para",
        paragraphs: [
          "Estalo, bloqueio articular, inchaço que aumenta, dor noturna, formigamento, tontura depois de impacto na cabeça, ou uma dor que obriga a mudar o golpe: a escada para. Não se negocia isso com um round mais curto.",
          "Avaliação presencial serve exatamente a esse ponto. Texto nenhum vê inchaço, testa ligamento nem decide imagem. O que o texto faz é impedir que “força de vontade” seja tratada como critério clínico.",
        ],
      },
      {
        id: "identidade",
        heading: "Identidade de atleta não é volume",
        paragraphs: [
          "Quem treina boxe costuma medir seriedade em rounds. No retorno, seriedade é recusar o round que desfaz a semana. Um saco de doze minutos com o gesto limpo constrói mais retorno do que cinco rounds ensaiando a compensação.",
          "O entorno ajuda quando o combinado é explícito: o que está permitido hoje, o que não está, e quem pode interromper. Voltar ao ringue sem essa conversa empurra o atleta para o ritmo do parceiro, não para o ritmo da estrutura.",
        ],
      },
    ],
    watch: [
      "A dor do dia seguinte é maior do que a do treino",
      "O gesto muda para evitar um ponto, e ninguém comenta",
      "O sparring voltou porque a semana no calendário acabou",
    ],
    check: {
      question: "No dia seguinte ao primeiro saco depois da pausa, o que acontece?",
      options: [
        {
          id: "pior",
          label: "A região está pior do que antes do treino",
          reading: "A carga passou do que aquele degrau tolerou. Repetir o mesmo saco não é progressão. É insistência.",
        },
        {
          id: "igual",
          label: "Ficou igual, e o gesto no vídeo se desfez",
          reading: "A dor não gritou, mas a técnica compensou. O critério de gesto não foi cumprido. O degrau ainda não está estável.",
        },
        {
          id: "ok",
          label: "Respondeu bem e o gesto filmado se manteve",
          reading: "Esse degrau cabe. O próximo não é o sparring automático. É um pequeno aumento de tarefa, com o mesmo critério no dia seguinte.",
        },
      ],
    },
    faqs: [
      {
        q: "Quantos dias de pausa liberam o sparring?",
        a: "Nenhum número de dias, sozinho, libera. O que libera um degrau é tolerar a tarefa sem piorar a técnica nem a resposta do dia seguinte. Sparring é um degrau alto porque o impacto não é combinado de verdade.",
      },
      {
        q: "Este texto substitui a fisioterapia presencial?",
        a: "Não. É uma leitura educacional de progressão. Avaliação, diagnóstico e conduta individual pedem um profissional presencialmente, com a história e o exame que um artigo não tem.",
      },
    ],
    related: ["como-analisar-o-golpe-em-video", "mao-do-boxeador-metacarpos"],
  },
  {
    slug: "como-analisar-o-golpe-em-video",
    topic: "Vídeo",
    title: "Como analisar o golpe em vídeo sem fingir que o celular é um laboratório",
    seoTitle: "Analisar o golpe de boxe em vídeo",
    description:
      "Um celular estável já mostra a cadeia do golpe. Veja de que ângulo filmar, o que marcar no frame e quais erros de filmagem enganam a leitura.",
    published: "2026-12-08",
    updated: "2026-12-10",
    lede: "Não é preciso um laboratório para ver se o peito chegou depois do cinto. É preciso um ângulo honesto, um golpe por vez e a disciplina de pausar.",
    sections: [
      {
        id: "setup",
        heading: "O que o celular consegue ver",
        paragraphs: [
          "Um telefone fixo, na altura do quadril, de lado, enxerga a ordem do cruzado: calcanhar, cinto, esterno, punho. De frente, enxerga ombro que sobe, queixo que foge e joelho que entra. Isso não mede força em newtons. Mede sequência e alinhamento, que é onde a maioria dos golpes se perde.",
          "Sessenta quadros por segundo ajudam no contato. Trinta ainda servem para a ordem grosseira. O que não serve é o vídeo tremido de um amigo andando à volta do saco. Movimento de câmera vira movimento de atleta.",
        ],
      },
      {
        id: "erros-filmagem",
        heading: "Filmagem que mente",
        paragraphs: [
          "Câmera alta, olhando para baixo, esconde o pivô e inventa uma inclinação. Câmera só de frente esconde se o tórax rodou. Um round inteiro sem corte impede a comparação do primeiro minuto com o último, porque ninguém pausa no lugar certo.",
          "Filme blocos curtos: cinco cruzados de lado, cinco de frente, e o mesmo no fim do round. Nomeie o arquivo com o minuto. Análise sem esse cuidado vira opinião sobre um blur.",
        ],
        seeAlso: { slug: "cadeia-cinetica-do-cruzado", label: "o que a ordem do cruzado deve mostrar nesse vídeo" },
      },
      {
        id: "marcar",
        heading: "Quatro marcas que valem o pause",
        paragraphs: [
          "Primeira: o pé de trás girou ou ficou pregado. Segunda: o cinto apontou para o alvo antes do peito. Terceira: o punho no contato segue a linha do antebraço. Quarta: no fim do round, o ombro da frente está na mesma altura do começo.",
          "Se essas quatro estão legíveis, a conversa sobre o golpe já tem objeto. Se nenhuma está, o problema ainda é a filmagem. Não adianta discutir serrátil num vídeo em que o ombro saiu do quadro.",
        ],
      },
      {
        id: "uso",
        heading: "O que fazer com a leitura",
        paragraphs: [
          "Escolha um erro por bloco de treino. Corrigir punho, pivô e escápula no mesmo round produz um atleta ocupado e um gesto igual. O vídeo serve para eleger o elo, não para listar tudo o que um lutador profissional também não faz.",
          "Leve o arquivo para alguém que olhe o gesto com critério, em vez de colecionar ângulos no rolo da câmera. A análise só muda o próximo treino se uma frase sobreviver: o que vai ser diferente nos próximos dez golpes.",
        ],
      },
    ],
    watch: [
      "A câmera anda junto com o round",
      "Só existe vídeo de frente",
      "O pause do impacto não mostra a linha do punho",
    ],
    check: {
      question: "O seu último vídeo de cruzado permite qual leitura?",
      options: [
        {
          id: "lado",
          label: "Dá para ver pé, cinto, peito e punho de lado",
          reading: "O material serve. Escolha um elo só e compare o primeiro golpe com o último do round.",
        },
        {
          id: "frente",
          label: "Só tenho de frente, de cima do saco",
          reading: "Dá para ver ombro e joelho, e quase nada da rotação. Filme de lado, na altura do quadril, antes de concluir qualquer coisa.",
        },
        {
          id: "blur",
          label: "O round inteiro está tremido",
          reading: "Ainda não há análise. Há um arquivo. Fixe o celular e repita cinco golpes.",
        },
      ],
    },
    faqs: [
      {
        q: "Preciso de aplicativo de análise para começar?",
        a: "Não. Pause, avance quadro a quadro e compare dois instantes. Aplicativo ajuda a desenhar ângulo depois que o ângulo da câmera já é honesto.",
      },
      {
        q: "Um vídeo prova a causa da dor?",
        a: "Não. O vídeo mostra o gesto. A dor pede história e exame presencial. Os dois juntos são melhores do que qualquer um sozinho, e o artigo não examina ninguém.",
      },
    ],
    related: ["cadeia-cinetica-do-cruzado", "voltar-ao-ringue-com-criterio"],
  },
];

export function getPost(slug) {
  return posts.find((post) => post.slug === slug);
}

export function readingMinutes(post) {
  const chunks = [
    post.lede,
    ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.list ?? [])]),
    ...post.faqs.flatMap((faq) => [faq.q, faq.a]),
  ];
  const words = chunks.join(" ").trim().split(/\s+/).length;
  return Math.max(5, Math.round(words / 180));
}
