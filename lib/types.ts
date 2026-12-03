export type Level = "iniciante" | "intermediario" | "avancado";

export type CategoryId =
  | "fundamentos"
  | "consenso"
  | "contas-programas"
  | "transacoes-fees"
  | "tokens"
  | "staking-validadores"
  | "desenvolvimento"
  | "ecossistema-usuario";

export interface Concept {
  slug: string;
  title: string;
  category: CategoryId;
  level: Level;
  /** Uma frase curta — aparece no card e no topo da página. */
  tldr: string;
  /** Explicação por analogia, "como se eu tivesse 5 anos". */
  analogy: string;
  /** Seções "Como funciona". Parágrafos curtos (2–4 frases). Pode usar **negrito** e `código`. */
  body: { heading: string; paragraphs: string[] }[];
  /** Números/fatos-chave → DescriptionList. */
  keyFacts?: { term: string; value: string }[];
  /** Passo a passo de um fluxo → Stepper/Timeline. */
  steps?: { title: string; description: string }[];
  /** Exemplo prático. */
  code?: { lang: "rust" | "ts" | "bash"; caption: string; source: string };
  /** Armadilhas comuns → Alert warning. */
  pitfalls?: string[];
  /** Perguntas frequentes → Accordion. */
  faq?: { q: string; a: string }[];
  /** Nota sobre algo ainda em mudança na rede. */
  evolving?: string;
  /** Slugs de conceitos relacionados (devem existir). */
  related: string[];
  /** Termos de glossário introduzidos por este conceito. */
  glossary?: { term: string; definition: string }[];
}

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  /** Nome do ícone lucide-react (componente). */
  icon: string;
  /** Índice de cor de categoria 1–8 (tokens --mw-chart-N / cat-N). */
  color: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
}

export const levelLabel: Record<Level, string> = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado",
};
