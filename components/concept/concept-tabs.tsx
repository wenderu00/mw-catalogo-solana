"use client";

import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type ConceptTab = { value: string; label: string; content: ReactNode };

/** Abas do conceito. O conteúdo é montado sempre (forceMount) para entrar no HTML estático. */
export function ConceptTabs({ tabs }: { tabs: ConceptTab[] }) {
  if (tabs.length === 0) return null;
  return (
    <Tabs defaultValue={tabs[0].value}>
      <TabsList aria-label="Detalhes do conceito">
        {tabs.map((t) => (
          <TabsTrigger key={t.value} value={t.value}>
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((t) => (
        <TabsContent key={t.value} value={t.value} forceMount className="data-[state=inactive]:hidden">
          {t.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
