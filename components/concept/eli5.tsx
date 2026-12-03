"use client";

import { Baby, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export function Eli5({ defaultOpen, children }: { defaultOpen: boolean; children: ReactNode }) {
  return (
    <Collapsible defaultOpen={defaultOpen} className="rounded-card border border-line">
      <CollapsibleTrigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-medium text-ink transition-colors duration-base hover:text-accent-text">
        <span className="inline-flex items-center gap-3">
          <Baby aria-hidden="true" className="size-5 text-accent-text" />
          Explique como se eu tivesse 5 anos
        </span>
        <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-ink-muted transition-transform duration-base group-data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="border-t border-line px-5 py-4 text-ink-soft">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
