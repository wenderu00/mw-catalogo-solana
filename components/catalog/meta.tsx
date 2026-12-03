import { ArrowLeftRight, Circle, Clock, Code, Coins, Database, ShieldCheck, Sparkles, Wallet, type LucideIcon } from "lucide-react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Category, Level } from "@/lib/types";
import { levelLabel } from "@/lib/types";

/** Nome do ícone (string em content/categories.ts) → componente lucide. */
const icons: Record<string, LucideIcon> = { ArrowLeftRight, Clock, Code, Coins, Database, ShieldCheck, Sparkles, Wallet };

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Circle;
  return <Icon aria-hidden="true" className={className} />;
}

/** Classes literais para o Tailwind detectar. */
export const categoryBadgeClasses: Record<Category["color"], string> = {
  1: "bg-category-1-soft text-category-1-text",
  2: "bg-category-2-soft text-category-2-text",
  3: "bg-category-3-soft text-category-3-text",
  4: "bg-category-4-soft text-category-4-text",
  5: "bg-category-5-soft text-category-5-text",
  6: "bg-category-6-soft text-category-6-text",
  7: "bg-category-7-soft text-category-7-text",
  8: "bg-category-8-soft text-category-8-text",
};

export function CategoryBadge({ category, className, ...props }: Omit<BadgeProps, "tone" | "children"> & { category: Category }) {
  return (
    <Badge className={cn(categoryBadgeClasses[category.color], className)} {...props}>
      {category.name}
    </Badge>
  );
}

export const levels: Level[] = ["iniciante", "intermediario", "avancado"];
export const levelOrder: Record<Level, number> = { iniciante: 0, intermediario: 1, avancado: 2 };

export const levelHint: Record<Level, string> = {
  iniciante: "Sem pré-requisitos: um bom ponto de partida.",
  intermediario: "Supõe os fundamentos — contas, transações e taxas.",
  avancado: "Detalhes internos da rede e do desenvolvimento.",
};

const levelTone: Record<Level, BadgeProps["tone"]> = { iniciante: "success", intermediario: "info", avancado: "warning" };

export function LevelBadge({ level, className, ...props }: Omit<BadgeProps, "tone" | "children"> & { level: Level }) {
  return (
    <Badge tone={levelTone[level]} appearance="outline" className={className} {...props}>
      {levelLabel[level]}
    </Badge>
  );
}

/** Minúsculas e sem acentos, para busca. */
export const normalize = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
