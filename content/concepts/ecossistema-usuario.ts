import type { Concept } from "@/lib/types";

export const ecossistemaUsuario: Concept[] = [
  {
    slug: "carteiras-e-keypairs",
    title: "Carteiras e keypairs",
    category: "ecossistema-usuario",
    level: "iniciante",
    tldr: "Uma carteira guarda keypairs ed25519; a chave pública, em base58, é o seu endereço e a privada assina transações.",
    analogy:
      "Pense em uma caixa de correio com fechadura. O número da caixa (chave pública) pode ser divulgado para qualquer um mandar coisas para você. A chave da fechadura (chave privada) só você tem, e é com ela que você autoriza retiradas.",
    body: [
      {
        heading: "O par de chaves",
        paragraphs: [
          "Uma **keypair** na Solana usa a curva **ed25519**. A **chave pública** tem 32 bytes e, escrita em **base58**, é o endereço da conta. A **chave privada** gera as assinaturas que autorizam transações.",
          "Quem tem a chave privada controla a conta. Não existe \"esqueci minha senha\" na blockchain.",
        ],
      },
      {
        heading: "O que é uma carteira",
        paragraphs: [
          "Uma carteira é o software que guarda suas chaves e assina transações por você. Pode ser uma extensão de navegador, um app móvel, um dispositivo de hardware ou um simples arquivo JSON usado pela CLI.",
          "Aplicativos nunca recebem sua chave privada: eles pedem à carteira que **assine** uma transação, e você aprova ou recusa.",
        ],
      },
      {
        heading: "Carteira não é conta",
        paragraphs: [
          "O endereço da carteira corresponde a uma **conta de sistema** que guarda SOL. Tokens ficam em outras contas (as token accounts), vinculadas a esse endereço.",
        ],
      },
    ],
    keyFacts: [
      { term: "Algoritmo", value: "ed25519" },
      { term: "Chave pública", value: "32 bytes" },
      { term: "Formato do endereço", value: "base58 (cerca de 32 a 44 caracteres)" },
      { term: "Assinatura", value: "64 bytes" },
    ],
    code: {
      lang: "bash",
      caption: "Gerando uma keypair e vendo o endereço",
      source: `# Gera uma nova keypair e mostra a seed phrase
solana-keygen new -o minha-carteira.json

# Mostra a chave pública (endereço) em base58
solana-keygen pubkey minha-carteira.json

# Gera um endereço "personalizado" que começa com "abc"
solana-keygen grind --starts-with abc:1`,
    },
    pitfalls: [
      "Compartilhar a chave privada ou o arquivo JSON da keypair é o mesmo que entregar seus fundos.",
      "Aprovar transações sem ler o que está sendo assinado é a forma mais comum de perder ativos.",
      "Enviar para um endereço errado não tem volta: confira sempre os primeiros e últimos caracteres.",
    ],
    faq: [
      { q: "Posso ter várias carteiras?", a: "Sim. Criar keypairs é gratuito; a conta só passa a existir na rede quando recebe SOL." },
      { q: "Endereço e chave pública são a mesma coisa?", a: "Para carteiras comuns, sim: o endereço é a chave pública codificada em base58." },
    ],
    related: ["seed-phrase", "assinaturas", "system-program", "solana-cli"],
    glossary: [
      { term: "Keypair", definition: "Par formado por uma chave pública e uma chave privada." },
      { term: "ed25519", definition: "Algoritmo de assinatura digital usado pela Solana." },
      { term: "Base58", definition: "Codificação de texto que evita caracteres parecidos, como 0 e O." },
      { term: "Carteira", definition: "Software ou dispositivo que guarda chaves e assina transações." },
    ],
  },
  {
    slug: "seed-phrase",
    title: "Seed phrase",
    category: "ecossistema-usuario",
    level: "iniciante",
    tldr: "A seed phrase é uma lista de 12 ou 24 palavras que recria todas as chaves da sua carteira.",
    analogy:
      "A seed phrase é como a receita secreta de um bolo: com ela, qualquer pessoa em qualquer cozinha faz exatamente o mesmo bolo. Se você perder o bolo (o celular), refaz com a receita. Se alguém roubar a receita, também consegue fazer o seu bolo.",
    body: [
      {
        heading: "Palavras que viram chaves",
        paragraphs: [
          "A seed phrase segue o padrão **BIP39**: 12 ou 24 palavras de uma lista fixa de 2.048 palavras. Elas são convertidas em uma semente binária, da qual a carteira deriva suas chaves.",
          "Uma mesma seed phrase pode gerar várias contas, uma para cada índice no **caminho de derivação**.",
        ],
      },
      {
        heading: "Caminho de derivação",
        paragraphs: [
          "Na Solana, o caminho mais usado é `m/44'/501'/0'/0'`, em que 501 identifica a Solana. Contas adicionais trocam o índice da conta, como `m/44'/501'/1'/0'`.",
          "Carteiras diferentes podem usar caminhos diferentes. Se ao importar a seed você não encontrar seus fundos, o caminho pode ser o motivo.",
        ],
      },
      {
        heading: "Passphrase opcional",
        paragraphs: [
          "Algumas carteiras permitem uma **passphrase** extra, às vezes chamada de \"25ª palavra\". Com ela, a mesma lista de palavras gera chaves completamente diferentes.",
        ],
      },
    ],
    keyFacts: [
      { term: "Padrão", value: "BIP39" },
      { term: "Tamanho", value: "12 ou 24 palavras" },
      { term: "Lista de palavras", value: "2.048 palavras" },
      { term: "Caminho padrão", value: "m/44'/501'/0'/0'" },
    ],
    code: {
      lang: "bash",
      caption: "Recuperando uma keypair a partir da seed phrase na CLI",
      source: `# Pede as palavras de forma interativa
solana-keygen recover 'prompt://?key=0/0' -o recuperada.json

# Confere o endereço recuperado
solana-keygen pubkey recuperada.json`,
    },
    pitfalls: [
      "Nunca digite sua seed phrase em sites, formulários ou mensagens: nenhum suporte legítimo pede isso.",
      "Guardar a seed em foto, nuvem ou e-mail expõe tudo a quem invadir essas contas.",
      "Esquecer a passphrase opcional torna a seed inútil para recuperar aquelas contas.",
    ],
    faq: [
      { q: "Posso mudar minha seed phrase?", a: "Não. Para trocar, crie uma carteira nova e transfira os fundos para ela." },
      { q: "Seed phrase e chave privada são a mesma coisa?", a: "Não. A seed gera várias chaves privadas; vazar a seed compromete todas as contas derivadas dela." },
    ],
    related: ["carteiras-e-keypairs", "assinaturas", "solana-cli"],
    glossary: [
      { term: "Seed phrase", definition: "Sequência de palavras que codifica a semente das chaves da carteira." },
      { term: "BIP39", definition: "Padrão que define como palavras viram uma semente criptográfica." },
      { term: "Caminho de derivação", definition: "Sequência de índices que indica qual chave derivar da semente." },
      { term: "Passphrase", definition: "Senha extra opcional que altera as chaves geradas pela seed." },
    ],
  },
  {
    slug: "solana-pay",
    title: "Solana Pay",
    category: "ecossistema-usuario",
    level: "intermediario",
    tldr: "Solana Pay é um padrão de links e QR codes que levam a carteira a pagar ou assinar uma transação montada pelo comerciante.",
    analogy:
      "É como um boleto em forma de QR code. O comerciante gera o código com valor e destino, você aponta a câmera da carteira e confirma. Em vez de passar por intermediários, o pagamento vai direto da sua conta para a dele na rede.",
    body: [
      {
        heading: "Transfer request",
        paragraphs: [
          "O formato mais simples é a **transfer request**: uma URL `solana:` com o destinatário e parâmetros como `amount`, `spl-token`, `label` e `message`. A carteira monta sozinha a transferência de SOL ou de um token.",
        ],
      },
      {
        heading: "Transaction request",
        paragraphs: [
          "Na **transaction request**, a URL `solana:` aponta para um endpoint HTTPS. A carteira envia o endereço do usuário e o servidor devolve uma **transação pronta** para assinar.",
          "Isso permite fluxos mais ricos, como aplicar descontos, emitir um NFT de fidelidade ou interagir com qualquer programa.",
        ],
      },
      {
        heading: "Rastreando com reference",
        paragraphs: [
          "O parâmetro `reference` é uma chave pública única, incluída na transação como conta somente leitura. O comerciante busca transações que contenham essa chave para confirmar que **aquele** pedido foi pago.",
        ],
      },
    ],
    keyFacts: [
      { term: "Esquema de URL", value: "solana:" },
      { term: "Tipos", value: "Transfer request e transaction request" },
      { term: "Rastreamento", value: "Parâmetro reference (chave pública única)" },
      { term: "Moedas", value: "SOL ou qualquer token SPL (spl-token)" },
    ],
    steps: [
      { title: "Gerar o pedido", description: "O comerciante cria uma chave reference e monta a URL `solana:` com valor e destino." },
      { title: "Exibir o QR code", description: "A URL vira um QR code no caixa, no site ou na tela do app." },
      { title: "Escanear e aprovar", description: "O cliente lê o código com a carteira, confere os dados e assina." },
      { title: "Confirmar", description: "O comerciante procura uma transação com a reference e valida destino e valor." },
    ],
    code: {
      lang: "bash",
      caption: "Exemplos de URLs Solana Pay",
      source: `# Transfer request: 10 unidades de um token, com reference
solana:<DESTINATARIO>?amount=10&spl-token=<MINT>&reference=<REFERENCE>&label=Cafeteria&message=Pedido%20123

# Transfer request em SOL
solana:<DESTINATARIO>?amount=0.25&label=Doacao

# Transaction request: a carteira chama este endpoint HTTPS
solana:https://loja.exemplo.com/api/pagar`,
    },
    pitfalls: [
      "Confirmar o pagamento só porque \"apareceu uma transação\": valide sempre destinatário, valor e mint.",
      "Reutilizar a mesma reference em vários pedidos impede distinguir quem pagou o quê.",
      "Em transaction requests, a carteira assina o que o servidor mandou; usuários devem confiar no domínio.",
    ],
    faq: [
      { q: "Preciso de um intermediário de pagamentos?", a: "Não. O pagamento é uma transação comum direto para o endereço do comerciante." },
      { q: "Quando usar transaction request?", a: "Quando o pagamento envolve lógica extra, como cupons, recompensas ou chamadas a programas." },
    ],
    related: ["transacoes-e-instrucoes", "spl-token", "actions-e-blinks", "finalidade-commitment"],
    glossary: [
      { term: "Transfer request", definition: "URL Solana Pay que descreve uma transferência simples." },
      { term: "Transaction request", definition: "URL Solana Pay que aponta para um servidor que devolve a transação." },
      { term: "Reference", definition: "Chave pública única usada para localizar o pagamento na rede." },
    ],
  },
  {
    slug: "actions-e-blinks",
    title: "Actions e Blinks",
    category: "ecossistema-usuario",
    level: "intermediario",
    tldr: "Solana Actions são APIs que devolvem transações para assinar; Blinks são links que exibem essas ações como botões.",
    analogy:
      "Imagine um cartaz com um botão \"Doar\" colado em qualquer lugar da internet. Quando você aperta, o cartaz pergunta ao dono o que fazer, recebe um pedido pronto e passa para sua carteira aprovar. Você nem precisa sair da página onde está.",
    body: [
      {
        heading: "Actions: a API",
        paragraphs: [
          "Uma **Solana Action** é um endpoint HTTP. Um `GET` devolve metadados para a interface: título, ícone, descrição e os botões disponíveis.",
          "Um `POST` recebe o endereço do usuário (`account`) e devolve uma **transação serializada** pronta para assinar, além de uma mensagem opcional.",
        ],
      },
      {
        heading: "Blinks: o link",
        paragraphs: [
          "Um **Blink** (blockchain link) é uma URL que aponta para uma Action. Clientes compatíveis, como carteiras em extensões de navegador ou apps móveis, detectam esse link e o renderizam como um cartão interativo.",
          "O arquivo `actions.json` na raiz de um domínio indica quais URLs do site correspondem a Actions.",
        ],
      },
      {
        heading: "Segurança",
        paragraphs: [
          "A carteira sempre mostra a transação para aprovação; nada é executado sem sua assinatura. Mesmo assim, desconfie de Blinks de origens desconhecidas e leia o que está assinando.",
        ],
      },
    ],
    keyFacts: [
      { term: "Action", value: "API que devolve transações assináveis" },
      { term: "Blink", value: "Link que renderiza uma Action como interface" },
      { term: "Métodos", value: "GET (metadados) e POST (transação)" },
      { term: "Descoberta", value: "actions.json na raiz do domínio" },
    ],
    steps: [
      { title: "Compartilhar o link", description: "Alguém publica um Blink em um site, rede social ou mensagem." },
      { title: "Renderizar", description: "O cliente faz um GET na Action e mostra título, ícone e botões." },
      { title: "Escolher a ação", description: "O usuário clica em um botão e o cliente faz um POST com o endereço dele." },
      { title: "Assinar e enviar", description: "A Action devolve a transação, a carteira pede aprovação e a envia à rede." },
    ],
    code: {
      lang: "ts",
      caption: "Formato simplificado da resposta GET de uma Action",
      source: `const resposta = {
  type: "action",
  icon: "https://exemplo.com/icone.png",
  title: "Apoie o projeto",
  description: "Doe SOL diretamente para o projeto.",
  label: "Doar",
  links: {
    actions: [
      { type: "transaction", label: "Doar 0,1 SOL", href: "/api/doar?valor=0.1" },
      { type: "transaction", label: "Doar 1 SOL", href: "/api/doar?valor=1" },
    ],
  },
};`,
    },
    pitfalls: [
      "Esquecer os cabeçalhos CORS faz com que clientes não consigam ler sua Action.",
      "Montar a transação sem um blockhash recente faz com que ela expire antes da assinatura.",
      "Supor que todo lugar renderiza Blinks: onde não houver suporte, o link aparece como uma URL comum.",
    ],
    faq: [
      { q: "Qual a relação com o Solana Pay?", a: "As Actions estendem a ideia das transaction requests do Solana Pay, com metadados para interfaces ricas." },
      { q: "Uma Action pode fazer qualquer coisa?", a: "Ela pode propor qualquer transação, mas nada acontece sem a assinatura do usuário na carteira." },
    ],
    evolving:
      "A especificação das Actions e o suporte a Blinks em clientes continuam evoluindo, com novos tipos de ação e encadeamento de etapas.",
    related: ["solana-pay", "transacoes-e-instrucoes", "blockhash-recente", "carteiras-e-keypairs"],
    glossary: [
      { term: "Solana Action", definition: "Endpoint que devolve metadados e transações para o usuário assinar." },
      { term: "Blink", definition: "Link que clientes compatíveis transformam em uma interface para uma Action." },
      { term: "CORS", definition: "Regras HTTP que permitem a um site ler respostas de outro domínio." },
      { term: "actions.json", definition: "Arquivo que mapeia URLs de um site para endpoints de Actions." },
    ],
  },
];
