import type { Concept } from "@/lib/types";

export const contasProgramas: Concept[] = [
  {
    slug: "modelo-de-contas",
    title: "Modelo de contas",
    category: "contas-programas",
    level: "iniciante",
    tldr: "Na Solana tudo é uma conta: carteiras, programas e dados ficam em contas com saldo, dados e um programa dono.",
    analogy:
      "Pense num prédio de armários numerados. Cada armário tem um endereço, guarda algumas moedas e papéis, e tem uma etiqueta dizendo quem tem a chave para mexer no conteúdo. Qualquer um pode colocar moedas dentro, mas só o dono da chave pode reorganizar os papéis ou tirar moedas.",
    body: [
      {
        heading: "Tudo é uma conta",
        paragraphs: [
          "Na Solana, o estado da rede inteira é um grande mapa de **endereços** (chaves públicas de 32 bytes) para **contas**. Sua carteira é uma conta, um programa é uma conta e os dados de um aplicativo também são contas.",
          "Essa uniformidade simplifica muita coisa: ler o estado da rede é sempre \"buscar a conta no endereço X\", não importa o que ela represente.",
        ],
      },
      {
        heading: "Os campos de uma conta",
        paragraphs: [
          "Toda conta tem os mesmos campos: `lamports` (o saldo em SOL), `data` (um vetor de bytes com qualquer conteúdo), `owner` (o programa dono) e `executable` (se a conta é um programa). Existe ainda o campo legado `rent_epoch`, que hoje praticamente não é mais usado.",
          "O campo `data` pode ter até **10 MiB**. O significado desses bytes é definido pelo programa dono: para a rede, são só bytes.",
        ],
      },
      {
        heading: "Quem pode mexer em quê",
        paragraphs: [
          "A regra de ouro: **só o programa dono (owner) pode alterar os dados de uma conta ou debitar seus lamports**. Qualquer programa, por outro lado, pode creditar lamports em qualquer conta.",
          "Uma carteira comum pertence ao **System Program**. Por isso, para mover SOL da sua carteira, você assina uma transação que pede ao System Program para fazer a transferência.",
          "Como as transações declaram de antemão quais contas vão ler e escrever, a rede consegue executar em paralelo transações que não disputam as mesmas contas.",
        ],
      },
    ],
    keyFacts: [
      { term: "Endereço", value: "Chave pública de 32 bytes" },
      { term: "Campos", value: "lamports, data, owner, executable (rent_epoch legado)" },
      { term: "Tamanho máximo de dados", value: "10 MiB por conta" },
      { term: "Quem altera dados/debita", value: "Somente o programa owner" },
    ],
    pitfalls: [
      "Achar que o \"dono\" de uma conta é a pessoa: o campo `owner` aponta para um **programa**, não para uma carteira.",
      "Confundir quem assina com quem é owner: assinar autoriza a transação, mas quem altera os dados é sempre o programa dono.",
      "Esquecer que os bytes de `data` não têm formato fixo; é preciso conhecer o layout do programa para interpretá-los.",
    ],
    faq: [
      {
        q: "Minha carteira é uma conta?",
        a: "Sim. É uma conta sem dados, com saldo em lamports e cujo owner é o System Program.",
      },
      {
        q: "Programas guardam dados dentro de si?",
        a: "Não. Programas são contas executáveis e sem estado; os dados ficam em outras contas cujo owner é o programa.",
      },
      {
        q: "Qualquer um pode me enviar SOL?",
        a: "Sim. Creditar lamports é permitido a qualquer um; só debitar exige o programa owner.",
      },
    ],
    related: ["rent", "programas", "system-program", "sealevel"],
    glossary: [
      { term: "Conta", definition: "Registro no estado da Solana com saldo, dados, owner e flag executável." },
      { term: "Owner", definition: "Programa que tem permissão para alterar os dados e debitar os lamports da conta." },
      { term: "Executable", definition: "Flag que indica que a conta contém código de programa." },
    ],
  },
  {
    slug: "rent",
    title: "Rent (aluguel de espaço)",
    category: "contas-programas",
    level: "iniciante",
    tldr: "Para existir, toda conta precisa de um depósito mínimo em SOL proporcional ao seu tamanho, devolvido quando a conta é fechada.",
    analogy:
      "É como o caução de um apartamento. Para ocupar o espaço, você deposita um valor proporcional ao tamanho do imóvel. Enquanto mora lá, o dinheiro fica parado; quando você devolve as chaves, recebe o caução de volta.",
    body: [
      {
        heading: "Por que existe",
        paragraphs: [
          "Cada conta ocupa memória em todos os validadores. O **rent** é o mecanismo que dá um custo a esse espaço, evitando que a rede se encha de dados abandonados.",
          "Na prática, o que importa hoje é o **mínimo rent-exempt**: um saldo em lamports que a conta precisa manter para poder existir.",
        ],
      },
      {
        heading: "Como o valor é calculado",
        paragraphs: [
          "A fórmula é: (128 + bytes de dados) × 3.480 lamports por byte-ano × 2 anos, ou seja, **(128 + bytes) × 6.960 lamports**. Os 128 bytes extras representam o cabeçalho da conta.",
          "Uma conta vazia (0 bytes) precisa de 890.880 lamports. Uma token account de 165 bytes precisa de 2.039.280 lamports, cerca de 0,002 SOL.",
        ],
      },
      {
        heading: "Isenção e devolução",
        paragraphs: [
          "A cobrança periódica de aluguel de contas não isentas foi, na prática, eliminada: **toda conta nova precisa nascer rent-exempt**. Uma transação que deixaria uma conta abaixo do mínimo é rejeitada.",
          "Quando um programa fecha uma conta, os lamports do depósito voltam para quem ele indicar. Por isso o rent funciona como um depósito recuperável, não como uma taxa.",
        ],
      },
    ],
    keyFacts: [
      { term: "Fórmula", value: "(128 + bytes) × 6.960 lamports" },
      { term: "Conta com 0 bytes", value: "890.880 lamports" },
      { term: "Token account (165 bytes)", value: "2.039.280 lamports (~0,002 SOL)" },
      { term: "Preço base", value: "3.480 lamports por byte-ano × 2 anos" },
    ],
    code: {
      lang: "bash",
      caption: "Consultando o mínimo rent-exempt para 165 bytes com a Solana CLI",
      source: `solana rent 165
# Rent-exempt minimum: 0.00203928 SOL`,
    },
    pitfalls: [
      "Criar conta com saldo abaixo do mínimo: a transação falha.",
      "Esquecer de fechar contas que não usa mais e deixar SOL parado como depósito.",
      "Calcular o rent sem os 128 bytes de cabeçalho.",
    ],
    faq: [
      {
        q: "O rent é uma taxa perdida?",
        a: "Não. É um depósito: ao fechar a conta, os lamports são recuperados.",
      },
      {
        q: "Uma conta maior paga mais?",
        a: "Sim, o mínimo cresce linearmente com o número de bytes de dados.",
      },
    ],
    related: ["modelo-de-contas", "sol-e-lamports", "mint-e-token-accounts", "solana-cli"],
    glossary: [
      { term: "Rent-exempt", definition: "Estado de uma conta que tem saldo suficiente para existir indefinidamente." },
      { term: "Mínimo rent-exempt", definition: "Saldo em lamports exigido para a conta, proporcional ao tamanho." },
      { term: "Fechar conta", definition: "Zerar os lamports e dados de uma conta, recuperando o depósito." },
    ],
  },
  {
    slug: "programas",
    title: "Programas",
    category: "contas-programas",
    level: "intermediario",
    tldr: "Programas são o código on-chain da Solana: contas executáveis, sem estado, que leem e alteram outras contas.",
    analogy:
      "Um programa é como uma calculadora pública. Ela não guarda suas contas na memória: você traz os papéis, ela faz as contas e escreve o resultado nos papéis que você trouxe. Qualquer pessoa pode usar a mesma calculadora com os próprios papéis.",
    body: [
      {
        heading: "Código separado dos dados",
        paragraphs: [
          "Um programa é uma conta com `executable = true`. Ele é **stateless**: não guarda variáveis entre execuções. Todo o estado fica em outras contas, cujo owner é o programa.",
          "Essa separação permite que um único programa sirva milhões de usuários, cada um com suas próprias contas de dados.",
        ],
      },
      {
        heading: "Como um programa é executado",
        paragraphs: [
          "Programas são normalmente escritos em Rust e compilados para **SBF** (Solana Bytecode Format), um formato derivado do eBPF. Os validadores executam esse bytecode numa máquina virtual isolada.",
          "Cada chamada chega como uma **instrução**, contendo o id do programa, a lista de contas envolvidas e um vetor de bytes com os dados de entrada. O programa decodifica esses bytes e decide o que fazer.",
        ],
      },
      {
        heading: "Programas nativos e de usuário",
        paragraphs: [
          "Alguns programas vêm com a rede, como o **System Program** e os loaders. Outros são publicados por desenvolvedores, como o programa de tokens SPL ou o seu próprio aplicativo.",
          "Frameworks como o **Anchor** geram boa parte do código repetitivo: validação de contas, serialização e mensagens de erro.",
        ],
      },
    ],
    keyFacts: [
      { term: "Formato", value: "SBF (derivado do eBPF)" },
      { term: "Linguagem mais comum", value: "Rust (geralmente com Anchor)" },
      { term: "Estado", value: "Nenhum; dados ficam em contas separadas" },
      { term: "Entrada", value: "program id + contas + dados da instrução" },
    ],
    pitfalls: [
      "Esquecer de validar as contas recebidas (owner, signer, endereço esperado): é a causa de muitas falhas de segurança.",
      "Tentar guardar estado em variáveis globais do programa; ele não persiste entre chamadas.",
    ],
    faq: [
      {
        q: "Programa e smart contract são a mesma coisa?",
        a: "Sim. Na Solana o termo usado é \"programa\" para o código on-chain.",
      },
      {
        q: "Preciso escrever em Rust?",
        a: "Rust é o caminho principal, mas o que a rede executa é o bytecode SBF, independentemente da linguagem de origem.",
      },
    ],
    related: ["modelo-de-contas", "programas-upgradeaveis", "anchor", "cpi"],
    glossary: [
      { term: "SBF", definition: "Solana Bytecode Format, formato de bytecode derivado do eBPF executado pelos validadores." },
      { term: "Program id", definition: "Endereço da conta executável que identifica o programa." },
      { term: "Stateless", definition: "Sem estado próprio; todo dado vive em contas externas." },
    ],
  },
  {
    slug: "system-program",
    title: "System Program",
    category: "contas-programas",
    level: "iniciante",
    tldr: "O System Program é o programa nativo que cria contas, transfere SOL e atribui contas a outros programas.",
    analogy:
      "É o cartório da cidade. Ele registra imóveis novos, transfere dinheiro entre pessoas e, quando alguém vende um terreno para uma empresa, passa a escritura para o nome dela. Todo cidadão começa com um registro nesse cartório.",
    body: [
      {
        heading: "O que ele faz",
        paragraphs: [
          "O System Program tem o endereço `11111111111111111111111111111111`. Ele é o owner de todas as carteiras comuns e é o único que pode criar contas novas na rede.",
          "Suas instruções mais usadas são `CreateAccount` (cria uma conta com espaço e owner definidos), `Transfer` (move SOL entre contas que ele possui) e `Assign` (muda o owner de uma conta).",
        ],
      },
      {
        heading: "Criando uma conta para outro programa",
        paragraphs: [
          "Quando um aplicativo precisa de uma conta de dados, ele chama `CreateAccount` informando o tamanho em bytes, os lamports do mínimo rent-exempt e o programa que será o owner.",
          "A partir daí, o System Program sai de cena: só o novo owner poderá escrever nos dados daquela conta.",
        ],
      },
    ],
    keyFacts: [
      { term: "Endereço", value: "11111111111111111111111111111111" },
      { term: "Instruções principais", value: "CreateAccount, Transfer, Assign, Allocate" },
      { term: "Owner das carteiras", value: "System Program" },
    ],
    steps: [
      { title: "Calcular o rent", description: "Descubra o mínimo rent-exempt para o tamanho de dados desejado." },
      { title: "CreateAccount", description: "O pagador assina e o System Program cria a conta com espaço, lamports e owner." },
      { title: "Novo owner assume", description: "O programa definido como owner passa a controlar os dados da conta." },
    ],
    code: {
      lang: "ts",
      caption: "Transferindo SOL com o System Program (@solana/web3.js)",
      source: `import { SystemProgram, Transaction, LAMPORTS_PER_SOL } from "@solana/web3.js";

const tx = new Transaction().add(
  SystemProgram.transfer({
    fromPubkey: payer.publicKey,
    toPubkey: destino,
    lamports: 0.1 * LAMPORTS_PER_SOL,
  })
);`,
    },
    pitfalls: [
      "Tentar usar `Transfer` do System Program para debitar uma conta cujo owner é outro programa: só o owner pode debitar.",
      "Criar a conta sem lamports suficientes para o mínimo rent-exempt.",
    ],
    faq: [
      {
        q: "Por que meu endereço novo não aparece no explorer?",
        a: "Uma conta só passa a existir quando recebe lamports; antes disso o endereço é apenas uma chave.",
      },
      {
        q: "Quem paga a criação da conta?",
        a: "A conta pagadora indicada na instrução, que precisa assinar a transação.",
      },
    ],
    related: ["modelo-de-contas", "rent", "sol-e-lamports", "carteiras-e-keypairs"],
    glossary: [
      { term: "CreateAccount", definition: "Instrução que cria uma conta com tamanho, lamports e owner definidos." },
      { term: "Assign", definition: "Instrução que transfere a posse (owner) de uma conta para outro programa." },
    ],
  },
  {
    slug: "pda",
    title: "PDA (Program Derived Address)",
    category: "contas-programas",
    level: "intermediario",
    tldr: "PDAs são endereços derivados de seeds e do id de um programa, sem chave privada, que só esse programa pode assinar.",
    analogy:
      "Imagine um cofre cujo número é calculado a partir do nome do banco e do CPF do cliente. Qualquer pessoa consegue calcular o número, mas não existe chave física: só o próprio banco tem autorização para abrir. Assim, o banco sempre acha o cofre certo sem precisar guardar uma lista.",
    body: [
      {
        heading: "O que é um PDA",
        paragraphs: [
          "Um **PDA** é um endereço obtido aplicando um hash a **seeds** (bytes escolhidos por você), ao **program id** e a um **bump**. O resultado é escolhido de forma a ficar **fora da curva ed25519**, então nenhuma chave privada corresponde a ele.",
          "Sem chave privada, ninguém pode assinar por esse endereço. Em vez disso, o programa que o derivou pode \"assinar\" por ele durante uma CPI.",
        ],
      },
      {
        heading: "Bump e bump canônico",
        paragraphs: [
          "Nem todo hash cai fora da curva. Por isso a derivação tenta um **bump** (um byte extra) começando em 255 e descendo até achar um endereço válido.",
          "O primeiro bump que funciona é o **bump canônico**. Usar sempre ele garante que exista apenas um endereço para cada combinação de seeds.",
        ],
      },
      {
        heading: "Para que serve",
        paragraphs: [
          "PDAs funcionam como um \"mapa\" on-chain: com seeds como `[\"perfil\", usuario]`, o programa encontra a conta de cada usuário de forma determinística.",
          "Eles também servem de **autoridade** controlada pelo programa, por exemplo um cofre que guarda tokens e só libera quando as regras do programa são cumpridas.",
        ],
      },
    ],
    keyFacts: [
      { term: "Entradas", value: "seeds + program id + bump" },
      { term: "Bump inicial", value: "255, decrescendo" },
      { term: "Chave privada", value: "Não existe (fora da curva ed25519)" },
      { term: "Quem assina", value: "Somente o programa derivador, via CPI" },
    ],
    steps: [
      { title: "Escolher as seeds", description: "Defina bytes que identificam a conta, como uma string fixa e a chave do usuário." },
      { title: "Tentar bump 255", description: "Calcule o hash de seeds + bump + program id e verifique se está fora da curva." },
      { title: "Decrementar se necessário", description: "Se o ponto estiver na curva, tente 254, 253... até achar um válido." },
      { title: "Usar o bump canônico", description: "Guarde o bump encontrado e use-o para criar a conta e assinar via CPI." },
    ],
    code: {
      lang: "rust",
      caption: "Conta PDA com seeds e bump canônico no Anchor",
      source: `#[derive(Accounts)]
pub struct CriarPerfil<'info> {
    #[account(
        init,
        payer = usuario,
        space = 8 + 32 + 1,
        seeds = [b"perfil", usuario.key().as_ref()],
        bump
    )]
    pub perfil: Account<'info, Perfil>,
    #[account(mut)]
    pub usuario: Signer<'info>,
    pub system_program: Program<'info, System>,
}`,
    },
    pitfalls: [
      "Aceitar um bump arbitrário vindo do usuário: valide sempre o bump canônico.",
      "Escolher seeds que colidem entre usuários diferentes (por exemplo, esquecer de incluir a chave do usuário).",
      "Achar que um PDA pode assinar a transação diretamente: ele só \"assina\" dentro de uma CPI feita pelo seu programa.",
    ],
    faq: [
      {
        q: "Posso derivar um PDA no cliente?",
        a: "Sim. Basta usar as mesmas seeds e o program id, por exemplo com `PublicKey.findProgramAddressSync`.",
      },
      {
        q: "Um PDA pode guardar SOL e tokens?",
        a: "Sim. Ele é um endereço como outro qualquer; a diferença é quem pode autorizar movimentações.",
      },
    ],
    related: ["cpi", "anchor", "ata", "carteiras-e-keypairs"],
    glossary: [
      { term: "Seeds", definition: "Bytes escolhidos pelo desenvolvedor para derivar um PDA." },
      { term: "Bump", definition: "Byte adicional que garante que o endereço fique fora da curva ed25519." },
      { term: "Bump canônico", definition: "Primeiro bump válido, buscando de 255 para baixo." },
      { term: "Curva ed25519", definition: "Curva elíptica usada nas chaves da Solana; PDAs ficam fora dela." },
    ],
  },
  {
    slug: "cpi",
    title: "CPI (Cross-Program Invocation)",
    category: "contas-programas",
    level: "avancado",
    tldr: "CPI é quando um programa chama outro programa durante a mesma transação, compondo funcionalidades como peças de Lego.",
    analogy:
      "É como um restaurante que, ao receber um pedido, liga para a padaria parceira pedindo o pão. O cliente fez um pedido só, mas por trás vários estabelecimentos trabalharam juntos. Se a padaria falhar, o pedido inteiro é cancelado.",
    body: [
      {
        heading: "Programas chamando programas",
        paragraphs: [
          "Com uma **CPI**, seu programa monta uma instrução para outro programa (por exemplo, o de tokens) e a executa no meio da própria execução. Tudo acontece na mesma transação: se qualquer parte falhar, tudo é revertido.",
          "As contas usadas pela CPI precisam já ter sido passadas para o seu programa na instrução original.",
        ],
      },
      {
        heading: "Assinaturas repassadas e PDAs",
        paragraphs: [
          "Os signers da transação original continuam valendo na CPI: se o usuário assinou, o programa chamado vê essa assinatura.",
          "Para autorizar algo em nome de um **PDA**, o programa usa `invoke_signed`, passando as seeds e o bump. O runtime recalcula o endereço e, se bater, trata o PDA como signer.",
        ],
      },
      {
        heading: "Limites",
        paragraphs: [
          "A profundidade de chamadas é limitada: **até 4 níveis de CPI** além da instrução de topo. O consumo de compute units das chamadas internas conta no orçamento total da transação.",
        ],
      },
    ],
    keyFacts: [
      { term: "Profundidade máxima", value: "4 níveis de CPI" },
      { term: "Atomicidade", value: "Falha em qualquer nível reverte tudo" },
      { term: "Assinatura por PDA", value: "invoke_signed com seeds + bump" },
    ],
    steps: [
      { title: "Receber as contas", description: "A instrução original inclui todas as contas que a CPI vai usar." },
      { title: "Montar a chamada", description: "O programa prepara a instrução para o programa de destino." },
      { title: "Invocar", description: "Usa `invoke` ou `invoke_signed` (quando um PDA precisa assinar)." },
      { title: "Continuar ou reverter", description: "Se a CPI der certo, a execução segue; se falhar, a transação inteira falha." },
    ],
    code: {
      lang: "rust",
      caption: "CPI ao System Program assinando com um PDA (Anchor)",
      source: `let user_key = ctx.accounts.usuario.key();
let seeds: &[&[u8]] = &[b"cofre", user_key.as_ref(), &[ctx.bumps.cofre]];
let signer_seeds = &[seeds];

let cpi_ctx = CpiContext::new_with_signer(
    ctx.accounts.system_program.to_account_info(),
    system_program::Transfer {
        from: ctx.accounts.cofre.to_account_info(),
        to: ctx.accounts.usuario.to_account_info(),
    },
    signer_seeds,
);
system_program::transfer(cpi_ctx, valor)?;`,
    },
    pitfalls: [
      "Não verificar o program id do programa chamado: um atacante pode passar um programa falso.",
      "Esquecer de incluir na instrução original alguma conta que a CPI vai precisar.",
      "Ultrapassar o limite de profundidade ao encadear muitos programas.",
    ],
    faq: [
      {
        q: "Uma CPI custa uma transação extra?",
        a: "Não. Ela acontece dentro da mesma transação e consome compute units dela.",
      },
      {
        q: "O programa chamado pode usar a assinatura do usuário?",
        a: "Sim, as assinaturas da transação original são estendidas às CPIs.",
      },
    ],
    related: ["pda", "programas", "compute-units", "anchor"],
    glossary: [
      { term: "invoke", definition: "Função que executa uma CPI com as assinaturas existentes." },
      { term: "invoke_signed", definition: "Variante de CPI em que o programa assina por um PDA usando seeds." },
      { term: "Profundidade de CPI", definition: "Número de chamadas aninhadas entre programas, limitado a 4." },
    ],
  },
  {
    slug: "programas-upgradeaveis",
    title: "Programas upgradeáveis",
    category: "contas-programas",
    level: "intermediario",
    tldr: "Por padrão, programas podem ser atualizados por uma upgrade authority, que pode ser removida para torná-los imutáveis.",
    analogy:
      "É como um aplicativo de celular cujo desenvolvedor pode publicar novas versões. Se o desenvolvedor jogar fora a chave de publicação, o app fica congelado para sempre naquela versão, e todos sabem que ninguém poderá mudá-lo.",
    body: [
      {
        heading: "Como funciona o upgrade",
        paragraphs: [
          "Programas publicados com o **BPF Upgradeable Loader** usam duas contas: a conta do programa (endereço fixo que os usuários chamam) e uma conta **ProgramData**, que guarda o bytecode e a **upgrade authority**.",
          "Para atualizar, a authority envia o novo bytecode e o loader substitui o conteúdo. O endereço do programa continua o mesmo, então os usuários não precisam mudar nada.",
        ],
      },
      {
        heading: "Imutabilidade",
        paragraphs: [
          "A upgrade authority pode ser transferida para outra chave (por exemplo, uma multisig) ou definida como **none**. Sem authority, o programa se torna **imutável** e não pode mais ser alterado.",
          "Essa escolha é um sinal de confiança: usuários podem verificar on-chain se um programa ainda pode mudar e quem controla isso.",
        ],
      },
    ],
    keyFacts: [
      { term: "Loader", value: "BPF Upgradeable Loader" },
      { term: "Contas", value: "Program + ProgramData (bytecode e authority)" },
      { term: "Tornar imutável", value: "Definir a upgrade authority como none" },
    ],
    code: {
      lang: "bash",
      caption: "Gerenciando a upgrade authority com a Solana CLI",
      source: `# Ver authority e dados do programa
solana program show <PROGRAM_ID>

# Transferir a authority para outra chave
solana program set-upgrade-authority <PROGRAM_ID> --new-upgrade-authority <NOVA_CHAVE>

# Tornar o programa imutável (irreversível)
solana program set-upgrade-authority <PROGRAM_ID> --final`,
    },
    pitfalls: [
      "Deixar a upgrade authority numa chave quente de um único desenvolvedor: se vazar, o programa pode ser trocado.",
      "Tornar o programa imutável antes de estar pronto: a operação não tem volta.",
      "Mudar o layout das contas num upgrade sem migrar os dados existentes.",
    ],
    faq: [
      {
        q: "O endereço do programa muda após um upgrade?",
        a: "Não. O program id é o mesmo; só o bytecode na conta ProgramData é trocado.",
      },
      {
        q: "Como sei se um programa é imutável?",
        a: "Consulte a conta do programa: se a upgrade authority for none, ele não pode mais ser alterado.",
      },
    ],
    related: ["programas", "solana-cli", "anchor"],
    glossary: [
      { term: "Upgrade authority", definition: "Chave autorizada a substituir o bytecode de um programa." },
      { term: "ProgramData", definition: "Conta que armazena o bytecode e a authority de um programa upgradeável." },
      { term: "Imutável", definition: "Programa sem upgrade authority, que não pode mais ser alterado." },
    ],
  },
];
