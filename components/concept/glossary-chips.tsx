"use client";

import NextLink from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Link } from "@/components/ui/link";

export function GlossaryChips({ items }: { items: { term: string; definition: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((g) => (
        <li key={g.term}>
          <Popover>
            <PopoverTrigger className="inline-flex h-8 cursor-pointer items-center rounded-control border border-line-control px-3 font-mono text-mono-xs text-ink-soft transition-colors duration-base hover:border-accent-line hover:text-accent-text data-[state=open]:border-accent-line data-[state=open]:text-accent-text">
              {g.term}
            </PopoverTrigger>
            <PopoverContent className="flex flex-col gap-2">
              <p className="font-mono text-mono-sm font-medium text-ink">{g.term}</p>
              <p className="text-sm text-ink-soft">{g.definition}</p>
              <Link asChild variant="standalone" className="text-sm">
                <NextLink href="/glossario/">Ver glossário completo</NextLink>
              </Link>
            </PopoverContent>
          </Popover>
        </li>
      ))}
    </ul>
  );
}
