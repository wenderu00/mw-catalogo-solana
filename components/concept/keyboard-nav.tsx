"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Navega para o conceito anterior/próximo com ← e →. Ignora campos de texto e atalhos com modificadores. */
export function KeyboardNav({ prev, next }: { prev?: string; next?: string }) {
  const router = useRouter();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable=''], [contenteditable='true'], [role='tablist'], [role='dialog'], [role='slider']")) return;
      if (event.key === "ArrowLeft" && prev) router.push(`/conceitos/${prev}/`);
      if (event.key === "ArrowRight" && next) router.push(`/conceitos/${next}/`);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router]);

  return null;
}
