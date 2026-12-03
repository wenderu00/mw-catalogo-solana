import type { Metadata } from "next";
import { getGlossary } from "@/content";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { GlossaryBrowser } from "@/components/concept/glossary-browser";

export const metadata: Metadata = {
  title: "Glossário",
  description: "Os termos da Solana em ordem alfabética, cada um com definição curta e link para o conceito onde aparece.",
};

export default function GlossaryPage() {
  const entries = getGlossary();
  return (
    <div className="mx-auto flex max-w-content flex-col gap-10 px-6 py-10 lg:py-14">
      <PageHeader
        kicker="de A a Z"
        title="Glossário"
        description="Os termos que aparecem ao longo do catálogo, com uma definição curta e o conceito onde cada um é explicado."
        actions={<Badge tone="accent" appearance="outline">{entries.length} termos</Badge>}
      />
      <GlossaryBrowser entries={entries} />
    </div>
  );
}
