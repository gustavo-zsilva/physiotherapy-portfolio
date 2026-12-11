export const contact = {
  whatsapp: "https://wa.me/5548988479786",
  instagram: "https://instagram.com/gustavozslv",
  email: "mailto:gustavozontadasilva@gmail.com",
  emailLabel: "gustavozontadasilva@gmail.com",
  instagramLabel: "@gustavozslv",
  phoneLabel: "+55 48 98847-9786",
};

export const nav = [
  { href: "/#metodologia", label: "Metodologia" },
  { href: "/#mapa", label: "Mapa Biomecânico" },
  { href: "/#trajetoria", label: "Trajetória" },
  { href: "/blog", label: "Caderno" },
];

export const pillars = [
  {
    index: "01",
    title: "Cinesiologia do Golpe",
    text: "Análise de torque rotacional, transferência de força do solo ao punho e eficiência mecânica. O golpe é uma cadeia, não um gesto de braço.",
    tag: "SOLO → PUNHO",
  },
  {
    index: "02",
    title: "Blindagem Articular",
    text: "Estabilidade escapular, proteção de punho e metacarpais, e controle cervical diante do impacto — para a estrutura aguentar o que a técnica pede.",
    tag: "ESTABILIDADE",
  },
  {
    index: "03",
    title: "Longevidade & Return-to-Ring",
    text: "Leitura progressiva de recuperação, mobilidade torácica e reatividade de tornozelo para o footwork. Voltar ao ringue com critério, não no calendário.",
    tag: "RETORNO",
  },
];

export const zones = [
  {
    id: "wrist",
    index: "01",
    joint: "rearWrist",
    chain: ["rearAnkle", "rearKnee", "rearHip", "pelvis", "t12", "c7", "rearShoulder", "rearElbow", "rearWrist"],
    title: "Punho & Complexo Carpal",
    tag: "IMPACTO // CRUZADO · DIRETO",
    demand:
      "No cruzado e no direto, o punho precisa chegar em alinhamento neutro. O complexo carpal transmite a força para o alvo. Quando desvia, passa a dissipá-la dentro da própria mão.",
    risk:
      "Hiperextensão no contato, sobrecarga dos metacarpais e estresse ligamentar quando o punho “quebra” no impacto — sobretudo se o braço tenta gerar a força que a cadeia não entregou.",
    focus:
      "Estabilidade em desvio radial e ulnar, alinhamento punho–antebraço no contato e preensão funcional dentro da guarda, sem transformar a luva em dobradiça.",
  },
  {
    id: "shoulder",
    index: "02",
    joint: "leadShoulder",
    chain: ["leadAnkle", "leadKnee", "leadHip", "pelvis", "t12", "c7", "leadShoulder"],
    title: "Ombro & Cintura Escapular",
    tag: "REPETIÇÃO // JAB",
    demand:
      "O jab pede protração e rotação ascendente da escápula em alta cadência. O serrátil anterior e o trapézio sustentam a escápula enquanto o braço acelera e volta à guarda.",
    risk:
      "Fadiga escapular, perda da rotação ascendente e aproximação do espaço subacromial. O ombro sobe em direção à orelha e o jab “pesa” antes da mão falhar.",
    focus:
      "Resistência do serrátil, controle da rotação ascendente e equilíbrio entre mobilidade glenoumeral e uma escápula que acompanha o úmero — não só força de deltoide.",
  },
  {
    id: "thorax",
    index: "03",
    joint: "sternum",
    chain: ["rearHip", "pelvis", "t12", "sternum", "c7", "leadShoulder"],
    title: "Coluna Torácica & Core",
    tag: "TORQUE // ANTI-ROTAÇÃO",
    demand:
      "A rotação torácica gera e conduz o torque entre o quadril e o ombro. O core trabalha em anti-rotação para essa força não vazar no meio do caminho.",
    risk:
      "Um tórax rígido empurra a demanda para a lombar e para o punho. O tronco inclina em vez de rodar, e a separação entre quadril e ombro desaparece.",
    focus:
      "Mobilidade de rotação torácica, controle anti-rotacional do tronco e dissociação quadril–ombro, para o cruzado nascer no eixo e não na pressa do braço.",
  },
  {
    id: "hip",
    index: "04",
    joint: "rearHip",
    chain: ["rearToe", "rearAnkle", "rearKnee", "rearHip", "leadHip"],
    title: "Quadril & Cadeia Posterior",
    tag: "PIVÔ // TRANSFERÊNCIA",
    demand:
      "O pivô do pé de trás, a transferência de peso e as esquivas em pêndulo dependem de rotação e extensão de quadril, com glúteo e cadeia posterior organizando o giro.",
    risk:
      "Pivô travado no joelho, transferência incompleta e lombar assumindo a esquiva. O quadril que não roda obriga o tronco a compensar.",
    focus:
      "Mobilidade de rotação do quadril, força de glúteo médio e máximo, e um pivô que começa no pé e segue pelo quadril — não um joelho que torce no lugar.",
  },
  {
    id: "ankle",
    index: "05",
    joint: "rearAnkle",
    chain: ["rearHeel", "rearAnkle", "rearToe", "rearKnee"],
    title: "Tornozelo & Complexo Aquileu",
    tag: "FOOTWORK // BASE",
    demand:
      "Trocar a base pede rigidez reativa do tendão calcâneo para o pé rebater, e dorsiflexão suficiente para a canela avançar sem o calcanhar colapsar.",
    risk:
      "Tornozelo rígido demais perde o ângulo da tíbia. Tornozelo mole demais perde o retorno elástico: a troca de base afunda em vez de devolver.",
    focus:
      "Dorsiflexão útil, capacidade reativa de panturrilha e calcâneo, e propriocepção na troca de base e no pivô — as duas qualidades juntas, não uma no lugar da outra.",
  },
];

