import type { Concept } from "@/lib/types";

export const transacoesFees: Concept[] = [
  {
    slug: "transacoes-e-instrucoes",
    title: "Transações e instruções",
    category: "transacoes-fees",
    level: "iniciante",
    tldr: "Uma transação é um pacote assinado de instruções que a rede executa de forma atômica: ou tudo dá certo, ou nada acontece.",
    analogy:
      "Pense num envelope com várias ordens de serviço dentro, assinado por você. O banco só abre o envelope se a assinatura conferir e executa as ordens na sequência. Se uma ordem falhar, nenhuma delas vale.",
    body: [
      {
        heading: "Instruções: a menor unidade de ação",
        paragraphs: [
          "Uma **instrução** diz a um programa o que fazer. Ela tem três partes: o **program id**, a lista de **contas** envolvidas (marcando quais assinam e quais são graváveis) e um vetor de **dados** com os parâmetros.",
          "Exemplos: \"transferir 1 SOL\" para o System Program ou \"transferir 10 tokens\" para o programa de tokens.",
        ],
      },
      {
        heading: "Transações: instruções empacotadas",
        paragraphs: [
          "Uma **transação** reúne uma ou mais instruções, as **assinaturas** necessárias e uma **mensagem** com a lista de contas, um blockhash recente e as instruções compiladas.",
          "As instruções rodam em ordem e de forma **atômica**. O tamanho máximo de uma transação é **1.232 bytes**, o que limita quantas contas e instruções cabem nela.",
        ],
      },
      {
        heading: "Por que declarar as contas antes",
        paragraphs: [
          "Como cada transação lista de antemão as contas que lê e escreve, o runtime (Sealevel) consegue executar em paralelo transações que não mexem nas mesmas contas graváveis.",
        ],
      },
    ],
    keyFacts: [
      { term: "Tamanho máximo", value: "1.232 bytes" },
      { term: "Partes da instrução", value: "program id, contas, dados" },
      { term: "Execução", value: "Sequencial e atômica" },
      { term: "Taxa base", value: "5.000 lamports por assinatura" },
    ],
    steps: [
      { title: "Montar", description: "O cliente cria as instruções e as junta numa mensagem com um blockhash recente." },
      { title: "Assinar", description: "Cada signer exigido assina a mensagem com sua chave privada." },
      { title: "Enviar", description: "A transação vai para um RPC, que a encaminha ao líder atual e aos próximos." },
      { title: "Executar", description: "O líder verifica assinaturas, cobra a taxa e executa as instruções em ordem." },
      { title: "Confirmar", description: "O bloco é votado pelos validadores até atingir o nível de commitment desejado." },
    ],
    pitfalls: [
      "Ultrapassar 1.232 bytes ao incluir muitas contas; considere lookup tables.",
      "Esquecer de marcar uma conta como gravável ou signer, fazendo a instrução falhar.",
      "Achar que uma transação que falhou não cobra nada: a taxa é cobrada mesmo em caso de erro de execução.",
    ],
    faq: [
      {
        q: "Uma transação pode chamar vários programas?",
        a: "Sim. Cada instrução pode apontar para um programa diferente, e todas rodam na mesma transação.",
      },
      {
        q: "Se a segunda instrução falhar, a primeira vale?",
        a: "Não. A transação é atômica: qualquer falha reverte todas as mudanças.",
      },
    ],
    related: ["assinaturas", "blockhash-recente", "sealevel", "finalidade-commitment"],
    glossary: [
      { term: "Instrução", definition: "Chamada a um programa com contas e dados de entrada." },
      { term: "Mensagem", definition: "Parte assinada da transação: contas, blockhash e instruções." },
      { term: "Atomicidade", definition: "Propriedade de executar tudo ou nada." },
    ],
  },
  {
    slug: "assinaturas",
    title: "Assinaturas",
    category: "transacoes-fees",
    level: "iniciante",
    tldr: "Assinaturas ed25519 de 64 bytes provam que os donos das chaves autorizaram a transação; a primeira vira o id da transação.",
    analogy:
      "É como assinar um cheque. A assinatura prova que foi você quem autorizou e impede que alguém altere o valor depois. O número que identifica o cheque no extrato é justamente a sua primeira assinatura.",
    body: [
      {
        heading: "Quem precisa assinar",
        paragraphs: [
          "Toda conta marcada como **signer** na mensagem precisa assinar. O primeiro signer é o **fee payer**, que paga a taxa da transação.",
          "Cada assinatura é um **ed25519** de 64 bytes calculado sobre a mensagem inteira. Se qualquer byte da mensagem mudar, a assinatura deixa de ser válida.",
        ],
      },
      {
        heading: "A assinatura como identificador",
        paragraphs: [
          "A **primeira assinatura** da transação é usada como seu **id**. É esse valor (em base58) que você cola num explorer para acompanhar a transação.",
          "Como o blockhash recente faz parte da mensagem, duas transações idênticas em momentos diferentes geram assinaturas diferentes, o que ajuda a evitar duplicidade.",
        ],
      },
    ],
    keyFacts: [
      { term: "Algoritmo", value: "ed25519" },
      { term: "Tamanho", value: "64 bytes por assinatura" },
      { term: "Id da transação", value: "Primeira assinatura" },
      { term: "Custo", value: "5.000 lamports de taxa base por assinatura" },
    ],
    pitfalls: [
      "Alterar a transação depois de assinada: todas as assinaturas precisam ser refeitas.",
      "Esquecer um signer exigido por alguma instrução, causando erro de assinatura ausente.",
      "Expor a chave privada para \"assinar mais rápido\": nunca compartilhe sua chave.",
    ],
    faq: [
      {
        q: "Por que transações com mais signers custam mais?",
        a: "A taxa base é cobrada por assinatura: 5.000 lamports para cada uma.",
      },
      {
        q: "Um PDA pode assinar a transação?",
        a: "Não diretamente; PDAs só \"assinam\" dentro de CPIs feitas pelo programa que os derivou.",
      },
    ],
    related: ["transacoes-e-instrucoes", "carteiras-e-keypairs", "taxas-e-priority-fees", "pda"],
    glossary: [
      { term: "Signer", definition: "Conta cuja chave privada precisa assinar a transação." },
      { term: "Fee payer", definition: "Primeiro signer, responsável por pagar as taxas." },
      { term: "ed25519", definition: "Esquema de assinatura digital usado pela Solana." },
    ],
  },
  {
    slug: "blockhash-recente",
    title: "Blockhash recente",
    category: "transacoes-fees",
    level: "intermediario",
    tldr: "Toda transação inclui um blockhash recente que funciona como prazo de validade de cerca de 150 blocos.",
    analogy:
      "É como um cupom de desconto com data de validade. Se você demorar demais para usar, ele expira e precisa pegar outro. A validade curta também impede que alguém reutilize o mesmo cupom meses depois.",
    body: [
      {
        heading: "Para que serve",
        paragraphs: [
          "O **recent blockhash** é o hash de um bloco recente incluído na mensagem. Ele cumpre duas funções: dar um **prazo de validade** à transação e ajudar a rede a detectar **transações duplicadas**.",
          "Os validadores lembram as transações processadas dentro dessa janela; uma cópia com a mesma assinatura é rejeitada.",
        ],
      },
      {
        heading: "Janela de validade",
        paragraphs: [
          "Um blockhash é aceito por cerca de **150 blocos**, o que dá algo como **60 a 90 segundos**. Depois disso, a transação expira e nunca mais será processada.",
          "Por isso, carteiras e SDKs buscam o blockhash logo antes de assinar e acompanham o `lastValidBlockHeight` para saber quando desistir e reenviar.",
        ],
      },
    ],
    keyFacts: [
      { term: "Validade", value: "~150 blocos" },
      { term: "Tempo aproximado", value: "60–90 segundos" },
      { term: "Funções", value: "Expiração e deduplicação" },
    ],
    code: {
      lang: "ts",
      caption: "Buscando o blockhash e confirmando dentro da janela",
      source: `const { blockhash, lastValidBlockHeight } =
  await connection.getLatestBlockhash("confirmed");

tx.recentBlockhash = blockhash;
tx.feePayer = payer.publicKey;
tx.sign(payer);

const sig = await connection.sendRawTransaction(tx.serialize());
await connection.confirmTransaction(
  { signature: sig, blockhash, lastValidBlockHeight },
  "confirmed"
);`,
    },
    pitfalls: [
      "Buscar o blockhash muito antes de assinar (por exemplo, esperando o usuário) e a transação expirar.",
      "Reenviar uma transação expirada sem trocar o blockhash e assinar de novo.",
      "Usar um blockhash de commitment `processed`, que pode vir de um bloco descartado.",
    ],
    faq: [
      {
        q: "Minha transação expirou. Perdi a taxa?",
        a: "Não. Transação expirada não foi processada, então nada foi cobrado.",
      },
      {
        q: "E se eu precisar assinar com horas de antecedência?",
        a: "Use um durable nonce no lugar do blockhash recente.",
      },
    ],
    related: ["durable-nonce", "transacoes-e-instrucoes", "slots-blocos-epocas", "finalidade-commitment"],
    glossary: [
      { term: "Recent blockhash", definition: "Hash de um bloco recente que define a validade da transação." },
      { term: "lastValidBlockHeight", definition: "Última altura de bloco em que a transação ainda pode ser aceita." },
    ],
  },
  {
    slug: "versioned-transactions-alt",
    title: "Versioned transactions e Address Lookup Tables",
    category: "transacoes-fees",
    level: "avancado",
    tldr: "Transações v0 usam Address Lookup Tables para citar contas por índice de 1 byte, cabendo muito mais contas em 1.232 bytes.",
    analogy:
      "Em vez de escrever o endereço completo de cada amigo em todo convite, você cria uma agenda numerada e escreve só \"amigo nº 7\". O convite fica curtinho, e quem recebe consulta a agenda para saber o endereço completo.",
    body: [
      {
        heading: "O problema do espaço",
        paragraphs: [
          "Cada endereço de conta ocupa 32 bytes, e a transação inteira tem no máximo **1.232 bytes**. Operações que envolvem muitas contas, como rotas de swap, esbarram rapidamente nesse limite.",
        ],
      },
      {
        heading: "Address Lookup Tables",
        paragraphs: [
          "Uma **Address Lookup Table (ALT)** é uma conta on-chain que guarda uma lista de endereços, até **256 por tabela**. A transação passa a citar essas contas por um **índice de 1 byte** em vez dos 32 bytes completos.",
          "Signers continuam precisando aparecer com o endereço completo; as tabelas economizam espaço nas demais contas.",
        ],
      },
      {
        heading: "Transações versionadas",
        paragraphs: [
          "Para usar ALTs é preciso o formato **v0** de transação, criado com `VersionedTransaction` e `TransactionMessage.compileToV0Message`. O formato antigo passou a ser chamado de **legacy**.",
          "RPCs e carteiras precisam suportar versões: ao buscar transações, informe `maxSupportedTransactionVersion: 0`.",
        ],
      },
    ],
    keyFacts: [
      { term: "Formato", value: "v0 (o antigo é legacy)" },
      { term: "Endereços por tabela", value: "Até 256" },
      { term: "Referência na transação", value: "Índice de 1 byte (vs. 32 bytes)" },
      { term: "Tamanho máximo da transação", value: "1.232 bytes (inalterado)" },
    ],
    code: {
      lang: "ts",
      caption: "Montando uma transação v0 com lookup table",
      source: `import { TransactionMessage, VersionedTransaction } from "@solana/web3.js";

const lookup = (await connection.getAddressLookupTable(altAddress)).value!;
const { blockhash } = await connection.getLatestBlockhash();

const message = new TransactionMessage({
  payerKey: payer.publicKey,
  recentBlockhash: blockhash,
  instructions,
}).compileToV0Message([lookup]);

const tx = new VersionedTransaction(message);
tx.sign([payer]);
await connection.sendTransaction(tx);`,
    },
    pitfalls: [
      "Usar uma tabela recém-estendida no mesmo slot: novos endereços só ficam utilizáveis depois de um slot.",
      "Esquecer `maxSupportedTransactionVersion` ao consultar transações, recebendo erro para transações v0.",
      "Esperar que a ALT reduza o espaço dos signers: eles sempre vão com endereço completo.",
    ],
    faq: [
      {
        q: "Preciso criar minha própria lookup table?",
        a: "Não necessariamente; muitos protocolos publicam tabelas que você pode reutilizar.",
      },
      {
        q: "Transações legacy ainda funcionam?",
        a: "Sim. Os dois formatos convivem; v0 só é necessário para usar lookup tables.",
      },
    ],
    related: ["transacoes-e-instrucoes", "sdks-javascript", "modelo-de-contas"],
    glossary: [
      { term: "ALT", definition: "Address Lookup Table: conta com lista de endereços referenciáveis por índice." },
      { term: "v0", definition: "Versão de transação que suporta lookup tables." },
      { term: "Legacy", definition: "Formato original de transação, sem versão." },
    ],
  },
  {
    slug: "compute-units",
    title: "Compute units",
    category: "transacoes-fees",
    level: "intermediario",
    tldr: "Compute units medem o trabalho computacional de uma transação, com limite padrão por instrução e teto de 1,4 milhão por transação.",
    analogy:
      "É como um cartão de crédito com limite. Cada operação do programa gasta um pouco do limite; se passar do teto, a compra é recusada. Você pode pedir um limite maior, até o máximo que o banco permite.",
    body: [
      {
        heading: "O que são",
        paragraphs: [
          "Cada operação executada por um programa (cálculos, leituras, chamadas de sistema) consome **compute units (CU)**. Elas garantem que nenhuma transação ocupe o validador por tempo demais.",
          "Se a transação estourar o orçamento, ela falha, mas a taxa é cobrada mesmo assim.",
        ],
      },
      {
        heading: "Limites e ajuste",
        paragraphs: [
          "Por padrão, cada instrução recebe **200.000 CU**, e a transação inteira pode usar no máximo **1.400.000 CU**.",
          "Com o **ComputeBudgetProgram** você define um limite explícito via `setComputeUnitLimit`. Pedir só o necessário melhora as chances de inclusão no bloco e reduz o custo da priority fee.",
        ],
      },
    ],
    keyFacts: [
      { term: "Padrão por instrução", value: "200.000 CU" },
      { term: "Máximo por transação", value: "1.400.000 CU" },
      { term: "Ajuste", value: "ComputeBudgetProgram.setComputeUnitLimit" },
    ],
    code: {
      lang: "ts",
      caption: "Definindo o limite de compute units",
      source: `import { ComputeBudgetProgram, Transaction } from "@solana/web3.js";

const tx = new Transaction().add(
  ComputeBudgetProgram.setComputeUnitLimit({ units: 120_000 }),
  minhaInstrucao
);`,
    },
    pitfalls: [
      "Definir um limite baixo demais e a transação falhar por falta de CU.",
      "Pedir 1.400.000 CU sem necessidade, pagando priority fee maior à toa.",
      "Esquecer que CPIs consomem do mesmo orçamento da transação.",
    ],
    faq: [
      {
        q: "Como sei quantas CU minha transação usa?",
        a: "Simule com `simulateTransaction`; a resposta informa as unidades consumidas.",
      },
      {
        q: "Compute units são cobradas diretamente?",
        a: "A taxa base não depende de CU, mas a priority fee é calculada sobre o limite de CU pedido.",
      },
    ],
    related: ["taxas-e-priority-fees", "cpi", "transacoes-e-instrucoes"],
    glossary: [
      { term: "Compute unit (CU)", definition: "Unidade de medida do trabalho computacional de uma transação." },
      { term: "ComputeBudgetProgram", definition: "Programa nativo usado para ajustar limite e preço de CU." },
    ],
  },
  {
    slug: "taxas-e-priority-fees",
    title: "Taxas e priority fees",
    category: "transacoes-fees",
    level: "intermediario",
    tldr: "Cada transação paga 5.000 lamports por assinatura e pode adicionar uma priority fee para furar a fila em momentos de disputa.",
    analogy:
      "É como enviar uma encomenda pelos Correios. Existe a tarifa básica, que todo mundo paga. Se você quer prioridade, paga um adicional de expresso, proporcional ao tamanho do pacote.",
    body: [
      {
        heading: "Taxa base",
        paragraphs: [
          "A **taxa base** é de **5.000 lamports por assinatura**. Uma transação simples com um único signer custa 0,000005 SOL.",
          "Metade da taxa base é **queimada** (sai de circulação) e a outra metade vai para o **líder** que produziu o bloco.",
        ],
      },
      {
        heading: "Priority fee",
        paragraphs: [
          "A **priority fee** é opcional e aumenta a chance de a transação ser incluída quando há disputa, por exemplo em contas muito usadas.",
          "Ela é calculada como **limite de CU × preço por CU**, sendo o preço definido em **micro-lamports** (milionésimos de lamport) por CU. Desde a SIMD-0096, **100% da priority fee vai para o líder**.",
        ],
      },
      {
        heading: "Como definir",
        paragraphs: [
          "Use `ComputeBudgetProgram.setComputeUnitPrice` para o preço e `setComputeUnitLimit` para o limite. Muitos RPCs oferecem estimativas de preço com base nas transações recentes.",
        ],
      },
    ],
    keyFacts: [
      { term: "Taxa base", value: "5.000 lamports por assinatura" },
      { term: "Destino da taxa base", value: "50% queimada, 50% para o líder" },
      { term: "Priority fee", value: "Limite de CU × preço (micro-lamports/CU)" },
      { term: "Destino da priority fee", value: "100% para o líder (SIMD-0096)" },
    ],
    steps: [
      { title: "Simular", description: "Descubra quantas CU a transação consome." },
      { title: "Definir o limite", description: "Adicione `setComputeUnitLimit` com uma pequena margem." },
      { title: "Definir o preço", description: "Adicione `setComputeUnitPrice` com base na demanda atual." },
      { title: "Calcular o total", description: "Taxa = 5.000 × assinaturas + limite × preço ÷ 1.000.000 lamports." },
    ],
    code: {
      lang: "ts",
      caption: "Adicionando priority fee a uma transação",
      source: `import { ComputeBudgetProgram, Transaction } from "@solana/web3.js";

// 200.000 CU × 10.000 micro-lamports = 2.000 lamports de priority fee
const tx = new Transaction().add(
  ComputeBudgetProgram.setComputeUnitLimit({ units: 200_000 }),
  ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 10_000 }),
  minhaInstrucao
);`,
    },
    pitfalls: [
      "Confundir micro-lamports com lamports e pagar 1.000.000 de vezes mais do que pretendia.",
      "Definir preço sem definir limite: a fee é calculada sobre o limite, que por padrão pode ser alto.",
      "Achar que priority fee garante inclusão: ela só aumenta a prioridade.",
    ],
    faq: [
      {
        q: "Quanto custa uma transferência simples?",
        a: "5.000 lamports (0,000005 SOL) sem priority fee.",
      },
      {
        q: "Quem paga as taxas?",
        a: "O fee payer, que é o primeiro signer da transação.",
      },
      {
        q: "Uma transação que falha paga taxa?",
        a: "Sim. Se ela foi processada, a taxa é cobrada mesmo que a execução falhe.",
      },
    ],
    related: ["compute-units", "assinaturas", "sol-e-lamports", "inflacao-e-recompensas"],
    glossary: [
      { term: "Taxa base", definition: "Valor fixo de 5.000 lamports por assinatura." },
      { term: "Priority fee", definition: "Taxa opcional proporcional às CU, paga ao líder." },
      { term: "Micro-lamport", definition: "Um milionésimo de lamport, unidade do preço por CU." },
      { term: "SIMD", definition: "Proposta formal de melhoria da Solana." },
    ],
  },
  {
    slug: "durable-nonce",
    title: "Durable nonce",
    category: "transacoes-fees",
    level: "avancado",
    tldr: "Durable nonce troca o blockhash recente por um valor guardado numa conta, permitindo assinar transações que não expiram.",
    analogy:
      "É como um cheque pré-datado com número de série. Ele não vence em poucos minutos, mas só pode ser descontado uma vez: ao usar, o talão avança para o próximo número e o cheque antigo perde a validade.",
    body: [
      {
        heading: "Quando o blockhash não basta",
        paragraphs: [
          "Um blockhash recente expira em cerca de 60 a 90 segundos. Isso atrapalha fluxos como assinatura offline, carteiras frias ou multisigs em que várias pessoas assinam ao longo de horas.",
        ],
      },
      {
        heading: "Como funciona",
        paragraphs: [
          "Você cria uma **nonce account**, que guarda um valor de nonce e uma **nonce authority**. A transação usa esse valor no campo de blockhash recente.",
          "A **primeira instrução** da transação precisa ser `AdvanceNonceAccount`. Ela troca o nonce por um novo valor, garantindo que a mesma transação não possa ser executada duas vezes.",
        ],
      },
    ],
    keyFacts: [
      { term: "Substitui", value: "O blockhash recente" },
      { term: "Primeira instrução", value: "AdvanceNonceAccount" },
      { term: "Proteção contra replay", value: "Nonce avança a cada uso" },
      { term: "Conta exigida", value: "Nonce account rent-exempt" },
    ],
    steps: [
      { title: "Criar a nonce account", description: "Crie e inicialize a conta, definindo a nonce authority." },
      { title: "Ler o nonce", description: "Busque o valor atual guardado na conta." },
      { title: "Montar a transação", description: "Use o nonce como blockhash e coloque `AdvanceNonceAccount` como primeira instrução." },
      { title: "Assinar sem pressa", description: "Os signers podem assinar quando quiserem; a transação não expira." },
      { title: "Enviar", description: "Ao ser executada, o nonce avança e a transação não pode ser repetida." },
    ],
    code: {
      lang: "ts",
      caption: "Transação usando durable nonce",
      source: `import { NonceAccount, SystemProgram, Transaction } from "@solana/web3.js";

const info = await connection.getAccountInfo(nonceAccount);
const nonce = NonceAccount.fromAccountData(info!.data).nonce;

const tx = new Transaction();
tx.add(
  SystemProgram.nonceAdvance({ noncePubkey: nonceAccount, authorizedPubkey: authority.publicKey }),
  minhaInstrucao
);
tx.recentBlockhash = nonce;
tx.feePayer = payer.publicKey;`,
    },
    pitfalls: [
      "Não colocar `AdvanceNonceAccount` como primeira instrução: a transação é rejeitada.",
      "Reaproveitar o mesmo nonce para várias transações: só a primeira executada vale.",
      "Perder a chave da nonce authority, inutilizando a conta de nonce.",
    ],
    faq: [
      {
        q: "Durable nonce torna a transação mais cara?",
        a: "Ela tem uma instrução a mais e exige a assinatura da nonce authority, além do depósito rent-exempt da conta de nonce.",
      },
      {
        q: "Posso cancelar uma transação assinada com nonce?",
        a: "Sim: avançar o nonce em outra transação invalida a assinada anteriormente.",
      },
    ],
    related: ["blockhash-recente", "transacoes-e-instrucoes", "system-program", "carteiras-e-keypairs"],
    glossary: [
      { term: "Nonce account", definition: "Conta que guarda um valor usado no lugar do blockhash recente." },
      { term: "Nonce authority", definition: "Chave autorizada a avançar ou administrar a nonce account." },
      { term: "AdvanceNonceAccount", definition: "Instrução do System Program que troca o valor do nonce." },
    ],
  },
];
