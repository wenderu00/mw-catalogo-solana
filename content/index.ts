import type { CategoryId, Concept } from "@/lib/types";
import { fundamentos } from "./concepts/fundamentos";
import { consenso } from "./concepts/consenso";
import { contasProgramas } from "./concepts/contas-programas";
import { transacoesFees } from "./concepts/transacoes-fees";
import { tokens } from "./concepts/tokens";
import { stakingValidadores } from "./concepts/staking-validadores";
import { desenvolvimento } from "./concepts/desenvolvimento";
import { ecossistemaUsuario } from "./concepts/ecossistema-usuario";

export { categories, categoryById } from "./categories";

/** Ordem = ordem didática sugerida (usada na trilha e no prev/next). */
export const concepts: Concept[] = [
  ...fundamentos,
  ...consenso,
  ...contasProgramas,
  ...transacoesFees,
  ...tokens,
  ...stakingValidadores,
  ...desenvolvimento,
  ...ecossistemaUsuario,
];

export const getConcept = (slug: string) => concepts.find((c) => c.slug === slug);
export const getByCategory = (id: CategoryId) => concepts.filter((c) => c.category === id);
export const getNeighbors = (slug: string) => {
  const i = concepts.findIndex((c) => c.slug === slug);
  return { prev: i > 0 ? concepts[i - 1] : undefined, next: i >= 0 && i < concepts.length - 1 ? concepts[i + 1] : undefined };
};

export type GlossaryEntry = { term: string; definition: string; slug: string; conceptTitle: string };
export const getGlossary = (): GlossaryEntry[] => {
  const seen = new Map<string, GlossaryEntry>();
  for (const c of concepts)
    for (const g of c.glossary ?? []) {
      const key = g.term.toLowerCase();
      if (!seen.has(key)) seen.set(key, { ...g, slug: c.slug, conceptTitle: c.title });
    }
  return [...seen.values()].sort((a, b) => a.term.localeCompare(b.term, "pt-BR"));
};

/* Validação em tempo de build: slugs duplicados ou `related` inexistentes quebram o build. */
{
  const slugs = new Set<string>();
  for (const c of concepts) {
    if (slugs.has(c.slug)) throw new Error(`[conteúdo] slug duplicado: ${c.slug}`);
    slugs.add(c.slug);
  }
  for (const c of concepts)
    for (const r of c.related)
      if (!slugs.has(r)) throw new Error(`[conteúdo] ${c.slug} referencia conceito inexistente: ${r}`);
}