export const trajectory = [
  {
    id: "cefid",
    kicker: "FORMAÇÃO",
    index: "01",
    title: "CEFID / UDESC",
    text: "Fisioterapia no Centro de Ciências da Saúde e do Esporte, com olhar para movimento humano, fisiologia e reabilitação esportiva. A base acadêmica que organiza a leitura do golpe.",
    note: "FLORIANÓPOLIS · SANTA CATARINA",
    span: "lg:col-span-7 lg:row-span-2",
  },
  {
    id: "ring",
    kicker: "PRÁTICA DE RINGUE",
    index: "02",
    title: "Escola Luvas de Ouro",
    text: "Vivência técnica e treinamento contínuo em Florianópolis. A guarda, a distância e a fadiga do round entram na análise porque foram sentidas, não só descritas.",
    note: "BOXE · GUARDA ORTODOXA",
    span: "lg:col-span-5",
  },
  {
    id: "field",
    kicker: "EXTENSÃO & EVENTOS",
    index: "03",
    title: "Combate em campo",
    text: "Atuação em projetos de extensão universitária e na organização e consultoria de iniciativas esportivas de combate — boxe universitário e eventos de luta — perto de quem compete.",
    note: "EXTENSÃO · CONSULTORIA ESPORTIVA",
    span: "lg:col-span-5",
  },
  {
    id: "tech",
    kicker: "TECNOLOGIA & MOVIMENTO",
    index: "04",
    title: "Biomecânica, vídeo e acompanhamento",
    text: "Integração entre biomecânica, análise de vídeo e ferramentas digitais para ler o atleta ao longo do tempo: cadeia cinética, assimetrias de guarda e o que muda entre os rounds.",
    note: "VÍDEO · PADRÃO DE MOVIMENTO",
    span: "lg:col-span-12",
  },
];

