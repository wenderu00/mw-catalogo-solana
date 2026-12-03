"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, Filter, Link2 } from "lucide-react";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "@/components/ui/toast";
import { categoryById } from "@/content";
import { conceptHref } from "@/lib/paths";
import { levelLabel, type CategoryId, type Concept } from "@/lib/types";
import { CategoryBadge, LevelBadge, levelHint } from "@/components/catalog/meta";

export type ConceptCardProps = {
  concept: Concept;
  /** Ação do menu de contexto "Ver categoria". */
  onShowCategory?: (id: CategoryId) => void;
  headingLevel?: "h2" | "h3";
};

export function ConceptCard({ concept, onShowCategory, headingLevel = "h3" }: ConceptCardProps) {
  const router = useRouter();
  const category = categoryById[concept.category];
  const href = `/conceitos/${concept.slug}/`;

  async function copyLink() {
    const url = new URL(conceptHref(concept.slug), window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
      toast({ title: "Link copiado", description: concept.title, tone: "success" });
    } catch {
      toast({ title: "Não foi possível copiar o link", description: url, tone: "danger" });
    }
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Card interactive className="h-full gap-4 p-5">
          <div className="flex flex-wrap items-center gap-2">
            {category && <CategoryBadge category={category} />}
            <Tooltip>
              <TooltipTrigger
                aria-label={`Nível ${levelLabel[concept.level]}: ${levelHint[concept.level]}`}
                className="relative z-10 cursor-help rounded-control"
              >
                <LevelBadge level={concept.level} />
              </TooltipTrigger>
              <TooltipContent>{levelHint[concept.level]}</TooltipContent>
            </Tooltip>
          </div>
          <CardHeader>
            <CardTitle as={headingLevel} className="text-xl">
              <CardAction asChild>
                <Link href={href}>{concept.title}</Link>
              </CardAction>
            </CardTitle>
            <CardDescription className="text-sm">{concept.tldr}</CardDescription>
          </CardHeader>
        </Card>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>{concept.title}</ContextMenuLabel>
        <ContextMenuItem onSelect={() => router.push(href)}>
          <ExternalLink aria-hidden="true" /> Abrir
        </ContextMenuItem>
        <ContextMenuItem onSelect={copyLink}>
          <Link2 aria-hidden="true" /> Copiar link
        </ContextMenuItem>
        {onShowCategory && category && (
          <>
            <ContextMenuSeparator />
            <ContextMenuItem onSelect={() => onShowCategory(concept.category)}>
              <Filter aria-hidden="true" /> Ver categoria: {category.name}
            </ContextMenuItem>
          </>
        )}
      </ContextMenuContent>
    </ContextMenu>
  );
}
