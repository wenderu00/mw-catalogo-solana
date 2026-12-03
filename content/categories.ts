import type { Category, CategoryId } from "@/lib/types";

export const categories: Category[] = [
  { id: "fundamentos", name: "Fundamentos", description: "O que é a Solana, o SOL e como o tempo da rede é medido.", icon: "Sparkles", color: 1 },
  { id: "consenso", name: "Consenso & Desempenho", description: "Como milhares de validadores concordam rápido sobre a ordem das coisas.", icon: "Clock", color: 6 },
  { id: "contas-programas", name: "Contas & Programas", description: "Tudo na Solana é uma conta — inclusive o código.", icon: "Database", color: 2 },
  { id: "transacoes-fees", name: "Transações & Taxas", description: "Como uma ação vira transação, quanto custa e por que expira.", icon: "ArrowLeftRight", color: 4 },
  { id: "tokens", name: "Tokens & NFTs", description: "Criar, guardar e transferir ativos com os programas de token.", icon: "Coins", color: 3 },
  { id: "staking-validadores", name: "Staking & Validadores", description: "Quem roda a rede, como se protege e como é recompensado.", icon: "ShieldCheck", color: 5 },
  { id: "desenvolvimento", name: "Desenvolvimento", description: "Ferramentas e clusters para construir na Solana.", icon: "Code", color: 7 },
  { id: "ecossistema-usuario", name: "Carteiras & Usuário", description: "Chaves, carteiras e experiências de pagamento.", icon: "Wallet", color: 8 },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>;
