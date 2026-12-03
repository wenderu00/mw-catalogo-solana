"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { ArrowDownUp, LayoutGrid, List, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmptyState } from "@/components/ui/empty-state";
import { FormField } from "@/components/ui/form-field";
import { MultiSelect } from "@/components/ui/multi-select";
import { Pagination } from "@/components/ui/pagination";
import { SearchInput } from "@/components/ui/search-input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { categories, categoryById, concepts } from "@/content";
import { levelLabel, type CategoryId, type Concept, type Level } from "@/lib/types";
import { ConceptCard } from "@/components/catalog/concept-card";
import { CategoryBadge, LevelBadge, levelOrder, levels, normalize } from "@/components/catalog/meta";

const PAGE_SIZE = 12;

type LevelFilter = Level | "todos";
type View = "cards" | "tabela";
type Sort = "didatico" | "az";

const sortLabel: Record<Sort, string> = { didatico: "Didática", az: "A–Z" };

const categoryIds = new Set<string>(categories.map((c) => c.id));
const categoryOptions = categories.map((c) => ({ value: c.id, label: c.name }));

const columns: DataTableColumn<Concept>[] = [
  {
    id: "conceito",
    header: "Conceito",
    sortValue: (c) => c.title,
    cell: (c) => (
      <div className="flex min-w-48 flex-col gap-0.5">
        <Link href={`/conceitos/${c.slug}/`} className="font-medium text-ink underline-offset-4 hover:text-accent-text hover:underline">
          {c.title}
        </Link>
        <span className="hidden text-sm text-ink-muted md:block">{c.tldr}</span>
      </div>
    ),
  },
  {
    id: "categoria",
    header: "Categoria",
    sortValue: (c) => categoryById[c.category]?.name ?? c.category,
    cell: (c) => (categoryById[c.category] ? <CategoryBadge category={categoryById[c.category]} /> : c.category),
  },
  {
    id: "nivel",
    header: "Nível",
    sortValue: (c) => levelOrder[c.level],
    cell: (c) => <LevelBadge level={c.level} />,
  },
];

/** Lê ?categoria= (um id ou vários separados por vírgula) e remonta os filtros quando ele muda. */
export function CatalogBrowser() {
  const params = useSearchParams();
  const raw = params.get("categoria") ?? "";
  const initial = raw.split(",").filter((id) => categoryIds.has(id)) as CategoryId[];
  return <CatalogFilters key={raw} initialCategories={initial} />;
}

