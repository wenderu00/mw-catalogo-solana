import type { Category, Level } from "@/lib/types";

/** Classes estáticas (Tailwind precisa vê-las literalmente) por índice de cor de categoria. */
export const categoryBadgeClass: Record<Category["color"], string> = {
  1: "border-transparent bg-category-1-soft text-category-1-text",
  2: "border-transparent bg-category-2-soft text-category-2-text",
  3: "border-transparent bg-category-3-soft text-category-3-text",
  4: "border-transparent bg-category-4-soft text-category-4-text",
  5: "border-transparent bg-category-5-soft text-category-5-text",
  6: "border-transparent bg-category-6-soft text-category-6-text",
  7: "border-transparent bg-category-7-soft text-category-7-text",
  8: "border-transparent bg-category-8-soft text-category-8-text",
};

export const categoryLineClass: Record<Category["color"], string> = {
  1: "border-l-category-1-line",
  2: "border-l-category-2-line",
  3: "border-l-category-3-line",
  4: "border-l-category-4-line",
  5: "border-l-category-5-line",
  6: "border-l-category-6-line",
  7: "border-l-category-7-line",
  8: "border-l-category-8-line",
};

export const levelTone: Record<Level, "success" | "info" | "warning"> = {
  iniciante: "success",
  intermediario: "info",
  avancado: "warning",
};
