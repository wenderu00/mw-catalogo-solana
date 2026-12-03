"use client";

import NextLink from "next/link";
import { Fragment, useMemo, useState } from "react";
import { BookX } from "lucide-react";
import type { GlossaryEntry } from "@/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Link } from "@/components/ui/link";
import { SearchInput } from "@/components/ui/search-input";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const letterOf = (term: string) => {
  const first = normalize(term.trim()).charAt(0).toUpperCase();
  return /[A-Z]/.test(first) ? first : "#";
};

export function GlossaryBrowser({ entries }: { entries: GlossaryEntry[] }) {
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("");

  const available = useMemo(() => new Set(entries.map((e) => letterOf(e.term))), [entries]);
  const letters = available.has("#") ? [...ALPHABET, "#"] : ALPHABET;

  const groups = useMemo(() => {
    const q = normalize(query.trim());
    const filtered = entries.filter(
      (e) => (!letter || letterOf(e.term) === letter) && (!q || normalize(`${e.term} ${e.definition} ${e.conceptTitle}`).includes(q)),
    );
    const map = new Map<string, GlossaryEntry[]>();
    for (const e of filtered) {
      const l = letterOf(e.term);
      map.set(l, [...(map.get(l) ?? []), e]);
    }
    return [...map.entries()].sort(([a], [b]) => (a === "#" ? 1 : b === "#" ? -1 : a.localeCompare(b)));
  }, [entries, query, letter]);

  const count = groups.reduce((n, [, list]) => n + list.length, 0);

  function reset() {
    setQuery("");
    setLetter("");
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-full max-w-md flex-1">
            <SearchInput
              value={query}
              onValueChange={setQuery}
              placeholder="Buscar termo, definição ou conceito"
              aria-label="Buscar no glossário"
            />
          </div>
          <Badge tone="accent" aria-live="polite">
            {count} {count === 1 ? "termo" : "termos"}
          </Badge>
        </div>
        <ToggleGroup
          type="single"
          size="sm"
          aria-label="Filtrar por letra inicial"
          value={letter}
          onValueChange={setLetter}
          className="h-auto w-full flex-wrap"
        >
          {letters.map((l) => (
            <ToggleGroupItem key={l} value={l} disabled={!available.has(l)} className="h-7 min-w-7 px-2">
              {l}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {count === 0 ? (
        <EmptyState
          icon={<BookX aria-hidden="true" />}
          comment={entries.length === 0 ? "glossário vazio" : "nenhum resultado"}
          title={entries.length === 0 ? "O glossário ainda está sendo escrito" : "Nenhum termo encontrado"}
          description={
            entries.length === 0
              ? "Os termos aparecem aqui conforme os conceitos são publicados."
              : "Tente outra palavra ou remova o filtro de letra."
          }
          actions={
            entries.length > 0 ? (
              <Button variant="secondary" onClick={reset}>
                Limpar filtros
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="flex flex-col gap-8">
          {groups.map(([l, list], gi) => (
            <Fragment key={l}>
              {gi > 0 && <Separator />}
              <section aria-labelledby={`letra-${l}`} className="flex flex-col gap-4">
                <div className="flex items-baseline gap-3">
                  <h2 id={`letra-${l}`} className="font-display text-display-sm font-extrabold text-accent-text">
                    {l}
                  </h2>
                  <span className="font-mono text-mono-xs text-ink-muted">{list.length}</span>
                </div>
                <Table className="table-fixed">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[28%]">Termo</TableHead>
                      <TableHead>Definição</TableHead>
                      <TableHead className="w-[24%]">Conceito</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {list.map((e) => (
                      <TableRow key={e.term}>
                        <TableCell className="align-top font-mono text-mono-sm font-medium text-ink [overflow-wrap:anywhere]">{e.term}</TableCell>
                        <TableCell className="align-top">{e.definition}</TableCell>
                        <TableCell className="align-top">
                          <Link asChild variant="inline" className="text-sm">
                            <NextLink href={`/conceitos/${e.slug}/`}>{e.conceptTitle}</NextLink>
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </section>
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
