import type { Concept } from "@/lib/types";

export const consenso: Concept[] = [
  {
    slug: "proof-of-history",
    title: "Proof of History (PoH)",
    category: "consenso",
    level: "intermediario",
    tldr: "Proof of History é um relógio criptográfico: uma cadeia de hashes SHA-256 que prova que o tempo passou entre eventos.",
    analogy:
      "Imagine alguém que fica carimbando folhas numeradas sem parar, e cada carimbo depende do anterior. Se você grampeia uma nota entre a folha 1.000 e a 1.001, qualquer pessoa sabe que ela chegou depois da folha 1.000. Ninguém consegue pular folhas, porque cada carimbo exige o anterior.",
    body: [
      {
        heading: "Um relógio, não uma votação",
        paragraphs: [
          "O **Proof of History** não decide sozinho qual bloco é o certo. Ele é um **relógio verificável** que ordena eventos no tempo, e quem decide a cadeia oficial é o mecanismo de votação (o **Tower BFT**).",
          "Ter esse relógio compartilhado evita que os validadores precisem trocar mensagens só para combinar que horas são, o que economiza tempo de comunicação.",
        ],
      },
      {
        heading: "Como a cadeia de hashes funciona",
        paragraphs: [
          "O líder calcula **SHA-256** repetidamente, sempre usando o resultado anterior como entrada. Como cada hash depende do anterior, a sequência não pode ser paralelizada: produzir N hashes exige tempo real.",
          "Quando uma transação chega, o líder **mistura** seus dados na cadeia. A posição dela na sequência prova que ela existia naquele momento, antes de tudo o que vem depois.",
        ],
      },
      {
        heading: "Produzir é lento, verificar é rápido",
        paragraphs: [
          "Gerar a cadeia é estritamente sequencial, mas **verificá-la** pode ser feito em paralelo: a sequência é dividida em trechos e cada núcleo do processador confere um trecho ao mesmo tempo.",
          "A cadeia é marcada em **ticks**, batidas regulares do relógio. Um slot tem **64 ticks**, e é por eles que os validadores sabem quando o slot de um líder terminou.",
        ],
      },
    ],
    keyFacts: [
      { term: "Função de hash", value: "SHA-256, aplicada em sequência" },
      { term: "Papel", value: "Relógio verificável (não é o consenso em si)" },
      { term: "Ticks por slot", value: "64" },
      { term: "Verificação", value: "Paralelizável entre núcleos" },
    ],
    steps: [
      { title: "Hash contínuo", description: "O líder aplica SHA-256 sobre o resultado anterior, sem parar." },
      { title: "Mistura de eventos", description: "Dados das transações são inseridos na cadeia, fixando sua ordem." },
      { title: "Ticks", description: "A cadeia registra batidas regulares que marcam a passagem dos slots." },
      { title: "Verificação", description: "Os validadores conferem trechos da cadeia em paralelo." },
    ],
    pitfalls: [
      "Achar que PoH é o mecanismo de consenso: ele só ordena eventos; a concordância vem das votações do Tower BFT.",
      "Pensar que PoH dá um horário de relógio de parede exato: ele prova ordem e passagem de tempo, não a hora oficial.",
      "Confundir PoH com Proof of Stake: o stake define o peso dos votos, enquanto o PoH só fornece a linha do tempo.",
    ],
    faq: [
      {
        q: "O PoH é o que torna a Solana segura?",
        a: "Não sozinho. A segurança vem do stake e das votações dos validadores; o PoH ajuda a tornar esse processo mais eficiente.",
      },
      {
        q: "Um líder pode falsificar a cadeia de hashes?",
        a: "Ele não consegue produzir hashes mais rápido do que o tempo permite, e qualquer erro na sequência é detectado na verificação.",
      },
      {
        q: "O PoH vai continuar existindo?",
        a: "A proposta Alpenglow prevê substituir o papel do PoH e do Tower BFT por um novo protocolo de consenso, mas a transição ainda está em andamento.",
      },
    ],
    related: ["tower-bft", "slots-blocos-epocas", "leader-schedule", "alpenglow"],
    glossary: [
      { term: "SHA-256", definition: "Função de hash criptográfica que transforma qualquer entrada em uma saída de 256 bits." },
      { term: "Hash", definition: "Impressão digital curta e única de um dado, impossível de reverter na prática." },
      { term: "Tick", definition: "Batida regular registrada na cadeia do PoH para marcar a passagem do tempo." },
    ],
  },
  {
    slug: "tower-bft",
    title: "Tower BFT",
    category: "consenso",
    level: "avancado",
    tldr: "Tower BFT é a votação dos validadores, que usa o PoH como relógio e lockouts que dobram a cada voto para firmar a cadeia.",
    analogy:
      "Imagine apostar num time e prometer não trocar de lado por 2 minutos. A cada nova aposta no mesmo time, a promessa dobra: 4, 8, 16 minutos. Depois de muitas apostas, mudar de ideia ficaria caríssimo, então todos sabem que você está comprometido de vez.",
    body: [
      {
        heading: "O que o Tower BFT resolve",
        paragraphs: [
          "Os validadores precisam concordar sobre qual sequência de blocos é a oficial, mesmo que alguns falhem ou ajam de má-fé. O **Tower BFT** é o algoritmo de votação que garante essa concordância.",
          "BFT significa **Byzantine Fault Tolerance**: tolerância a participantes que se comportam mal. A rede continua correta enquanto mais de 2/3 do stake for honesto.",
        ],
      },
      {
        heading: "Votos e lockouts",
        paragraphs: [
          "Cada validador vota nos blocos que considera válidos. Ao votar, ele assume um **lockout**: por um certo número de slots, não pode votar em um fork que contradiga esse voto.",
          "A cada novo voto empilhado por cima, os lockouts dos votos anteriores **dobram**. Por isso o nome tower (torre): a pilha de votos cresce e os de baixo ficam cada vez mais presos.",
        ],
      },
      {
        heading: "O papel do PoH e a finalidade",
        paragraphs: [
          "Os lockouts são medidos em slots, e o **PoH** fornece esse relógio comum. Assim, todos sabem quando um lockout expirou sem precisar trocar mensagens extras.",
          "Quando um voto chega ao topo da torre, com **32 votos** empilhados, ele atinge o lockout máximo e o bloco vira **root**. É isso que o commitment `finalized` representa.",
        ],
      },
    ],
    keyFacts: [
      { term: "Limite de tolerância", value: "Seguro com mais de 2/3 do stake honesto" },
      { term: "Crescimento do lockout", value: "Dobra a cada voto empilhado" },
      { term: "Altura máxima da torre", value: "32 votos" },
      { term: "Relógio usado", value: "Proof of History" },
    ],
    steps: [
      { title: "Voto", description: "O validador vota em um bloco e assume um lockout curto." },
      { title: "Empilhamento", description: "Novos votos por cima dobram os lockouts dos votos anteriores." },
      { title: "Supermaioria", description: "Quando ≥ 2/3 do stake vota no bloco, ele fica confirmed." },
      { title: "Root", description: "Ao atingir o lockout máximo, o bloco vira root e fica finalized." },
    ],
    pitfalls: [
      "Achar que os votos são gratuitos: na Solana, votos são transações e os validadores pagam taxas por elas.",
      "Pensar que o PoH substitui o Tower BFT: o PoH é o relógio, o Tower BFT é quem decide.",
      "Supor que um validador pode trocar de fork a qualquer momento: os lockouts o impedem até expirarem.",
    ],
    faq: [
      {
        q: "Por que os lockouts dobram?",
        a: "Para que o custo de mudar de ideia cresça rápido. Votos antigos ficam praticamente irreversíveis, e a rede converge para uma única cadeia.",
      },
      {
        q: "O que acontece se um validador votar em dois forks conflitantes?",
        a: "Isso viola as regras de lockout e é considerado comportamento malicioso, podendo ser detectado pelos demais validadores.",
      },
      {
        q: "O Tower BFT será substituído?",
        a: "A proposta Alpenglow, aprovada pela governança em 2025, prevê substituir o Tower BFT por um novo mecanismo de votação chamado Votor.",
      },
    ],
    related: ["proof-of-history", "finalidade-commitment", "validadores", "alpenglow"],
    glossary: [
      { term: "BFT", definition: "Byzantine Fault Tolerance, capacidade de um sistema funcionar mesmo com participantes falhos ou maliciosos." },
      { term: "Lockout", definition: "Período em slots durante o qual um validador não pode votar contra um voto que já deu." },
      { term: "Torre de votos", definition: "Pilha de votos recentes de um validador, com lockouts crescentes de cima para baixo." },
      { term: "Root", definition: "Bloco cujo voto atingiu o lockout máximo e passa a ser definitivo." },
    ],
  },
  {
    slug: "leader-schedule",
    title: "Leader schedule",
    category: "consenso",
    level: "intermediario",
    tldr: "O leader schedule é a escala, definida antes de cada época, de qual validador produz blocos em cada slot.",
    analogy:
      "É como a escala de plantão de um hospital, publicada antes do mês começar. Todos sabem quem estará de plantão em cada turno, e quem tem mais responsabilidade na equipe aparece mais vezes. Cada plantonista cobre quatro turnos seguidos.",
    body: [
      {
        heading: "Quem produz cada bloco",
        paragraphs: [
          "Em cada slot, apenas um validador, o **líder**, pode produzir o bloco. A ordem desses líderes é o **leader schedule**, e ela é conhecida com antecedência por toda a rede.",
          "Cada líder recebe **4 slots consecutivos**, o que dá cerca de 1,6 s de produção seguida antes de passar a vez.",
        ],
      },
      {
        heading: "Como a escala é sorteada",
        paragraphs: [
          "A escala é calculada por época, com um sorteio determinístico **ponderado pelo stake**: quanto mais SOL delegado a um validador, mais slots ele tende a receber.",
          "Como o cálculo usa dados que todos os validadores já têm, cada um chega exatamente à mesma escala sem precisar de uma coordenação central.",
        ],
      },
      {
        heading: "Por que saber antes ajuda",
        paragraphs: [
          "Saber quem serão os próximos líderes permite enviar transações direto para eles, o que é a base do **Gulf Stream**. Também permite que cada validador se prepare para seus próprios slots.",
          "Se um líder estiver offline, seus slots ficam **pulados** e a escala simplesmente segue para o próximo líder.",
        ],
      },
    ],
    keyFacts: [
      { term: "Slots seguidos por líder", value: "4 (~1,6 s)" },
      { term: "Período da escala", value: "Uma época (432.000 slots)" },
      { term: "Critério do sorteio", value: "Ponderado pelo stake" },
    ],
    code: {
      lang: "bash",
      caption: "Consultando a escala de líderes da época atual com a Solana CLI",
      source: "solana leader-schedule\n\n# Ver a época atual e o progresso\nsolana epoch-info",
    },
    pitfalls: [
      "Achar que o líder é escolhido na hora: a escala já é conhecida antes da época começar.",
      "Pensar que todos os validadores recebem a mesma quantidade de slots: a distribuição segue o stake.",
      "Supor que um líder offline trava a rede: seus slots são pulados e a produção continua com o próximo.",
    ],
    faq: [
      {
        q: "Um validador pequeno consegue ser líder?",
        a: "Sim, mas com menos frequência. O número de slots esperado é proporcional à fatia de stake que ele tem.",
      },
      {
        q: "Saber os líderes com antecedência não é arriscado?",
        a: "Torna os líderes alvos conhecidos, o que exige boa proteção de rede dos validadores, mas é o que permite enviar transações direto a eles.",
      },
    ],
    related: ["slots-blocos-epocas", "gulf-stream", "stake-e-delegacao", "validadores"],
    glossary: [
      { term: "Líder", definition: "Validador que tem a vez de produzir blocos em um determinado slot." },
      { term: "Leader schedule", definition: "Escala que associa cada slot de uma época ao seu líder." },
      { term: "Stake", definition: "SOL bloqueado e delegado a um validador, que define seu peso na rede." },
    ],
  },
  {
    slug: "turbine",
    title: "Turbine",
    category: "consenso",
    level: "avancado",
    tldr: "Turbine é como o líder espalha o bloco: em pedaços chamados shreds, repassados por uma árvore de validadores.",
    analogy:
      "Imagine um professor que precisa entregar um livro a mil alunos. Em vez de copiar mil vezes, ele rasga em capítulos, entrega a alguns monitores, e cada monitor repassa a um grupo, que repassa a outro. Além disso, há páginas extras de reserva: mesmo que algumas se percam, dá para reconstruir o livro.",
    body: [
      {
        heading: "O problema da largura de banda",
        paragraphs: [
          "Um líder produz blocos sem parar, e milhares de validadores precisam recebê-los rápido. Se o líder enviasse o bloco inteiro para cada um, sua conexão de internet seria o gargalo.",
          "O **Turbine** resolve isso dividindo o trabalho de distribuição entre os próprios validadores.",
        ],
      },
      {
        heading: "Shreds e a árvore",
        paragraphs: [
          "O bloco é quebrado em pacotes pequenos chamados **shreds**. O líder envia cada shred para um validador na raiz de uma **árvore**, que repassa para outros validadores, que repassam adiante, camada por camada.",
          "A posição de cada validador na árvore leva em conta o stake, de modo que validadores com mais stake ficam mais perto do topo e recebem os dados mais cedo.",
        ],
      },
      {
        heading: "Erasure coding: tolerando perdas",
        paragraphs: [
          "Pacotes podem se perder na internet. Por isso, além dos shreds de dados, o líder gera **shreds de código** usando **erasure coding** (Reed-Solomon).",
          "Com eles, um validador consegue reconstruir o bloco inteiro mesmo sem ter recebido todos os pedaços, desde que tenha recebido uma quantidade suficiente.",
        ],
      },
    ],
    steps: [
      { title: "Fatiar", description: "O líder divide o bloco em shreds de dados." },
      { title: "Proteger", description: "Gera shreds de código extras com erasure coding." },
      { title: "Distribuir", description: "Envia os shreds para a raiz da árvore do Turbine." },
      { title: "Repassar", description: "Cada camada de validadores retransmite para a camada seguinte." },
      { title: "Reconstruir", description: "Cada validador remonta o bloco, mesmo com algumas perdas." },
    ],
    pitfalls: [
      "Achar que o líder envia o bloco completo a cada validador: ele envia shreds para poucos, e a árvore faz o resto.",
      "Pensar que perder alguns pacotes inviabiliza o bloco: o erasure coding permite a recuperação.",
      "Confundir Turbine (distribuir blocos) com Gulf Stream (encaminhar transações ao líder).",
    ],
    faq: [
      {
        q: "Por que dividir o bloco em shreds?",
        a: "Pacotes pequenos cabem bem na rede, podem ser repassados assim que chegam e permitem começar a validar antes de o bloco inteiro estar disponível.",
      },
      {
        q: "O Turbine vai mudar?",
        a: "A proposta Alpenglow inclui o Rotor, um novo protocolo de disseminação de dados pensado para substituir o papel do Turbine.",
      },
    ],
    related: ["leader-schedule", "gulf-stream", "validadores", "alpenglow"],
    glossary: [
      { term: "Shred", definition: "Pedaço pequeno de um bloco, usado como unidade de transmissão na rede." },
      { term: "Erasure coding", definition: "Técnica que adiciona dados redundantes para reconstruir uma informação mesmo com partes perdidas." },
      { term: "Fanout", definition: "Quantidade de validadores para os quais cada nó da árvore repassa os shreds." },
    ],
  },
  {
    slug: "gulf-stream",
    title: "Gulf Stream",
    category: "consenso",
    level: "intermediario",
    tldr: "Gulf Stream encaminha transações direto aos próximos líderes da escala, sem uma fila de espera global tradicional.",
    analogy:
      "Pense num restaurante onde você sabe quais chefs vão cozinhar nos próximos turnos. Em vez de deixar seu pedido numa pilha geral no balcão, você entrega direto ao chef que vai cozinhar agora e ao próximo. Assim, quando o turno dele começa, ele já tem os pedidos em mãos.",
    body: [
      {
        heading: "Sem fila de espera global",
        paragraphs: [
          "Uma **mempool** seria uma grande fila compartilhada onde transações ficam esperando alguém pegá-las. A Solana não usa uma mempool tradicional.",
          "Como o **leader schedule** é conhecido com antecedência, as transações podem ser enviadas direto a quem vai produzir os próximos blocos.",
        ],
      },
      {
        heading: "Como a transação viaja",
        paragraphs: [
          "Você envia a transação a um servidor **RPC**. Ele consulta a escala e a encaminha para o líder atual e os próximos líderes, pela porta de entrada de transações deles, a **TPU**, usando o protocolo **QUIC**.",
          "Os líderes futuros podem começar a receber e preparar essas transações antes mesmo de seu slot começar, o que reduz o tempo até a inclusão no bloco.",
        ],
      },
      {
        heading: "Validade limitada",
        paragraphs: [
          "Cada transação carrega um **blockhash recente**, que funciona como uma data de validade. Se ela não entrar em um bloco a tempo, expira e precisa ser reenviada com um blockhash novo.",
          "Isso evita que transações antigas fiquem circulando para sempre e ajuda a controlar a carga sobre os líderes.",
        ],
      },
    ],
    steps: [
      { title: "Envio", description: "A carteira ou app envia a transação assinada para um RPC." },
      { title: "Consulta à escala", description: "O RPC identifica o líder atual e os próximos." },
      { title: "Encaminhamento", description: "A transação é enviada via QUIC para a TPU desses líderes." },
      { title: "Inclusão", description: "O líder da vez inclui a transação em seu bloco, ou ela expira." },
    ],
    pitfalls: [
      "Achar que existe uma fila pública onde a transação fica esperando: ela vai direto aos líderes.",
      "Pensar que uma transação enviada sempre entra: sob carga, ela pode ser descartada e expirar.",
      "Reenviar sem atualizar o blockhash depois que ele expirou não adianta; é preciso assinar de novo.",
    ],
    faq: [
      {
        q: "O que acontece se a transação não for incluída?",
        a: "Ela expira quando o blockhash recente deixa de ser válido. O app pode reenviá-la antes disso ou recriá-la com um blockhash novo.",
      },
      {
        q: "Priority fees ajudam aqui?",
        a: "Sim. Elas ajudam o líder a priorizar sua transação quando há muitas competindo pelo mesmo bloco.",
      },
    ],
    related: ["leader-schedule", "rpc", "blockhash-recente", "taxas-e-priority-fees"],
    glossary: [
      { term: "Mempool", definition: "Fila compartilhada de transações pendentes; a Solana não usa uma no modelo tradicional." },
      { term: "TPU", definition: "Transaction Processing Unit, a parte do validador que recebe e processa transações." },
      { term: "QUIC", definition: "Protocolo de rede usado para enviar transações aos validadores de forma eficiente." },
    ],
  },
  {
    slug: "sealevel",
    title: "Sealevel",
    category: "consenso",
    level: "intermediario",
    tldr: "Sealevel é o motor que executa transações em paralelo, porque cada uma declara antes quais contas vai ler e escrever.",
    analogy:
      "Pense num supermercado com vários caixas. Clientes que compram coisas diferentes podem ser atendidos ao mesmo tempo em caixas diferentes. Só se dois quiserem o último pacote do mesmo produto é que um precisa esperar o outro.",
    body: [
      {
        heading: "Executar várias coisas ao mesmo tempo",
        paragraphs: [
          "O **Sealevel** é o ambiente de execução da Solana. Em vez de processar uma transação por vez, ele roda muitas em paralelo, aproveitando todos os núcleos do processador do validador.",
          "Isso só é possível porque o runtime sabe, antes de executar, exatamente quais dados cada transação vai tocar.",
        ],
      },
      {
        heading: "Contas declaradas de antemão",
        paragraphs: [
          "Toda instrução lista as contas que usa e marca cada uma como **somente leitura** ou **gravável** (`isWritable`). Essa lista faz parte da transação desde o início.",
          "Com essa informação, o runtime agrupa transações que não conflitam e as executa juntas. Muitas transações podem **ler** a mesma conta ao mesmo tempo.",
        ],
      },
      {
        heading: "Quando há conflito",
        paragraphs: [
          "Se duas transações querem **escrever** na mesma conta, ou uma escreve enquanto outra lê, elas não podem rodar juntas. O runtime as executa em sequência.",
          "Por isso, contas muito disputadas, como um pool popular, viram pontos de congestionamento. Bons programas evitam concentrar escritas em uma única conta compartilhada.",
        ],
      },
    ],
    code: {
      lang: "ts",
      caption: "Uma instrução declara cada conta como gravável ou somente leitura (@solana/web3.js)",
      source:
        'import { TransactionInstruction, PublicKey } from "@solana/web3.js";\n\nconst ix = new TransactionInstruction({\n  programId: new PublicKey("ID_DO_PROGRAMA"),\n  keys: [\n    { pubkey: usuario, isSigner: true, isWritable: true },   // vai mudar\n    { pubkey: contador, isSigner: false, isWritable: true }, // vai mudar\n    { pubkey: config, isSigner: false, isWritable: false },  // só leitura\n  ],\n  data: Buffer.from([0]),\n});',
    },
    pitfalls: [
      "Marcar contas como graváveis sem necessidade reduz o paralelismo e pode encarecer a transação.",
      "Esquecer de declarar uma conta faz a transação falhar: o programa não consegue acessar contas fora da lista.",
      "Achar que paralelismo é ilimitado: transações que escrevem na mesma conta sempre rodam em fila.",
    ],
    faq: [
      {
        q: "Por que as transações precisam listar as contas?",
        a: "Para que o runtime saiba de antemão o que pode rodar em paralelo sem conflito e consiga bloquear as contas corretas.",
      },
      {
        q: "Ler a mesma conta causa conflito?",
        a: "Não. Várias transações podem ler a mesma conta ao mesmo tempo; o conflito surge quando alguém precisa escrever nela.",
      },
    ],
    related: ["modelo-de-contas", "transacoes-e-instrucoes", "compute-units", "programas"],
    glossary: [
      { term: "Runtime", definition: "Ambiente que carrega e executa os programas e transações dentro do validador." },
      { term: "Conta gravável", definition: "Conta marcada como isWritable, que a transação pode modificar." },
      { term: "Write lock", definition: "Bloqueio exclusivo de uma conta enquanto uma transação escreve nela." },
    ],
  },
  {
    slug: "alpenglow",
    title: "Alpenglow",
    category: "consenso",
    level: "avancado",
    tldr: "Alpenglow é o novo protocolo de consenso da Solana, com Votor e Rotor, criado para substituir PoH e Tower BFT.",
    analogy:
      "Imagine um condomínio que decidia tudo em longas assembleias com votos anotados num livro. A nova regra permite fechar a decisão em uma rodada rápida quando quase todos concordam, ou em duas rodadas quando o apoio é menor. Ao mesmo tempo, o correio interno foi reorganizado para entregar os avisos mais depressa.",
    body: [
      {
        heading: "O que é",
        paragraphs: [
          "**Alpenglow** é uma proposta de reformulação do consenso da Solana. Ela foi **aprovada por votação de governança dos validadores em 2025** e prevê substituir a votação do Tower BFT e o papel do Proof of History.",
          "O objetivo principal é reduzir muito o tempo até a **finalidade**, que hoje leva alguns segundos, para uma fração de segundo.",
        ],
      },
      {
        heading: "Votor: a nova votação",
        paragraphs: [
          "O **Votor** é o componente de votação. Os blocos podem ser finalizados em **uma rodada** quando há apoio muito amplo do stake, ou em **duas rodadas** quando o apoio é menor, com os dois caminhos correndo ao mesmo tempo.",
          "Os votos deixam de ser transações gravadas na cadeia e passam a ser trocados diretamente entre validadores, agregados em **certificados**. Isso reduz o custo de votar e a carga sobre os blocos.",
        ],
      },
      {
        heading: "Rotor: distribuindo os dados",
        paragraphs: [
          "O **Rotor** é o protocolo de disseminação de blocos, pensado para suceder o Turbine. Ele usa uma estrutura mais simples de repasse, com retransmissores escolhidos pelo stake, para reduzir o número de saltos na rede.",
          "Juntos, Votor e Rotor mudam bastante o funcionamento interno, mas conceitos como slots, líderes, stake e commitment continuam fazendo sentido para usuários e desenvolvedores.",
        ],
      },
    ],
    keyFacts: [
      { term: "Componentes", value: "Votor (votação) e Rotor (disseminação)" },
      { term: "Aprovação", value: "Votação de governança dos validadores em 2025" },
      { term: "Substitui", value: "Votação do Tower BFT e o papel do PoH" },
      { term: "Meta de finalidade", value: "Fração de segundo (alvo, não garantia)" },
    ],
    evolving:
      "Alpenglow foi aprovado pela governança em 2025, mas ainda não está totalmente ativo na mainnet. Detalhes de implementação, parâmetros e o cronograma de ativação podem mudar; confira as fontes oficiais antes de depender deles.",
    pitfalls: [
      "Achar que Alpenglow já substituiu tudo na mainnet: a transição ainda está em andamento.",
      "Pensar que aplicativos precisam ser reescritos: a mudança é no consenso, e a interface de transações e contas continua a mesma.",
      "Tratar as metas de latência como números garantidos: são objetivos de projeto, ainda sujeitos a medição em produção.",
    ],
    faq: [
      {
        q: "O que muda para quem usa uma carteira?",
        a: "A expectativa é que as transações cheguem à finalidade bem mais rápido. Fora isso, a experiência de uso continua praticamente igual.",
      },
      {
        q: "O Proof of History deixa de existir?",
        a: "A proposta prevê que o PoH deixe de ser necessário para o consenso, já que o Votor usa outro mecanismo para organizar votos e tempo.",
      },
      {
        q: "Desenvolvedores precisam mudar algo?",
        a: "Programas e transações não mudam de formato. Pode valer revisar suposições sobre tempos de confirmação, que tendem a ficar menores.",
      },
    ],
    related: ["tower-bft", "proof-of-history", "turbine", "finalidade-commitment"],
    glossary: [
      { term: "Votor", definition: "Componente de votação do Alpenglow, que finaliza blocos em uma ou duas rodadas." },
      { term: "Rotor", definition: "Componente do Alpenglow responsável por distribuir os dados dos blocos entre validadores." },
      { term: "Certificado", definition: "Agregado de votos que comprova que stake suficiente apoiou um bloco." },
      { term: "Governança", definition: "Processo pelo qual os validadores votam em mudanças do protocolo." },
    ],
  },
];
