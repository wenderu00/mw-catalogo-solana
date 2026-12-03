import type { Concept } from "@/lib/types";

export const desenvolvimento: Concept[] = [
  {
    slug: "anchor",
    title: "Anchor",
    category: "desenvolvimento",
    level: "intermediario",
    tldr: "Anchor é o framework em Rust mais usado para escrever programas Solana com menos código repetitivo e mais segurança.",
    analogy:
      "Escrever um programa Solana puro é como montar um móvel com as peças soltas e sem manual. O Anchor é o kit com manual, peças pré-encaixadas e checagens automáticas. Você ainda decide o projeto, mas erra muito menos na montagem.",
    body: [
      {
        heading: "Macros que fazem o trabalho pesado",
        paragraphs: [
          "No Anchor, o módulo marcado com `#[program]` contém as instruções do programa. Cada função recebe um `Context` com as contas já validadas.",
          "As contas exigidas por cada instrução são descritas em uma struct com `#[derive(Accounts)]`. Restrições como `mut`, `init`, `seeds` e `has_one` geram automaticamente as verificações de segurança.",
        ],
      },
      {
        heading: "IDL e clientes",
        paragraphs: [
          "Ao compilar, o Anchor gera uma **IDL** (Interface Definition Language): um arquivo JSON que descreve instruções, contas e tipos do programa.",
          "A partir da IDL, clientes em TypeScript e outras linguagens conseguem chamar o programa com tipagem, sem montar bytes manualmente.",
        ],
      },
      {
        heading: "Fluxo de trabalho",
        paragraphs: [
          "A CLI `anchor` cria projetos (`anchor init`), compila (`anchor build`), roda testes contra um validador local (`anchor test`) e implanta (`anchor deploy`).",
        ],
      },
    ],
    keyFacts: [
      { term: "Linguagem", value: "Rust" },
      { term: "Macros principais", value: "#[program], #[derive(Accounts)], #[account]" },
      { term: "Saída extra", value: "IDL em JSON" },
      { term: "Discriminador de conta", value: "8 bytes no início dos dados" },
    ],
    steps: [
      { title: "Criar o projeto", description: "Rode `anchor init meu_programa` para gerar a estrutura com programa e testes." },
      { title: "Escrever instruções", description: "Defina as funções em `#[program]` e as contas em structs `#[derive(Accounts)]`." },
      { title: "Compilar e testar", description: "Use `anchor build` e `anchor test`, que sobe um validador local automaticamente." },
      { title: "Implantar", description: "Configure o cluster e rode `anchor deploy`." },
    ],
    code: {
      lang: "rust",
      caption: "Um contador mínimo em Anchor",
      source: `use anchor_lang::prelude::*;

declare_id!("<ID_DO_PROGRAMA>");

#[program]
pub mod contador {
    use super::*;
    pub fn incrementar(ctx: Context<Incrementar>) -> Result<()> {
        ctx.accounts.contador.valor += 1;
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Incrementar<'info> {
    #[account(mut)]
    pub contador: Account<'info, Contador>,
}

#[account]
pub struct Contador {
    pub valor: u64,
}`,
    },
    pitfalls: [
      "Esquecer de somar os 8 bytes do discriminador ao calcular o `space` de uma conta nova.",
      "Confiar cegamente nas macros: restrições ausentes (como `has_one` ou `seeds`) continuam sendo falhas de segurança.",
      "Versões diferentes do Anchor na CLI e na biblioteca podem gerar erros confusos de compilação.",
    ],
    faq: [
      { q: "Anchor é obrigatório?", a: "Não. Dá para escrever programas em Rust puro, mas o Anchor reduz bastante o código e os erros comuns." },
      { q: "O que é o discriminador?", a: "Um identificador de 8 bytes no início de cada conta Anchor que indica seu tipo e evita confundir contas." },
    ],
    related: ["programas", "pda", "solana-cli", "sdks-javascript"],
    glossary: [
      { term: "IDL", definition: "Descrição em JSON da interface de um programa, usada para gerar clientes." },
      { term: "Macro", definition: "Código em Rust que gera outro código em tempo de compilação." },
      { term: "Discriminador", definition: "Prefixo de 8 bytes que identifica o tipo de uma conta ou instrução no Anchor." },
    ],
  },
  {
    slug: "solana-cli",
    title: "Solana CLI",
    category: "desenvolvimento",
    level: "iniciante",
    tldr: "A Solana CLI é a ferramenta de linha de comando para gerenciar chaves, enviar SOL, implantar programas e consultar a rede.",
    analogy:
      "A CLI é o canivete suíço do desenvolvedor Solana. Com um mesmo kit você cria chaves, escolhe a rede, transfere SOL e implanta programas. Em vez de clicar em botões, você digita comandos curtos.",
    body: [
      {
        heading: "Configuração",
        paragraphs: [
          "A CLI guarda um arquivo de configuração com o **endereço RPC** do cluster e o caminho da **keypair** padrão. Veja com `solana config get` e altere com `solana config set`.",
          "O comando `solana-keygen` cria e inspeciona keypairs, salvas como arquivos JSON.",
        ],
      },
      {
        heading: "Comandos do dia a dia",
        paragraphs: [
          "Consultar saldo (`solana balance`), transferir (`solana transfer`), pedir SOL de teste (`solana airdrop`), ver contas (`solana account`) e confirmar transações (`solana confirm`).",
          "Para programas, `solana program deploy` implanta um binário compilado e `solana program show` exibe a upgrade authority.",
        ],
      },
      {
        heading: "Ferramentas que vêm junto",
        paragraphs: [
          "A instalação traz também o `solana-test-validator`, que sobe um cluster local, e costuma ser acompanhada da CLI `spl-token` para trabalhar com tokens.",
        ],
      },
    ],
    keyFacts: [
      { term: "Binários principais", value: "solana, solana-keygen, solana-test-validator" },
      { term: "Keypair padrão", value: "~/.config/solana/id.json" },
      { term: "Unidade exibida", value: "SOL (internamente em lamports)" },
      { term: "Mantida por", value: "Anza (distribuição Agave)" },
    ],
    steps: [
      { title: "Instalar", description: "Instale as ferramentas pelo instalador oficial indicado na documentação da Solana." },
      { title: "Criar uma keypair", description: "Rode `solana-keygen new` para gerar sua chave padrão." },
      { title: "Escolher o cluster", description: "Use `solana config set --url devnet` para trabalhar na rede de testes." },
      { title: "Obter SOL de teste", description: "Peça um airdrop com `solana airdrop 2`." },
    ],
    code: {
      lang: "bash",
      caption: "Primeiros passos com a Solana CLI na devnet",
      source: `solana-keygen new
solana config set --url devnet
solana config get

solana address
solana airdrop 2
solana balance

solana transfer <DESTINO> 0.5 --allow-unfunded-recipient`,
    },
    pitfalls: [
      "Esquecer em qual cluster a CLI está configurada e enviar uma transação real na mainnet.",
      "Versionar o arquivo `id.json` em um repositório público expõe a chave privada.",
      "Airdrops só existem em devnet, testnet e localnet, e têm limites de frequência.",
    ],
    faq: [
      { q: "A CLI funciona no Windows?", a: "Sim, mas muitos desenvolvedores preferem usar WSL ou Linux para compatibilidade com o restante das ferramentas." },
      { q: "Como trocar de keypair?", a: "Use `solana config set --keypair <CAMINHO>` ou passe `--keypair` em cada comando." },
    ],
    related: ["clusters", "carteiras-e-keypairs", "anchor", "programas-upgradeaveis"],
    glossary: [
      { term: "CLI", definition: "Interface de linha de comando, usada digitando comandos no terminal." },
      { term: "Airdrop", definition: "Envio gratuito de SOL de teste em clusters que não são a mainnet." },
      { term: "Keypair file", definition: "Arquivo JSON com os bytes da chave privada e pública." },
    ],
  },
  {
    slug: "sdks-javascript",
    title: "SDKs JavaScript",
    category: "desenvolvimento",
    level: "intermediario",
    tldr: "Os SDKs JavaScript, como @solana/kit e @solana/web3.js, permitem que apps web e Node.js leiam a rede e enviem transações.",
    analogy:
      "Um SDK é como um tradutor fluente que fica entre seu aplicativo e a rede. Você pede \"qual o saldo desta conta?\" em JavaScript e ele traduz para o formato que o nó RPC entende, devolvendo a resposta organizada.",
    body: [
      {
        heading: "Duas gerações",
        paragraphs: [
          "O **@solana/web3.js** na versão 1.x foi por anos a biblioteca padrão, baseada em classes como `Connection`, `PublicKey` e `Transaction`.",
          "O **@solana/kit** (sucessor da versão 2 do web3.js) é modular, usa funções em vez de classes, `bigint` para valores e permite que o bundler descarte o que não é usado.",
        ],
      },
      {
        heading: "O que um SDK faz",
        paragraphs: [
          "Ele cria clientes RPC, monta instruções e transações, busca o blockhash recente, assina com keypairs ou carteiras e envia a transação, acompanhando a confirmação.",
          "Bibliotecas auxiliares geram instruções prontas para programas comuns, como o System Program e os programas de token.",
        ],
      },
    ],
    keyFacts: [
      { term: "Biblioteca moderna", value: "@solana/kit" },
      { term: "Biblioteca clássica", value: "@solana/web3.js 1.x" },
      { term: "Valores em lamports", value: "bigint no @solana/kit" },
      { term: "Ambientes", value: "Navegador e Node.js" },
    ],
    code: {
      lang: "ts",
      caption: "Lendo o saldo de uma conta com @solana/kit",
      source: `import { address, createSolanaRpc } from "@solana/kit";

const rpc = createSolanaRpc("https://api.devnet.solana.com");
const conta = address("<ENDERECO_BASE58>");

const { value: lamports } = await rpc.getBalance(conta).send();
console.log("Saldo em lamports:", lamports);
console.log("Saldo em SOL:", Number(lamports) / 1_000_000_000);`,
    },
    pitfalls: [
      "Misturar tipos do web3.js 1.x com os do @solana/kit no mesmo fluxo causa erros de tipagem e de serialização.",
      "Converter `bigint` para `number` em valores muito grandes pode perder precisão.",
      "Nunca embuta chaves privadas em código de frontend; peça assinaturas à carteira do usuário.",
    ],
    faq: [
      { q: "Qual biblioteca usar em um projeto novo?", a: "O @solana/kit é a recomendação atual para projetos novos; o web3.js 1.x continua comum em código existente." },
      { q: "Preciso de um SDK para usar um programa Anchor?", a: "Clientes gerados a partir da IDL facilitam muito, mas por baixo usam um SDK JavaScript." },
    ],
    evolving:
      "O ecossistema está migrando do web3.js 1.x para o @solana/kit; bibliotecas auxiliares e exemplos ainda estão em transição.",
    related: ["rpc", "transacoes-e-instrucoes", "anchor", "blockhash-recente"],
    glossary: [
      { term: "SDK", definition: "Kit de desenvolvimento com bibliotecas para integrar um app a um serviço." },
      { term: "bigint", definition: "Tipo numérico do JavaScript para inteiros de tamanho arbitrário." },
      { term: "Tree-shaking", definition: "Remoção automática de código não usado durante o empacotamento." },
    ],
  },
  {
    slug: "clusters",
    title: "Clusters: localnet, devnet, testnet e mainnet-beta",
    category: "desenvolvimento",
    level: "iniciante",
    tldr: "Clusters são redes Solana independentes: localnet e devnet para desenvolver, testnet para validadores e mainnet-beta para valer.",
    analogy:
      "Pense em uma escola de pilotagem. A localnet é o simulador na sua casa, a devnet é a pista de treino aberta a todos, a testnet é a pista onde as equipes testam motores no limite, e a mainnet-beta é a corrida oficial com prêmios de verdade.",
    body: [
      {
        heading: "Redes separadas",
        paragraphs: [
          "Cada cluster tem seu próprio ledger, seus validadores e seu próprio SOL. Contas, tokens e programas de um cluster **não existem** nos outros.",
          "O SOL da devnet e da testnet não tem valor e pode ser obtido por **airdrop**.",
        ],
      },
      {
        heading: "Para que serve cada um",
        paragraphs: [
          "**Localnet**: um validador rodando na sua máquina com `solana-test-validator`, ideal para testes rápidos. **Devnet**: rede pública para desenvolvedores, com faucet de SOL de teste.",
          "**Testnet**: usada principalmente para testar novas versões dos clientes e estressar validadores. **Mainnet-beta**: a rede principal, onde transações movem valor real.",
        ],
      },
    ],
    keyFacts: [
      { term: "Localnet", value: "http://127.0.0.1:8899 (solana-test-validator)" },
      { term: "Devnet", value: "https://api.devnet.solana.com" },
      { term: "Testnet", value: "https://api.testnet.solana.com" },
      { term: "Mainnet-beta", value: "https://api.mainnet-beta.solana.com" },
    ],
    steps: [
      { title: "Desenvolver em localnet", description: "Teste rápido e sem limites com um validador local." },
      { title: "Validar na devnet", description: "Implante e teste com carteiras reais em uma rede pública." },
      { title: "Publicar na mainnet-beta", description: "Implante a versão final, usando SOL real para taxas e rent." },
    ],
    code: {
      lang: "bash",
      caption: "Alternando entre clusters na CLI",
      source: `# Validador local em outro terminal
solana-test-validator

solana config set --url localhost
solana airdrop 10

solana config set --url devnet
solana airdrop 2

solana config set --url mainnet-beta`,
    },
    pitfalls: [
      "Endereços de programas e mints podem ser diferentes em cada cluster; não reutilize configurações às cegas.",
      "A devnet pode ser reiniciada ou ficar instável; não guarde nada importante nela.",
      "O faucet da devnet tem limites de quantidade e frequência por endereço.",
    ],
    faq: [
      { q: "Por que \"mainnet-beta\"?", a: "É o nome histórico da rede principal da Solana, mantido nos endpoints e ferramentas." },
      { q: "Posso transferir SOL da devnet para a mainnet?", a: "Não. São redes totalmente separadas e o SOL da devnet não tem valor." },
    ],
    related: ["solana-cli", "rpc", "o-que-e-solana", "anchor"],
    glossary: [
      { term: "Cluster", definition: "Conjunto de validadores que mantém um mesmo ledger." },
      { term: "Faucet", definition: "Serviço que distribui SOL de teste gratuitamente." },
      { term: "Localnet", definition: "Cluster de um único nó rodando na máquina do desenvolvedor." },
    ],
  },
];