function CatalogFilters({ initialCategories }: { initialCategories: CategoryId[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<LevelFilter>("todos");
  const [selected, setSelected] = useState<string[]>(initialCategories);
  const [view, setView] = useState<View>("cards");
  const [sort, setSort] = useState<Sort>("didatico");
  const [page, setPage] = useState(1);
  const resultsRef = useRef<HTMLDivElement>(null);

  const index = useMemo(
    () => concepts.map((c) => ({ concept: c, text: normalize([c.title, c.slug, c.tldr, ...(c.glossary ?? []).map((g) => g.term)].join(" ")) })),
    [],
  );

  const results = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    const filtered = index
      .filter(({ concept, text }) => {
        if (level !== "todos" && concept.level !== level) return false;
        if (selected.length && !selected.includes(concept.category)) return false;
        return terms.every((t) => text.includes(t));
      })
      .map(({ concept }) => concept);
    return sort === "az" ? [...filtered].sort((a, b) => a.title.localeCompare(b.title, "pt-BR")) : filtered;
  }, [index, query, level, selected, sort]);

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const hasFilters = query !== "" || level !== "todos" || selected.length > 0;

  // Toda mudança de filtro volta para a página 1.
  const withReset =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setPage(1);
    };

  function clearFilters() {
    setQuery("");
    setLevel("todos");
    setSelected([]);
    setPage(1);
  }

  function changePage(next: number) {
    setPage(next);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const countText =
    results.length === concepts.length
      ? `${concepts.length} ${concepts.length === 1 ? "conceito" : "conceitos"}`
      : `${results.length} de ${concepts.length} ${concepts.length === 1 ? "conceito" : "conceitos"}`;

  return (
    <div className="flex flex-col gap-6">
      <div role="search" aria-label="Filtrar conceitos" className="flex flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Buscar">
            <SearchInput
              value={query}
              onValueChange={withReset(setQuery)}
              placeholder="Título, resumo ou termo: PDA, rent, slot…"
            />
          </FormField>
          <FormField label="Categorias">
            <MultiSelect
              options={categoryOptions}
              value={selected}
              onValueChange={withReset(setSelected)}
              placeholder="Todas as categorias"
              addLabel="Adicionar"
              searchPlaceholder="Buscar categoria"
              emptyText="Nenhuma categoria"
              listLabel="Categorias"
              removeLabel={(label) => `Remover filtro ${label}`}
            />
          </FormField>
        </div>

        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <div className="flex flex-col gap-2">
            <span aria-hidden="true" className="text-sm leading-none font-medium text-ink">
              Nível
            </span>
            <ToggleGroup
              type="single"
              size="sm"
              aria-label="Nível"
              value={level}
              onValueChange={(value) => value && withReset(setLevel)(value as LevelFilter)}
              className="max-w-full overflow-x-auto"
            >
              <ToggleGroupItem value="todos">Todos</ToggleGroupItem>
              {levels.map((l) => (
                <ToggleGroupItem key={l} value={l}>
                  {levelLabel[l]}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="ml-auto flex flex-wrap items-end gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="sm" aria-label={`Ordenar: ${sortLabel[sort]}`}>
                  <ArrowDownUp aria-hidden="true" />
                  {sortLabel[sort]}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Ordenar por</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={sort} onValueChange={(value) => withReset(setSort)(value as Sort)}>
                  <DropdownMenuRadioItem value="didatico">Ordem didática</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="az">Alfabética (A–Z)</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <ToggleGroup type="single" size="sm" aria-label="Visualização" value={view} onValueChange={(value) => value && setView(value as View)}>
              <ToggleGroupItem value="cards" aria-label="Cartões">
                <LayoutGrid aria-hidden="true" />
                <span className="hidden sm:inline">Cartões</span>
              </ToggleGroupItem>
              <ToggleGroupItem value="tabela" aria-label="Tabela">
                <List aria-hidden="true" />
                <span className="hidden sm:inline">Tabela</span>
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </div>

      <div ref={resultsRef} className="flex scroll-mt-24 flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <p role="status" aria-live="polite" className="font-mono text-mono-sm text-ink-muted">
          {countText}
        </p>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Limpar filtros
          </Button>
        )}
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon={<SearchX aria-hidden="true" />}
          comment={concepts.length === 0 ? "conteúdo em preparação" : "0 resultados"}
          title={concepts.length === 0 ? "O catálogo ainda está vazio" : "Nenhum conceito encontrado"}
          description={
            concepts.length === 0 ? "Os conceitos estão sendo escritos. Volte em breve." : "Tente outro termo, outro nível ou menos categorias."
          }
          actions={
            hasFilters ? (
              <Button variant="secondary" onClick={clearFilters}>
                Limpar filtros
              </Button>
            ) : undefined
          }
        />
      ) : view === "cards" ? (
        <>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((c) => (
              <li key={c.slug}>
                <ConceptCard concept={c} headingLevel="h2" onShowCategory={(id) => withReset(setSelected)([id])} />
              </li>
            ))}
          </ul>
          {pageCount > 1 && (
            <Pagination
              className="justify-center"
              page={currentPage}
              pageCount={pageCount}
              onPageChange={changePage}
              labels={{ navigation: "Páginas do catálogo" }}
            />
          )}
        </>
      ) : (
        <DataTable
          data={results}
          columns={columns}
          getRowId={(c) => c.slug}
          pageSize={PAGE_SIZE}
          paginationLabel="Páginas da tabela"
          caption={(range) => `Conceitos ${range.first}–${range.last} de ${range.total}`}
        />
      )}
    </div>
  );
}
