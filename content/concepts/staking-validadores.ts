import type { Concept } from "@/lib/types";

export const stakingValidadores: Concept[] = [
  {
    slug: "validadores",
    title: "Validadores",
    category: "staking-validadores",
    level: "iniciante",
    tldr: "Validadores são computadores que processam transações, votam nos blocos e, quando são líderes, produzem novos blocos.",
    analogy:
      "Pense em um grande comitê de fiscais que conferem um livro-caixa compartilhado. A cada momento, um fiscal escolhido por sorteio escreve a próxima página, e todos os outros conferem e votam se ela está correta. Fiscais com mais confiança depositada (stake) têm mais peso no voto.",
    body: [
      {
        heading: "O que um validador faz",
        paragraphs: [
          "Um validador executa o software cliente da Solana, recebe blocos, reexecuta as transações e envia **votos** confirmando os blocos que considera válidos. Os votos são transações registradas na própria cadeia.",
          "Quando chega a sua vez no **leader schedule**, o validador vira **líder**: recebe transações, as ordena e produz blocos durante seus slots.",
        ],
      },
      {
        heading: "Peso proporcional ao stake",
        paragraphs: [
          "O peso do voto e a frequência com que um validador vira líder são proporcionais ao **stake** delegado a ele. Mais stake significa mais responsabilidade e mais recompensas.",
          "Para operar, o validador mantém uma **identity keypair**, uma **vote account** e paga taxas pelos seus votos.",
        ],
      },
      {
        heading: "Requisitos",
        paragraphs: [
          "Rodar um validador na mainnet exige hardware potente (muitos núcleos de CPU, bastante RAM, discos NVMe rápidos) e conexão de rede de alta capacidade. Por isso, a maioria dos usuários participa delegando stake, não operando nós.",
        ],
      },
    ],
    keyFacts: [
      { term: "Funções", value: "Votar em blocos e produzir blocos como líder" },
      { term: "Peso", value: "Proporcional ao stake delegado" },
      { term: "Contas principais", value: "Identity keypair e vote account" },
      { term: "Remuneração", value: "Comissão sobre recompensas de inflação e taxas dos blocos" },
    ],
    pitfalls: [
      "Confundir validador com nó RPC: um RPC atende aplicativos e não vota.",
      "Um validador fora do ar (delinquente) deixa de votar e de gerar recompensas para quem delegou a ele.",
    ],
    faq: [
      { q: "Qualquer pessoa pode ser validador?", a: "Sim, a rede é aberta, mas é preciso hardware adequado, SOL para pagar os votos e stake para ter relevância." },
      { q: "Todo validador produz blocos?", a: "Só quando aparece no leader schedule, o que depende do stake. Validadores com pouco stake raramente são líderes." },
    ],
    related: ["leader-schedule", "tower-bft", "stake-e-delegacao", "clientes-validadores"],
    glossary: [
      { term: "Líder", definition: "Validador responsável por produzir blocos em determinados slots." },
      { term: "Vote account", definition: "Conta que registra os votos e a comissão de um validador." },
      { term: "Delinquente", definition: "Validador que parou de votar recentemente." },
    ],
  },
  {
    slug: "rpc",
    title: "Nós RPC",
    category: "staking-validadores",
    level: "iniciante",
    tldr: "Nós RPC são a porta de entrada dos aplicativos: respondem consultas e encaminham transações, mas não votam no consenso.",
    analogy:
      "Um nó RPC é como o balcão de atendimento de um banco. Você pergunta seu saldo ou entrega um pedido de transferência, e o atendente consulta o sistema ou repassa o pedido para a equipe interna. O atendente não decide nada sobre a contabilidade, só faz a ponte.",
    body: [
      {
        heading: "Para que serve",
        paragraphs: [
          "Carteiras e aplicativos não falam diretamente com o consenso. Eles usam uma **API JSON-RPC** (via HTTP e WebSocket) para ler contas, buscar transações e enviar novas transações.",
          "Métodos comuns incluem `getBalance`, `getAccountInfo`, `getLatestBlockhash`, `sendTransaction` e assinaturas WebSocket como `accountSubscribe`.",
        ],
      },
      {
        heading: "RPC não é validador",
        paragraphs: [
          "Um nó RPC roda o mesmo software de um validador e acompanha a cadeia, mas **não vota** e não produz blocos. Ao receber uma transação, ele a **encaminha** aos próximos líderes.",
          "Muitos nós RPC também guardam histórico e índices extras, o que exige bastante disco e memória.",
        ],
      },
      {
        heading: "Endpoints públicos e privados",
        paragraphs: [
          "Cada cluster tem um endpoint público, como `https://api.devnet.solana.com`, útil para testes mas com limites de uso. Aplicativos em produção costumam usar um RPC próprio ou contratado.",
        ],
      },
    ],
    keyFacts: [
      { term: "Protocolo", value: "JSON-RPC sobre HTTP e WebSocket" },
      { term: "Vota no consenso?", value: "Não" },
      { term: "Endpoint público mainnet", value: "https://api.mainnet-beta.solana.com" },
      { term: "Endpoint público devnet", value: "https://api.devnet.solana.com" },
    ],
    code: {
      lang: "bash",
      caption: "Consultando o saldo de uma conta via JSON-RPC",
      source: `curl https://api.devnet.solana.com -s -X POST \\
  -H "Content-Type: application/json" \\
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "getBalance",
    "params": ["<ENDERECO>"]
  }'`,
    },
    pitfalls: [
      "Endpoints públicos têm limite de requisições; não os use como backend de produção.",
      "Dados lidos com commitment `processed` podem ser revertidos; escolha o nível adequado ao caso de uso.",
      "Um RPC atrasado em relação à rede pode devolver blockhashes ou estados desatualizados.",
    ],
    faq: [
      { q: "Preciso rodar meu próprio RPC?", a: "Não para começar. Para tráfego alto ou baixa latência, um RPC dedicado costuma ser necessário." },
      { q: "O RPC pode alterar minha transação?", a: "Não. A transação é assinada por você; qualquer alteração invalidaria a assinatura." },
    ],
    related: ["validadores", "finalidade-commitment", "gulf-stream", "clusters"],
    glossary: [
      { term: "JSON-RPC", definition: "Protocolo de chamadas remotas que usa mensagens em JSON." },
      { term: "Endpoint", definition: "Endereço (URL) onde um serviço RPC atende requisições." },
      { term: "WebSocket", definition: "Conexão persistente usada para receber notificações em tempo real." },
    ],
  },
  {
    slug: "stake-e-delegacao",
    title: "Stake e delegação",
    category: "staking-validadores",
    level: "intermediario",
    tldr: "Delegar stake é travar SOL em uma stake account apontada para um validador, ajudando a proteger a rede e ganhando recompensas.",
    analogy:
      "É como dar seu voto de confiança a um síndico, deixando um depósito em uma conta vinculada a ele. O dinheiro continua sendo seu e não vai para o bolso do síndico, mas aumenta o peso dele nas decisões. Em troca, você recebe parte do que ele ganha pelo trabalho.",
    body: [
      {
        heading: "A stake account",
        paragraphs: [
          "O SOL delegado fica em uma **stake account**, uma conta do Stake Program separada da sua carteira. Ela tem duas autoridades: a **stake authority**, que pode delegar e desativar, e a **withdraw authority**, que pode sacar os fundos.",
          "O SOL nunca é transferido ao validador; ele apenas \"aponta\" para a vote account escolhida.",
        ],
      },
      {
        heading: "Ativação e desativação por época",
        paragraphs: [
          "Mudanças de stake só valem nas **fronteiras de época**. Depois de delegar, o stake fica em **warmup** e começa a ativar na próxima época; ao desativar, passa por **cooldown** e só fica livre para saque após o fim da época.",
          "Quando muito stake muda ao mesmo tempo, a rede limita quanto pode ativar ou desativar por época, e o processo pode levar mais de uma época.",
        ],
      },
      {
        heading: "Riscos",
        paragraphs: [
          "O principal risco é escolher um validador com comissão alta ou que fica fora do ar, reduzindo suas recompensas. Hoje não existe **slashing** automático na mainnet, mas isso não dispensa a escolha cuidadosa do validador.",
        ],
      },
    ],
    keyFacts: [
      { term: "Programa", value: "Stake Program" },
      { term: "Autoridades", value: "Stake authority e withdraw authority" },
      { term: "Quando ativa", value: "Na próxima fronteira de época (warmup)" },
      { term: "Quando libera", value: "Após a fronteira de época seguinte à desativação (cooldown)" },
      { term: "Custódia", value: "O SOL continua sob suas autoridades" },
    ],
    steps: [
      { title: "Criar a stake account", description: "Crie uma conta de stake com SOL suficiente e defina as autoridades." },
      { title: "Delegar", description: "Aponte a stake account para a vote account de um validador escolhido." },
      { title: "Ativação", description: "Na próxima fronteira de época, o stake começa a ficar ativo e a render." },
      { title: "Recompensas", description: "A cada época, as recompensas são creditadas na própria stake account." },
      { title: "Desativar e sacar", description: "Desative o stake, espere o cooldown na fronteira de época e saque com a withdraw authority." },
    ],
    code: {
      lang: "bash",
      caption: "Criando e delegando uma stake account pela CLI",
      source: `solana-keygen new --no-bip39-passphrase -o stake.json

solana create-stake-account stake.json 10
solana delegate-stake stake.json <VOTE_ACCOUNT>

# Acompanhe o status de ativação
solana stake-account stake.json

# Mais tarde: desativar e sacar
solana deactivate-stake stake.json
solana withdraw-stake stake.json <DESTINO> 10`,
    },
    pitfalls: [
      "Esperar que o stake ative na hora: ele só começa na próxima fronteira de época.",
      "Perder a withdraw authority significa perder acesso aos fundos da stake account.",
      "Olhar só o APY anunciado e ignorar a comissão e o histórico de disponibilidade do validador.",
    ],
    faq: [
      { q: "Quanto tempo dura uma época?", a: "Uma época tem 432.000 slots, o que costuma dar cerca de dois dias." },
      { q: "Posso trocar de validador?", a: "Sim. Você pode desativar e delegar de novo, ou redelegar, respeitando as fronteiras de época." },
      { q: "O validador pode pegar meu SOL?", a: "Não. Ele não tem nenhuma das autoridades da sua stake account." },
    ],
    related: ["validadores", "inflacao-e-recompensas", "slots-blocos-epocas", "carteiras-e-keypairs"],
    glossary: [
      { term: "Stake account", definition: "Conta do Stake Program que guarda SOL delegado a um validador." },
      { term: "Warmup", definition: "Período de ativação gradual do stake nas fronteiras de época." },
      { term: "Cooldown", definition: "Período de desativação do stake até que possa ser sacado." },
      { term: "Withdraw authority", definition: "Chave que pode sacar SOL da stake account." },
    ],
  },
  {
    slug: "inflacao-e-recompensas",
    title: "Inflação e recompensas",
    category: "staking-validadores",
    level: "intermediario",
    tldr: "Novos SOL são emitidos por inflação decrescente e distribuídos por época a validadores e delegadores.",
    analogy:
      "Imagine uma cooperativa que, todo ano, cria novas cotas para remunerar quem ajuda a manter o negócio. No começo, cria bastante; com o passar dos anos, cria cada vez menos, até chegar a um ritmo baixo e constante. Quem não participa vê sua fatia diluir um pouco.",
    body: [
      {
        heading: "Cronograma de inflação",
        paragraphs: [
          "A inflação da Solana começou em **8% ao ano** e diminui **15% a cada ano** (a chamada desinflação), até atingir uma taxa terminal de longo prazo de **1,5% ao ano**.",
          "Os SOL novos são emitidos e distribuídos como recompensas de staking, não entregues a uma entidade central.",
        ],
      },
      {
        heading: "Distribuição por época",
        paragraphs: [
          "As recompensas são calculadas e pagas **a cada época**. O valor de cada validador depende do stake delegado e dos **créditos de voto** que ele acumulou ao votar corretamente.",
          "O validador retém sua **comissão** (um percentual) e o restante é creditado proporcionalmente nas stake accounts dos delegadores.",
        ],
      },
      {
        heading: "Outras fontes de renda",
        paragraphs: [
          "Além da inflação, líderes recebem parte das **taxas** das transações dos blocos que produzem, incluindo as priority fees. A combinação dessas fontes forma o rendimento total do staking.",
        ],
      },
    ],
    keyFacts: [
      { term: "Inflação inicial", value: "8% ao ano" },
      { term: "Desinflação", value: "−15% ao ano sobre a taxa anterior" },
      { term: "Taxa terminal", value: "1,5% ao ano" },
      { term: "Frequência de pagamento", value: "A cada época" },
      { term: "Parte do validador", value: "Comissão definida na vote account" },
    ],
    pitfalls: [
      "Achar que o rendimento é fixo: ele varia com a inflação do momento, o total em stake e o desempenho do validador.",
      "Ignorar que uma comissão de 100% significa que o delegador não recebe recompensas de inflação.",
    ],
    faq: [
      { q: "Quem não faz stake perde dinheiro?", a: "Não perde SOL, mas sua participação relativa no fornecimento total diminui com a emissão de novos SOL." },
      { q: "As recompensas caem na minha carteira?", a: "Elas são creditadas na própria stake account e passam a compor o stake automaticamente." },
    ],
    related: ["stake-e-delegacao", "validadores", "sol-e-lamports", "taxas-e-priority-fees"],
    glossary: [
      { term: "Desinflação", definition: "Redução gradual da taxa de inflação ao longo do tempo." },
      { term: "Comissão", definition: "Percentual das recompensas que o validador retém para si." },
      { term: "Créditos de voto", definition: "Pontos que um validador acumula por votos corretos, usados no cálculo das recompensas." },
    ],
  },
  {
    slug: "clientes-validadores",
    title: "Clientes de validador",
    category: "staking-validadores",
    level: "avancado",
    tldr: "Clientes são implementações do software do validador; ter vários independentes torna a rede mais resiliente.",
    analogy:
      "É como uma cidade abastecida por várias usinas de energia de fabricantes diferentes. Se um modelo de usina tiver um defeito, as outras continuam funcionando e a cidade não fica no escuro. Todas seguem as mesmas regras de rede elétrica, mas foram construídas de forma independente.",
    body: [
      {
        heading: "Agave",
        paragraphs: [
          "O **Agave** é o cliente mantido pela **Anza**, escrito em **Rust**. Ele deriva do cliente original da Solana e ainda é usado pela maior parte dos validadores.",
        ],
      },
      {
        heading: "Firedancer e Frankendancer",
        paragraphs: [
          "O **Firedancer** é um cliente escrito do zero em **C** pela **Jump Crypto**, focado em alto desempenho e em diversidade de código.",
          "O **Frankendancer** é uma versão híbrida: usa os componentes de rede e produção de blocos do Firedancer combinados com o runtime e o consenso do Agave. Ele serve como ponte enquanto o Firedancer completo amadurece.",
        ],
      },
      {
        heading: "Por que diversidade importa",
        paragraphs: [
          "Se quase todos os validadores rodam o mesmo código, um único bug pode parar a rede. Com clientes independentes, uma falha em um deles atinge apenas parte do stake, e a rede pode continuar operando.",
        ],
      },
    ],
    keyFacts: [
      { term: "Agave", value: "Anza, Rust" },
      { term: "Firedancer", value: "Jump Crypto, C" },
      { term: "Frankendancer", value: "Híbrido Firedancer + Agave" },
      { term: "Objetivo", value: "Diversidade de clientes e resiliência" },
    ],
    pitfalls: [
      "Supor que todos os clientes têm os mesmos recursos e parâmetros; consulte a documentação de cada um.",
      "Concentrar a maior parte do stake em um único cliente reduz o benefício da diversidade.",
    ],
    faq: [
      { q: "Usuários comuns precisam escolher um cliente?", a: "Não. A escolha é de quem opera validadores; carteiras e apps funcionam igual com qualquer cliente." },
      { q: "Os clientes produzem blocos diferentes?", a: "Não. Todos seguem o mesmo protocolo e precisam chegar ao mesmo estado." },
    ],
    evolving:
      "A distribuição de stake entre Agave, Frankendancer e Firedancer muda ao longo do tempo, e o Firedancer completo segue em adoção gradual na mainnet.",
    related: ["validadores", "alpenglow", "turbine", "o-que-e-solana"],
    glossary: [
      { term: "Cliente", definition: "Implementação de software que permite a um computador participar da rede." },
      { term: "Diversidade de clientes", definition: "Uso de várias implementações independentes para reduzir riscos." },
      { term: "Anza", definition: "Organização que desenvolve e mantém o cliente Agave." },
    ],
  },
];
