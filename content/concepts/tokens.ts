import type { Concept } from "@/lib/types";

export const tokens: Concept[] = [
  {
    slug: "spl-token",
    title: "SPL Token",
    category: "tokens",
    level: "iniciante",
    tldr: "O SPL Token é o programa padrão da Solana para criar e movimentar tokens fungíveis e não fungíveis.",
    analogy:
      "Imagine uma gráfica oficial que imprime qualquer tipo de vale ou ficha, mas sempre seguindo o mesmo molde. Quem quiser lançar uma moeda nova não precisa construir uma gráfica própria: basta pedir uma nova \"matriz\" à gráfica oficial. Assim, todas as fichas funcionam do mesmo jeito em qualquer carteira ou aplicativo.",
    body: [
      {
        heading: "Um programa compartilhado por todos",
        paragraphs: [
          "Na Solana, tokens não são criados escrevendo um programa novo para cada moeda. Existe um único **Token Program** (o programa SPL Token), já implantado na rede, que sabe criar, transferir, queimar e congelar tokens.",
          "Cada token novo é apenas um conjunto de **contas de dados** gerenciadas por esse programa. Isso garante que carteiras, exploradores e aplicativos entendam qualquer token sem código especial.",
        ],
      },
      {
        heading: "Mint e token accounts",
        paragraphs: [
          "Todo token tem uma conta **mint**, que guarda o fornecimento total, as casas decimais e quem pode emitir mais. Os saldos de cada pessoa ficam em **token accounts** separadas, uma por dono e por mint.",
          "Essa separação segue o **modelo de contas** da Solana: o programa contém a lógica e as contas guardam o estado.",
        ],
      },
      {
        heading: "Instruções principais",
        paragraphs: [
          "As instruções mais usadas são `InitializeMint`, `InitializeAccount`, `MintTo`, `Transfer` (ou `TransferChecked`), `Burn`, `Approve` e `FreezeAccount`. Todas são enviadas em transações comuns e pagam as mesmas taxas de qualquer transação.",
        ],
      },
    ],
    keyFacts: [
      { term: "Programa original", value: "Token Program (SPL Token)" },
      { term: "Versão com extensões", value: "Token-2022 (Token Extensions)" },
      { term: "Tamanho da conta mint", value: "82 bytes" },
      { term: "Tamanho da token account", value: "165 bytes" },
      { term: "Ferramenta de linha de comando", value: "spl-token CLI" },
    ],
    steps: [
      { title: "Criar o mint", description: "Use `spl-token create-token` para criar a conta mint com decimais e mint authority definidos." },
      { title: "Criar uma token account", description: "Use `spl-token create-account <MINT>` para abrir a conta que vai guardar o saldo da sua carteira." },
      { title: "Emitir tokens", description: "Com a mint authority, rode `spl-token mint <MINT> <QUANTIDADE>` para criar unidades novas." },
      { title: "Transferir", description: "Envie tokens para outra carteira com `spl-token transfer`, que cria a conta do destinatário se necessário." },
    ],
    code: {
      lang: "bash",
      caption: "Criando e emitindo um token na devnet com a CLI spl-token",
      source: `solana config set --url devnet
spl-token create-token --decimals 6
# Saída: Address: <MINT>

spl-token create-account <MINT>
spl-token mint <MINT> 1000
spl-token balance <MINT>

spl-token transfer <MINT> 10 <CARTEIRA_DESTINO> --fund-recipient`,
    },
    pitfalls: [
      "Esquecer as casas decimais: emitir \"1\" com 6 decimais na CLI equivale a 1.000.000 unidades mínimas na blockchain.",
      "Enviar tokens para o endereço de uma token account achando que é a carteira (ou vice-versa) pode gerar confusão; prefira sempre a ATA do destinatário.",
      "Cada token account criada exige um depósito de rent; abrir muitas contas tem custo.",
    ],
    faq: [
      { q: "Preciso programar em Rust para criar um token?", a: "Não. O programa SPL Token já existe na rede; basta enviar instruções a ele pela CLI ou por um SDK." },
      { q: "Qual a diferença entre SPL Token e Token-2022?", a: "O Token-2022 é um programa mais novo, compatível na estrutura básica, que adiciona extensões opcionais como taxas de transferência e metadados embutidos." },
    ],
    related: ["mint-e-token-accounts", "ata", "token-2022", "modelo-de-contas"],
    glossary: [
      { term: "SPL", definition: "Solana Program Library, coleção de programas oficiais e reutilizáveis da Solana." },
      { term: "Token fungível", definition: "Token em que todas as unidades são intercambiáveis entre si, como moedas." },
      { term: "Burn", definition: "Instrução que destrói unidades de um token, reduzindo o fornecimento." },
    ],
  },
  {
    slug: "mint-e-token-accounts",
    title: "Mint e token accounts",
    category: "tokens",
    level: "iniciante",
    tldr: "O mint define o token (fornecimento, decimais, autoridades) e cada token account guarda o saldo de um dono para um mint.",
    analogy:
      "Pense no mint como o Banco Central de uma moeda: ele sabe quanto dinheiro existe e quem pode imprimir mais. As token accounts são as contas correntes de cada pessoa, cada uma em uma única moeda. Para guardar duas moedas diferentes, você precisa de duas contas.",
    body: [
      {
        heading: "A conta mint",
        paragraphs: [
          "A conta mint ocupa **82 bytes** e guarda o `supply` (fornecimento total), o número de `decimals` e duas autoridades opcionais. Tokens no estilo do SOL usam 9 decimais; stablecoins costumam usar 6.",
          "A **mint authority** é quem pode emitir novas unidades. A **freeze authority** é quem pode congelar token accounts daquele mint. Ambas podem ser removidas para sempre (definidas como nenhuma).",
        ],
      },
      {
        heading: "A token account",
        paragraphs: [
          "Cada token account tem **165 bytes** de dados e registra o mint, o dono (`owner`), o saldo (`amount`), um delegado opcional e o estado (inicializada ou congelada).",
          "O dono de uma token account normalmente é uma carteira, mas também pode ser uma **PDA**, permitindo que um programa controle tokens.",
        ],
      },
      {
        heading: "Quem é dono de quê",
        paragraphs: [
          "Tecnicamente, tanto o mint quanto as token accounts pertencem ao **Token Program**: só ele pode alterar seus dados. O campo `owner` dentro da token account indica quem tem o direito de autorizar transferências.",
        ],
      },
    ],
    keyFacts: [
      { term: "Tamanho do mint", value: "82 bytes" },
      { term: "Tamanho da token account", value: "165 bytes" },
      { term: "Decimais comuns", value: "9 (estilo SOL) ou 6 (estilo stablecoin)" },
      { term: "Autoridades do mint", value: "mint authority e freeze authority" },
      { term: "Programa dono das contas", value: "Token Program ou Token-2022" },
    ],
    code: {
      lang: "bash",
      caption: "Inspecionando um mint e revogando a mint authority",
      source: `# Mostra supply, decimais e autoridades
spl-token display <MINT>

# Lista suas token accounts e saldos
spl-token accounts

# Remove a mint authority para sempre (fornecimento fixo)
spl-token authorize <MINT> mint --disable`,
    },
    pitfalls: [
      "Revogar a mint authority é irreversível: ninguém mais poderá emitir unidades daquele token.",
      "Uma freeze authority ativa permite que alguém congele seus saldos; verifique isso antes de confiar em um token.",
      "O saldo é armazenado como número inteiro de unidades mínimas; a interface é que divide por 10 elevado aos decimais.",
    ],
    faq: [
      { q: "Uma carteira pode ter várias token accounts do mesmo mint?", a: "Sim, mas o padrão é usar uma só, a Associated Token Account (ATA), para facilitar a descoberta." },
      { q: "Posso fechar uma token account vazia?", a: "Sim. Com saldo zero, a instrução `CloseAccount` encerra a conta e devolve o depósito de rent ao destino escolhido." },
    ],
    related: ["spl-token", "ata", "rent", "pda"],
    glossary: [
      { term: "Mint", definition: "Conta que define um token: fornecimento, decimais e autoridades." },
      { term: "Mint authority", definition: "Chave autorizada a emitir novas unidades do token." },
      { term: "Freeze authority", definition: "Chave autorizada a congelar e descongelar token accounts de um mint." },
      { term: "Decimals", definition: "Número de casas decimais usado para exibir o saldo de um token." },
    ],
  },
  {
    slug: "ata",
    title: "Associated Token Account (ATA)",
    category: "tokens",
    level: "iniciante",
    tldr: "A ATA é a token account padrão de uma carteira para um mint, com endereço calculado de forma determinística.",
    analogy:
      "É como se cada pessoa tivesse uma caixa postal para cada moeda, com o número da caixa calculado a partir do nome dela e do nome da moeda. Quem quiser enviar algo não precisa perguntar o número: basta fazer a conta. E se a caixa ainda não existir, quem envia pode pedir para criá-la.",
    body: [
      {
        heading: "Endereço previsível",
        paragraphs: [
          "O endereço de uma ATA é uma **PDA** derivada de três sementes: o endereço da carteira, o ID do Token Program usado e o endereço do mint. Qualquer aplicativo consegue calcular esse endereço sem consultar a rede.",
          "Isso resolve um problema prático: sem a ATA, um remetente não saberia em qual token account depositar os tokens de alguém.",
        ],
      },
      {
        heading: "O programa Associated Token Account",
        paragraphs: [
          "Um programa próprio, o **Associated Token Account Program**, cria a ATA no endereço correto e a inicializa via CPI no Token Program. A instrução `CreateIdempotent` não falha se a conta já existir.",
          "Quem paga a criação deposita o rent da conta de 165 bytes, que pode ser o próprio remetente de uma transferência.",
        ],
      },
    ],
    keyFacts: [
      { term: "Sementes da derivação", value: "carteira, Token Program, mint" },
      { term: "Tipo de endereço", value: "PDA (sem chave privada)" },
      { term: "Contas por (carteira, mint)", value: "1 ATA por programa de token" },
      { term: "Instrução recomendada", value: "CreateIdempotent" },
    ],
    code: {
      lang: "ts",
      caption: "Calculando o endereço de uma ATA com @solana/spl-token",
      source: `import { PublicKey } from "@solana/web3.js";
import {
  getAssociatedTokenAddressSync,
  TOKEN_PROGRAM_ID,
} from "@solana/spl-token";

const carteira = new PublicKey("<ENDERECO_DA_CARTEIRA>");
const mint = new PublicKey("<ENDERECO_DO_MINT>");

const ata = getAssociatedTokenAddressSync(
  mint,
  carteira,
  false,
  TOKEN_PROGRAM_ID
);
console.log("ATA:", ata.toBase58());`,
    },
    pitfalls: [
      "A mesma carteira tem ATAs diferentes para o Token Program e para o Token-2022; use o programa correto do mint.",
      "Enviar tokens para a ATA de um endereço que já é uma PDA exige o parâmetro que permite dono fora da curva (`allowOwnerOffCurve`).",
      "Não confunda o endereço da carteira com o endereço da ATA: são contas diferentes.",
    ],
    faq: [
      { q: "Quem paga pela criação da ATA do destinatário?", a: "Quem envia a instrução de criação. Em transferências, é comum o remetente pagar o rent para criar a conta do destinatário." },
      { q: "Preciso usar ATA obrigatoriamente?", a: "Não, mas é o padrão de fato. Carteiras e aplicativos esperam encontrar os saldos nas ATAs." },
    ],
    related: ["mint-e-token-accounts", "pda", "cpi", "spl-token"],
    glossary: [
      { term: "ATA", definition: "Associated Token Account, a token account padrão de uma carteira para um mint." },
      { term: "Derivação determinística", definition: "Cálculo que sempre gera o mesmo endereço a partir das mesmas entradas." },
      { term: "Idempotente", definition: "Operação que pode ser repetida sem mudar o resultado nem gerar erro." },
    ],
  },
  {
    slug: "token-2022",
    title: "Token-2022 (Token Extensions)",
    category: "tokens",
    level: "intermediario",
    tldr: "O Token-2022 é um programa de tokens que adiciona extensões opcionais, como taxas de transferência e metadados embutidos.",
    analogy:
      "Pense em um carro básico e no mesmo modelo com opcionais de fábrica. O motor é o mesmo, mas você escolhe na hora da compra se quer ar-condicionado, teto solar ou câmera de ré. No Token-2022, os opcionais são as extensões, escolhidas ao criar o mint.",
    body: [
      {
        heading: "Um programa novo, compatível na base",
        paragraphs: [
          "O Token-2022, também chamado de **Token Extensions**, é um programa separado do Token Program original, com outro ID. As instruções básicas (emitir, transferir, queimar) funcionam do mesmo jeito.",
          "A diferença está nas **extensões**: dados extras anexados ao mint ou à token account, que ativam comportamentos novos sem precisar escrever um programa próprio.",
        ],
      },
      {
        heading: "Extensões mais conhecidas",
        paragraphs: [
          "No mint: **transfer fees** (taxa cobrada em cada transferência), **transfer hooks** (chama um programa seu a cada transferência), **metadata pointer** e **token metadata** (nome, símbolo e URI dentro do próprio mint), **interest-bearing** (exibição de juros), **permanent delegate** e **non-transferable** (tokens intransferíveis).",
          "Também há **confidential transfers**, que escondem os valores transferidos usando criptografia, e extensões de conta como **memo obrigatório** e **CPI guard**.",
        ],
      },
      {
        heading: "Escolha na criação",
        paragraphs: [
          "A maioria das extensões de mint precisa ser definida **antes** de inicializar o mint, porque muda o tamanho da conta. Por isso, planeje as extensões com cuidado antes de lançar o token.",
        ],
      },
    ],
    keyFacts: [
      { term: "Nome oficial", value: "Token Extensions Program" },
      { term: "ID do programa", value: "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb" },
      { term: "Extensões populares", value: "transfer fee, transfer hook, metadata, non-transferable" },
      { term: "Compatibilidade", value: "Mesmas instruções básicas do SPL Token" },
    ],
    steps: [
      { title: "Escolher extensões", description: "Decida quais comportamentos o token precisa (taxa, metadados, intransferível etc.)." },
      { title: "Criar o mint com extensões", description: "Use `spl-token --program-2022 create-token` com as flags das extensões desejadas." },
      { title: "Inicializar metadados", description: "Se usar token metadata, grave nome, símbolo e URI no próprio mint." },
      { title: "Emitir e distribuir", description: "Crie as ATAs (do Token-2022) e emita os tokens normalmente." },
    ],
    code: {
      lang: "bash",
      caption: "Criando um token com taxa de transferência e metadados embutidos",
      source: `# Taxa de 0,5% (50 basis points), com teto de 5000 unidades mínimas
spl-token --program-2022 create-token \\
  --transfer-fee-basis-points 50 \\
  --transfer-fee-maximum-fee 5000

# Mint com metadados no próprio mint
spl-token --program-2022 create-token --enable-metadata
spl-token initialize-metadata <MINT> "Meu Token" "MTK" "https://exemplo.com/meta.json"`,
    },
    pitfalls: [
      "Nem todo aplicativo suporta todas as extensões; transfer hooks e confidential transfers podem exigir integração específica.",
      "A ATA de um mint Token-2022 é derivada com o ID do Token-2022, não com o do Token Program original.",
      "Extensões como permanent delegate dão poder enorme ao emissor; usuários devem verificá-las antes de confiar no token.",
    ],
    faq: [
      { q: "Posso adicionar uma extensão a um mint que já existe?", a: "Em geral, não. A maioria das extensões de mint precisa ser configurada na criação." },
      { q: "Um token do programa original pode virar Token-2022?", a: "Não diretamente. São programas diferentes; seria preciso criar um mint novo e migrar os saldos." },
    ],
    evolving:
      "O conjunto de extensões e o suporte delas em carteiras e aplicativos continuam crescendo; confira a documentação oficial para o estado atual.",
    related: ["spl-token", "mint-e-token-accounts", "ata", "cpi"],
    glossary: [
      { term: "Extensão", definition: "Dado e comportamento opcional anexado a um mint ou token account no Token-2022." },
      { term: "Transfer hook", definition: "Extensão que invoca um programa definido pelo emissor a cada transferência." },
      { term: "Basis point", definition: "Um centésimo de 1%; 50 basis points equivalem a 0,5%." },
      { term: "Confidential transfer", definition: "Transferência em que os valores ficam ocultos por criptografia." },
    ],
  },
  {
    slug: "nfts",
    title: "NFTs",
    category: "tokens",
    level: "iniciante",
    tldr: "Na Solana, um NFT é um mint com fornecimento 1 e 0 decimais, acompanhado de metadados que descrevem o item.",
    analogy:
      "Um NFT é como um certificado numerado de uma obra de arte, do qual existe uma única via. O certificado (o token) é registrado em cartório, e a descrição da obra, com nome e foto, fica anexada a ele. Quem tem o certificado é o dono reconhecido.",
    body: [
      {
        heading: "Um token que só existe uma vez",
        paragraphs: [
          "Tecnicamente, um NFT usa a mesma infraestrutura dos outros tokens: um **mint** e uma **token account**. A diferença é que o mint tem **0 decimais** e **fornecimento 1**, e a mint authority é removida para que ninguém emita uma segunda unidade.",
          "Quem possui a token account com saldo 1 é o dono do NFT.",
        ],
      },
      {
        heading: "Metadados",
        paragraphs: [
          "Nome, símbolo, imagem e atributos ficam em **metadados**. Parte deles fica na blockchain (como nome e uma URI), e a URI aponta para um arquivo JSON com a imagem e os detalhes.",
          "Esses metadados podem ser guardados em uma conta separada, seguindo um padrão de metadados amplamente usado, ou diretamente no mint usando as extensões do **Token-2022**.",
        ],
      },
      {
        heading: "Coleções",
        paragraphs: [
          "NFTs relacionados podem ser agrupados em uma **coleção**, verificada por quem a criou. Isso ajuda carteiras e marketplaces a distinguirem itens autênticos de cópias.",
        ],
      },
    ],
    keyFacts: [
      { term: "Fornecimento", value: "1" },
      { term: "Decimais", value: "0" },
      { term: "Mint authority", value: "Removida após a emissão" },
      { term: "Metadados", value: "Nome, símbolo, URI e atributos" },
    ],
    code: {
      lang: "bash",
      caption: "Um NFT mínimo com a CLI spl-token (sem metadados)",
      source: `spl-token create-token --decimals 0
spl-token create-account <MINT>
spl-token mint <MINT> 1

# Garante que nunca haverá uma segunda unidade
spl-token authorize <MINT> mint --disable`,
    },
    pitfalls: [
      "Se a imagem fica em um servidor comum, ela pode sumir; o token continua existindo, mas sem a arte.",
      "Verifique a coleção: qualquer pessoa pode criar um NFT com o mesmo nome e imagem de outro.",
      "Criar milhares de NFTs tradicionais custa caro em rent; para grandes volumes, considere NFTs comprimidos.",
    ],
    faq: [
      { q: "Um NFT é diferente de um token comum para a rede?", a: "Não em essência. É um token SPL com regras específicas: 0 decimais, fornecimento 1 e emissão encerrada." },
      { q: "Onde fica a imagem do NFT?", a: "Normalmente fora da blockchain, em um arquivo apontado pela URI dos metadados." },
    ],
    related: ["spl-token", "compressed-nfts", "token-2022", "mint-e-token-accounts"],
    glossary: [
      { term: "NFT", definition: "Token não fungível: cada unidade é única e não intercambiável." },
      { term: "URI", definition: "Endereço que aponta para o arquivo de metadados (JSON) do NFT." },
      { term: "Coleção", definition: "Agrupamento verificado de NFTs relacionados." },
    ],
  },
  {
    slug: "compressed-nfts",
    title: "NFTs comprimidos (cNFTs)",
    category: "tokens",
    level: "avancado",
    tldr: "NFTs comprimidos guardam só uma raiz de Merkle na cadeia e os dados no ledger, barateando muito a emissão em massa.",
    analogy:
      "Em vez de alugar um cofre para cada documento, você guarda todos em um arquivo público e registra no cartório apenas uma \"impressão digital\" do arquivo inteiro. Para provar que um documento está lá, você mostra o documento e um caminho de verificação até essa impressão digital.",
    body: [
      {
        heading: "Compressão de estado",
        paragraphs: [
          "Os cNFTs usam **state compression**: em vez de criar contas para cada NFT, os dados são agrupados em uma **árvore de Merkle concorrente**. Só a **raiz** da árvore fica guardada em uma conta na blockchain.",
          "Os dados completos de cada NFT são registrados no **ledger** (histórico de transações), que é muito mais barato do que manter contas pagando rent.",
        ],
      },
      {
        heading: "Por que concorrente?",
        paragraphs: [
          "Uma árvore de Merkle comum quebraria se duas alterações chegassem no mesmo bloco. A versão **concorrente** guarda um pequeno histórico de mudanças recentes, permitindo várias atualizações seguidas sem invalidar as provas.",
        ],
      },
      {
        heading: "Leitura via indexadores",
        paragraphs: [
          "Como os dados não estão em contas, aplicativos usam provedores RPC que indexam o ledger e oferecem a **DAS API** (Digital Asset Standard). Para transferir um cNFT, é preciso enviar a **prova de Merkle** junto da transação.",
          "O programa de referência para cNFTs é o **Metaplex Bubblegum**, que usa o programa de compressão de contas da Solana.",
        ],
      },
    ],
    keyFacts: [
      { term: "Técnica", value: "State compression com árvore de Merkle concorrente" },
      { term: "Na cadeia", value: "Apenas a raiz da árvore (e buffer de mudanças)" },
      { term: "Dados completos", value: "Registrados no ledger" },
      { term: "Programa de referência", value: "Metaplex Bubblegum" },
      { term: "Leitura", value: "RPC com DAS API (indexadores)" },
    ],
    steps: [
      { title: "Criar a árvore", description: "Aloque uma conta de árvore de Merkle com profundidade e buffer adequados à quantidade de NFTs." },
      { title: "Emitir na árvore", description: "Cada emissão adiciona uma folha à árvore e registra os dados do NFT no ledger." },
      { title: "Indexar", description: "Provedores RPC leem o ledger e reconstroem o estado de cada cNFT." },
      { title: "Transferir com prova", description: "Para transferir, o app busca a prova de Merkle no indexador e a envia na transação." },
    ],
    pitfalls: [
      "Sem um RPC com suporte à DAS API, seu aplicativo não consegue listar nem provar a posse dos cNFTs.",
      "O tamanho da árvore é definido na criação; uma árvore pequena demais enche e não pode crescer.",
      "Provas longas ocupam espaço na transação; árvores muito profundas podem exigir uma canopy maior.",
    ],
    faq: [
      { q: "Quanto mais barato é um cNFT?", a: "Emitir em massa pode custar uma fração mínima do custo de NFTs tradicionais, porque não há rent por conta individual." },
      { q: "Um cNFT é menos seguro?", a: "A raiz na cadeia garante a integridade dos dados; a diferença é que a leitura depende de indexadores do ledger." },
    ],
    related: ["nfts", "rpc", "rent", "modelo-de-contas"],
    glossary: [
      { term: "Árvore de Merkle", definition: "Estrutura que resume muitos dados em um único hash chamado raiz." },
      { term: "Prova de Merkle", definition: "Lista de hashes que demonstra que um dado pertence a uma árvore." },
      { term: "Canopy", definition: "Parte superior da árvore guardada na conta para encurtar as provas." },
      { term: "DAS API", definition: "Interface de RPC para consultar ativos digitais, incluindo comprimidos." },
    ],
  },
];
