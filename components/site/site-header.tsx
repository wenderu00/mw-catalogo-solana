"use client";

import { usePathname, useRouter } from "next/navigation";
import { Navbar } from "@/components/ui/navbar";
import { LogoBlock } from "@/components/ui/logo-block";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { CommandPalette, CommandPaletteItem, CommandPaletteTrigger } from "@/components/ui/command-palette";
import { CommandGroup } from "@/components/ui/command";
import { categories, getByCategory } from "@/content";
import { levelLabel } from "@/lib/types";
import { withBase } from "@/lib/paths";

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/catalogo/", label: "Catálogo" },
  { href: "/trilha/", label: "Trilha" },
  { href: "/ferramentas/", label: "Ferramentas" },
  { href: "/glossario/", label: "Glossário" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <Navbar
      collapseBelow="xl"
      brand={
        <a href={withBase("/")} className="flex items-center gap-3 no-underline" aria-label="Catálogo Solana — início">
          <LogoBlock size="sm">SOL</LogoBlock>
          <span className="hidden font-display text-lg font-bold text-ink sm:inline">catálogo</span>
        </a>
      }
      links={navLinks.map((l) => ({ href: withBase(l.href), label: l.label, current: isCurrent(l.href) }))}
      actions={
        <>
          <CommandPalette
            title="Buscar conceitos"
            placeholder="Busque um conceito: PDA, rent, slot…"
            emptyText="Nenhum conceito encontrado"
            trigger={<CommandPaletteTrigger id="tour-search" label="Buscar" />}
          >
            <CommandGroup heading="Páginas">
              {navLinks.map((l) => (
                <CommandPaletteItem key={l.href} value={`pagina ${l.label}`} onSelect={() => router.push(l.href)}>
                  {l.label}
                </CommandPaletteItem>
              ))}
            </CommandGroup>
            {categories.map((cat) => {
              const items = getByCategory(cat.id);
              if (!items.length) return null;
              return (
                <CommandGroup key={cat.id} heading={cat.name}>
                  {items.map((c) => (
                    <CommandPaletteItem
                      key={c.slug}
                      value={`${c.title} ${c.slug}`}
                      keywords={[c.tldr, cat.name, levelLabel[c.level]]}
                      onSelect={() => router.push(`/conceitos/${c.slug}/`)}
                    >
                      <span className="flex min-w-0 flex-col">
                        <span className="text-ink">{c.title}</span>
                        <span className="truncate text-sm text-ink-muted">{c.tldr}</span>
                      </span>
                    </CommandPaletteItem>
                  ))}
                </CommandGroup>
              );
            })}
          </CommandPalette>
          <ThemeToggle id="tour-theme" className="hidden xl:inline-flex" />
        </>
      }
      menuFooter={<ThemeToggle className="mt-6" />}
    />
  );
}