export const articles = [
  {
    id: "jab-escapula",
    index: "01",
    kicker: "CINTURA ESCAPULAR",
    title: "Por que o jab cansa o ombro? O papel do serrátil anterior e da rotação ascendente da escápula.",
    lede: "O jab sustentável é um problema de escápula tanto quanto de braço.",
    paragraphs: [
      "O jab é um gesto de alta repetição. A cada saída, a escápula precisa protraír e rodar para cima para que a glenoide acompanhe a cabeça do úmero. Quem sustenta esse desenho não é só o deltoide: o serrátil anterior, com as fibras superior e inferior do trapézio, forma o acoplamento de força da rotação ascendente.",
      "Quando o serrátil fadiga, a borda medial perde estabilidade e a escápula sobe menos. O braço continua saindo — o volume de jabs não espera a escápula — e o espaço subacromial fica mais exposto. O ombro cansa menos por “falta de ombro” e mais por uma escápula que deixou de acompanhar o úmero.",
      "Em preparação atlética, faz diferença treinar a resistência do serrátil em protração e rotação ascendente, e não apenas a força de empurrar o braço para a frente. Velocidade de jab sem controle escapular é um empréstimo que o fim do round cobra com juros.",
    ],
    takeaway:
      "Se o jab cai no fim do round e o ombro sobe em direção à orelha, olhe a escápula antes de culpar o deltoide.",
  },
  {
    id: "footwork-aquiles",
    index: "02",
    kicker: "FOOTWORK",
    title: "Footwork explosivo: rigidez reativa do tendão calcâneo versus mobilidade de dorsiflexão.",
    lede: "Rebote e ângulo de canela não são inimigos. O footwork precisa dos dois.",
    paragraphs: [
      "Trocar a base rápido depende de duas qualidades que parecem opostas. O tendão calcâneo precisa de rigidez reativa: alongar um pouco sob carga e devolver energia, para o pé rebater sem um tempo morto. Ao mesmo tempo, o tornozelo precisa de dorsiflexão suficiente para a tíbia avançar e o peso passar à frente.",
      "Rigidez sem mobilidade trava o ângulo da canela. O atleta compensa no joelho ou no quadril e o footwork fica curto. Mobilidade sem retorno elástico deixa a troca lenta e a aterrissagem instável — o pé afunda em vez de devolver.",
      "O ponto não é escolher um lado. É dosar dorsiflexão útil com capacidade reativa de panturrilha e calcâneo, no gesto real de entrar, sair e pivotar. Alongar até perder o rebote, ou enrijecer até perder o ângulo, empobrece a mesma habilidade.",
    ],
    takeaway:
      "Se o calcanhar descola cedo demais na investida, o problema não é o mesmo de uma tíbia que não avança. Cada padrão aponta um lado da equação.",
  },
  {
    id: "cruzado-torax",
    index: "03",
    kicker: "CADEIA CINÉTICA",
    title: "A cadeia cinética do cruzado: como a perda de rotação torácica sobrecarrega o punho.",
    lede: "A luva é o fim da linha, não a origem da força.",
    paragraphs: [
      "O cruzado de trás, na guarda ortodoxa, é uma cadeia. O pé de apoio empurra o chão, o quadril roda, a coluna torácica continua essa rotação e só então o ombro e o punho entregam o contato. Interromper o tórax é pedir ao braço que invente a potência que deveria ter sido conduzida.",
      "Se a rotação torácica trava — rigidez, pressa ou um tronco que só se inclina — o quadril gira e o esterno fica para trás. A separação entre quadril e ombro se perde. O que deveria ser transmissão vira freio, e o punho, que deveria chegar alinhado para conduzir a força, passa a absorver desvio e impacto fora do eixo dos metacarpais.",
      "Preservar rotação torácica e o alinhamento do punho no contato protege o complexo carpal tanto quanto organiza a potência. Um cruzado forte de braço, com tórax mudo, cobra a conta na mão.",
    ],
    takeaway:
      "Filmado de lado: se o cinto roda e o esterno não acompanha, o punho está herdando um trabalho que não é dele.",
  },
];
