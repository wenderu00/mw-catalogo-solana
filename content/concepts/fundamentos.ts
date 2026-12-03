import type { Concept } from "@/lib/types";

export const fundamentos: Concept[] = [
  {
    slug: "o-que-e-solana",
    title: "O que é Solana",
    category: "fundamentos",
    level: "iniciante",
    tldr: "Solana é uma blockchain pública feita para ser rápida e barata, capaz de processar muitas transações em paralelo.",
    analogy:
      "Imagine um grande livro-caixa público, copiado em milhares de computadores pelo mundo, onde todos concordam sobre quem tem o quê. A Solana é esse livro, mas organizada como uma cozinha profissional: há um relógio na parede marcando o ritmo, um chef da vez anunciado com antecedência e vários cozinheiros trabalhando ao mesmo tempo em pratos diferentes.",
    body: [
      {
        heading: "A ideia em uma frase",
        paragraphs: [
          "Solana é uma **blockchain pública**: um registro compartilhado de contas e saldos que ninguém controla sozinho. Qualquer pessoa pode ler esse registro, enviar transações e criar programas que rodam nele.",
          "A moeda nativa da rede é o **SOL**. Ele é usado para pagar taxas de transação, para manter dados guardados na rede e para fazer stake, que ajuda a proteger o sistema.",
        ],
      },
      {
        heading: "Quem mantém a rede",
        paragraphs: [
          "A rede é mantida por **validadores**: computadores independentes que recebem transações, executam programas e votam sobre qual é o estado correto do registro. Cada validador tem um peso proporcional ao SOL em stake delegado a ele.",
          "Os usuários e aplicativos normalmente não falam direto com os validadores, e sim com servidores **RPC**, que funcionam como a porta de entrada para ler dados e enviar transações.",
        ],
      },
      {
        heading: "Por que ela é rápida",
        paragraphs: [
          "A Solana combina várias ideias técnicas. O **Proof of History** funciona como um relógio compartilhado, o **leader schedule** define com antecedência quem produz cada bloco e o **Sealevel** executa transações independentes em paralelo.",
          "O resultado é que um novo bloco pode ser produzido a cada **~400 ms** e as taxas básicas costumam custar frações de centavo. Os conceitos seguintes deste catálogo explicam cada peça em detalhe.",
        ],
      },
    ],
    keyFacts: [
      { term: "Moeda nativa", value: "SOL" },
      { term: "Menor unidade", value: "lamport (1 SOL = 1.000.000.000 lamports)" },
      { term: "Tempo-alvo de um slot", value: "~400 ms" },
      { term: "Clusters públicos", value: "mainnet-beta, devnet e testnet" },
    ],
    code: {
      lang: "bash",
      caption: "Apontando a Solana CLI para a devnet e consultando o slot atual",
      source:
        "solana config set --url devnet\nsolana cluster-version\nsolana slot",
    },
    pitfalls: [
      "Solana não é uma empresa nem um servidor central: é uma rede de validadores independentes que seguem o mesmo protocolo.",
      "Rápida não significa instantânea em todos os sentidos: ver uma transação processada é diferente de ela estar finalizada.",
      "Devnet e testnet usam SOL sem valor real; só a mainnet-beta tem SOL de verdade.",
    ],
    faq: [
      {
        q: "Preciso de SOL para usar a Solana?",
        a: "Para enviar transações, sim, pois cada uma paga uma pequena taxa em SOL. Para apenas ler dados públicos da rede, não é preciso ter SOL.",
      },
      {
        q: "O que são programas na Solana?",
        a: "São o código que roda na rede, equivalente aos aplicativos do lado do servidor. Eles ficam guardados em contas e são chamados por instruções dentro de transações.",
      },
      {
        q: "Posso testar sem gastar dinheiro?",
        a: "Sim. A devnet oferece SOL de teste gratuito por meio de airdrop, ideal para aprender e desenvolver.",
      },
    ],
    related: ["sol-e-lamports", "validadores", "proof-of-history", "clusters"],
    glossary: [
      {
        term: "Blockchain",
        definition: "Registro compartilhado, organizado em blocos encadeados, mantido por muitos computadores que concordam sobre seu conteúdo.",
      },
      {
        term: "Validador",
        definition: "Computador que participa da rede executando transações e votando sobre o estado correto do registro.",
      },
      {
        term: "Cluster",
        definition: "Conjunto de validadores que trabalham juntos sobre o mesmo registro, como a mainnet-beta ou a devnet.",
      },
      {
        term: "SOL",
        definition: "Moeda nativa da Solana, usada para taxas, armazenamento de dados e stake.",
      },
    ],
  },
  {
    slug: "sol-e-lamports",
    title: "SOL e lamports",
    category: "fundamentos",
    level: "iniciante",
    tldr: "SOL é a moeda da Solana e lamport é sua menor fração: 1 SOL equivale a 1.000.000.000 lamports.",
    analogy:
      "Pense no real e no centavo: você fala em reais no dia a dia, mas o banco guarda tudo em centavos para não ter vírgulas. Com SOL é igual, só que a divisão é bem mais fina: um SOL se divide em um bilhão de lamports. As pessoas falam em SOL, mas a rede conta em lamports.",
    body: [
      {
        heading: "Duas unidades, um valor",
        paragraphs: [
          "O **SOL** é a unidade que aparece nas carteiras e nas conversas. O **lamport** é a menor fração possível, e é nela que a rede registra todos os saldos.",
          "A conversão é fixa: **1 SOL = 1.000.000.000 lamports** (10 elevado a 9). Assim, 0,5 SOL são 500.000.000 lamports e 1 lamport é 0,000000001 SOL.",
        ],
      },
      {
        heading: "Onde os lamports aparecem",
        paragraphs: [
          "Toda conta na Solana guarda um campo de saldo em lamports. Quando você consulta um saldo pela RPC, a resposta vem em lamports, e cabe ao aplicativo dividir por um bilhão para mostrar em SOL.",
          "As taxas também são definidas em lamports. A taxa base é de **5.000 lamports por assinatura**, e as priority fees são calculadas em micro-lamports por unidade de computação.",
        ],
      },
      {
        heading: "Para que serve o SOL",
        paragraphs: [
          "O SOL paga taxas de transação, cobre o depósito mínimo que mantém dados guardados em contas (o **rent**) e pode ser delegado em **stake** a validadores, ajudando a proteger a rede e rendendo recompensas.",
          "O nome lamport homenageia Leslie Lamport, cientista da computação cujos trabalhos sobre sistemas distribuídos influenciaram o design da rede.",
        ],
      },
    ],
    keyFacts: [
      { term: "Conversão", value: "1 SOL = 1.000.000.000 lamports" },
      { term: "Menor valor possível", value: "1 lamport = 0,000000001 SOL" },
      { term: "Taxa base", value: "5.000 lamports por assinatura" },
      { term: "Unidade das priority fees", value: "micro-lamports por compute unit" },
    ],
    code: {
      lang: "ts",
      caption: "Consultando um saldo em lamports e convertendo para SOL com @solana/web3.js",
      source:
        'import { Connection, PublicKey, LAMPORTS_PER_SOL, clusterApiUrl } from "@solana/web3.js";\n\nconst connection = new Connection(clusterApiUrl("devnet"));\nconst endereco = new PublicKey("COLE_AQUI_UM_ENDERECO");\n\nconst lamports = await connection.getBalance(endereco);\nconsole.log(lamports, "lamports");\nconsole.log(lamports / LAMPORTS_PER_SOL, "SOL");',
    },
    pitfalls: [
      "Esquecer de converter: a RPC devolve saldos em lamports, não em SOL. Mostrar o número cru faz 1 SOL parecer um bilhão.",
      "Usar números de ponto flutuante para valores grandes pode causar erros de arredondamento; prefira inteiros (ou bigint) em lamports e converta só na exibição.",
      "Micro-lamport não é lamport: as priority fees usam uma unidade um milhão de vezes menor.",
    ],
    faq: [
      {
        q: "Por que dividir tanto o SOL?",
        a: "Para permitir cobranças minúsculas, como taxas de transação, sem usar casas decimais. A rede trabalha só com números inteiros de lamports.",
      },
      {
        q: "Tokens também usam lamports?",
        a: "Não. Lamports são exclusivos do SOL. Cada token SPL define seu próprio número de casas decimais no mint.",
      },
    ],
    related: ["o-que-e-solana", "taxas-e-priority-fees", "rent", "stake-e-delegacao"],
    glossary: [
      {
        term: "Lamport",
        definition: "Menor unidade do SOL, igual a um bilionésimo de SOL.",
      },
      {
        term: "LAMPORTS_PER_SOL",
        definition: "Constante dos SDKs que vale 1.000.000.000 e serve para converter entre lamports e SOL.",
      },
      {
        term: "Micro-lamport",
        definition: "Um milionésimo de lamport, unidade usada para precificar priority fees.",
      },
    ],
  },
  {
    slug: "slots-blocos-epocas",
    title: "Slots, blocos e épocas",
    category: "fundamentos",
    level: "iniciante",
    tldr: "O tempo na Solana é medido em slots de ~400 ms; cada slot pode ter um bloco, e 432.000 slots formam uma época.",
    analogy:
      "Pense em uma grade de horários de uma rádio. Cada slot é um intervalo curto reservado para um locutor (o líder), que pode ou não aparecer para falar (o bloco). Uma época é a temporada inteira da programação: ao fim dela, a grade é refeita e as recompensas são distribuídas.",
    body: [
      {
        heading: "Slot: a batida do relógio",
        paragraphs: [
          "Um **slot** é uma janela de tempo em que um validador específico, o **líder**, tem a vez de produzir um bloco. O tempo-alvo de cada slot é de **~400 ms**.",
          "Os slots são numerados em sequência desde o início da rede. Esse número funciona como um carimbo de tempo: quanto maior o slot, mais recente o evento.",
        ],
      },
      {
        heading: "Bloco: o conteúdo do slot",
        paragraphs: [
          "O **bloco** é o pacote de transações que o líder produz durante seu slot. Se o líder estiver offline ou atrasado, o slot fica **pulado** (skipped) e não terá bloco.",
          "Por isso, número de slot e altura de bloco não são a mesma coisa: a **altura do bloco** conta só os blocos que realmente existem, então ela cresce um pouco mais devagar que o número do slot.",
        ],
      },
      {
        heading: "Época: o ciclo maior",
        paragraphs: [
          "Uma **época** reúne **432.000 slots**, o que dá cerca de 2 a 3 dias. É a unidade de tempo das decisões mais lentas da rede.",
          "Na virada de época, as mudanças de stake passam a valer, as recompensas de inflação são distribuídas e o **leader schedule** usado para os slots seguintes é definido com base no stake.",
        ],
      },
    ],
    keyFacts: [
      { term: "Duração-alvo de um slot", value: "~400 ms" },
      { term: "Slots por época", value: "432.000" },
      { term: "Duração de uma época", value: "~2 a 3 dias" },
      { term: "Slots seguidos por líder", value: "4 (~1,6 s)" },
    ],
    steps: [
      { title: "Slot começa", description: "O líder escalado para aquele slot recebe transações e começa a montar o bloco." },
      { title: "Bloco é transmitido", description: "Enquanto produz, o líder envia pedaços do bloco para os demais validadores." },
      { title: "Validadores votam", description: "Os validadores conferem o bloco e votam nele, construindo a confirmação." },
      { title: "Época termina", description: "Após 432.000 slots, stake, recompensas e escala de líderes são atualizados." },
    ],
    code: {
      lang: "bash",
      caption: "Vendo a época atual, o progresso e o slot com a Solana CLI",
      source: "solana epoch-info\nsolana slot\nsolana block-height",
    },
    pitfalls: [
      "Achar que todo slot tem bloco: slots podem ser pulados quando o líder falha.",
      "Usar número de slot como se fosse altura de bloco (ou o contrário); são contadores diferentes.",
      "Tratar 400 ms como garantia: é um alvo, e a duração real varia um pouco.",
    ],
    faq: [
      {
        q: "Por que a época dura 'cerca de' 2 a 3 dias e não um tempo exato?",
        a: "Porque a época é definida em slots (432.000), não em horas. Se os slots ficarem um pouco mais lentos ou rápidos, a duração em tempo de relógio muda junto.",
      },
      {
        q: "O que acontece com um slot pulado?",
        a: "Nada é gravado nele. As transações que estavam pendentes seguem para os próximos líderes e podem entrar em blocos seguintes.",
      },
      {
        q: "Onde vejo quanto falta para a época acabar?",
        a: "O comando solana epoch-info mostra o slot atual, o progresso da época em porcentagem e o tempo estimado restante.",
      },
    ],
    related: ["leader-schedule", "proof-of-history", "inflacao-e-recompensas", "finalidade-commitment"],
    glossary: [
      { term: "Slot", definition: "Janela de tempo, com alvo de ~400 ms, em que um líder pode produzir um bloco." },
      { term: "Bloco", definition: "Conjunto de transações produzido pelo líder durante um slot." },
      { term: "Época", definition: "Período de 432.000 slots ao fim do qual stake, recompensas e escala de líderes são atualizados." },
      { term: "Slot pulado", definition: "Slot em que nenhum bloco foi produzido ou aceito pela rede." },
      { term: "Altura do bloco", definition: "Contagem apenas dos blocos que de fato existem na cadeia." },
    ],
  },
  {
    slug: "finalidade-commitment",
    title: "Finalidade e commitment",
    category: "fundamentos",
    level: "intermediario",
    tldr: "Commitment diz o quão garantido está um dado: processed (visto), confirmed (votado por 2/3 do stake) ou finalized (irreversível).",
    analogy:
      "Pense em enviar um pacote. Processed é o atendente dizer que recebeu; confirmed é a transportadora registrar o envio com a assinatura de quase todos os responsáveis; finalized é o comprovante de entrega carimbado, que não volta atrás. Cada nível dá mais certeza, mas leva um pouco mais de tempo.",
    body: [
      {
        heading: "Por que existem níveis",
        paragraphs: [
          "Quando um bloco é produzido, a rede ainda precisa votar nele. Durante esse intervalo, um bloco recém-criado pode acabar descartado se a rede escolher outro caminho (um **fork**).",
          "Por isso, ao ler dados ou enviar transações, você escolhe um **commitment**: o nível mínimo de garantia que aceita. É uma troca entre velocidade e certeza.",
        ],
      },
      {
        heading: "Os três níveis",
        paragraphs: [
          "**processed**: o nó RPC já viu e processou o bloco, mas a rede ainda não votou nele. É o mais rápido e o menos seguro, pois o bloco pode ser abandonado.",
          "**confirmed**: uma **supermaioria** de validadores, com pelo menos **2/3 do stake**, votou no bloco. Reverter isso é extremamente improvável, e é o padrão prático para a maioria dos aplicativos.",
          "**finalized**: o bloco virou **root**, com 31 ou mais blocos confirmados construídos em cima dele, atingindo o lockout máximo do Tower BFT. Nesse ponto ele é considerado irreversível.",
        ],
      },
      {
        heading: "Como escolher",
        paragraphs: [
          "Interfaces que mostram progresso ao usuário costumam usar `confirmed`, que chega em poucos segundos ou menos. Operações de alto valor, como creditar depósitos em uma exchange, geralmente esperam `finalized`.",
          "Use `processed` só quando a velocidade importa mais do que a certeza, como em atualizações visuais otimistas. Leve em conta que o commitment usado ao buscar o blockhash recente também afeta quanto tempo a transação tem para ser aceita.",
        ],
      },
    ],
    keyFacts: [
      { term: "processed", value: "Visto pelo nó, ainda sem votos" },
      { term: "confirmed", value: "Votado por ≥ 2/3 do stake" },
      { term: "finalized", value: "Root: 31+ blocos confirmados acima" },
      { term: "Padrão comum em apps", value: "confirmed" },
    ],
    steps: [
      { title: "Processed", description: "O líder inclui a transação em um bloco e o nó RPC o processa." },
      { title: "Confirmed", description: "Validadores com pelo menos 2/3 do stake votam no bloco." },
      { title: "Finalized", description: "Novos blocos confirmados se acumulam por cima até o bloco virar root." },
    ],
    code: {
      lang: "ts",
      caption: "Lendo o slot em diferentes níveis de commitment com @solana/kit",
      source:
        'import { createSolanaRpc } from "@solana/kit";\n\nconst rpc = createSolanaRpc("https://api.devnet.solana.com");\n\nconst processado = await rpc.getSlot({ commitment: "processed" }).send();\nconst confirmado = await rpc.getSlot({ commitment: "confirmed" }).send();\nconst finalizado = await rpc.getSlot({ commitment: "finalized" }).send();\n\n// Normalmente: processado >= confirmado >= finalizado\nconsole.log({ processado, confirmado, finalizado });',
    },
    pitfalls: [
      "Tratar processed como definitivo: blocos nesse nível ainda podem ser descartados em um fork.",
      "Esperar finalized em toda interação deixa o app lento sem necessidade; confirmed basta na maioria dos casos.",
      "Misturar níveis: buscar dados com um commitment e confirmar a transação com outro pode gerar leituras inconsistentes.",
    ],
    faq: [
      {
        q: "Uma transação confirmed pode ser revertida?",
        a: "Em teoria sim, mas exigiria que uma grande parte do stake agisse de forma maliciosa ou falhasse ao mesmo tempo. Na prática, é tratada como muito segura.",
      },
      {
        q: "Quanto tempo leva para chegar a finalized?",
        a: "Normalmente alguns segundos a mais do que confirmed, porque é preciso acumular 31 ou mais blocos confirmados por cima.",
      },
      {
        q: "Qual commitment as bibliotecas usam por padrão?",
        a: "Depende da biblioteca e da versão, por isso vale sempre informar o commitment explicitamente no código.",
      },
    ],
    related: ["tower-bft", "slots-blocos-epocas", "blockhash-recente", "rpc"],
    glossary: [
      { term: "Commitment", definition: "Nível mínimo de confirmação exigido ao ler dados ou acompanhar uma transação." },
      { term: "Fork", definition: "Bifurcação temporária em que existem dois caminhos possíveis de blocos até a rede escolher um." },
      { term: "Supermaioria", definition: "Conjunto de validadores que somam pelo menos 2/3 de todo o stake ativo." },
      { term: "Root", definition: "Bloco que atingiu o lockout máximo e passa a ser considerado definitivo." },
    ],
  },
];
