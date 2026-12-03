import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { BreadcrumbTrail } from "@/components/ui/breadcrumb";
import { TrailView, type TrailItem } from "@/components/trail/trail-view";
import { categoryById, concepts } from "@/content";
import { withBase } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Trilha de aprendizado",
  description: "Um caminho do iniciante ao avançado por todos os conceitos da Solana, com progresso salvo no seu navegador.",
};

export default function TrilhaPage() {
  const items: TrailItem[] = concepts.map((c) => {
    const category = categoryById[c.category];
    return {
      slug: c.slug,
      title: c.title,
      tldr: c.tldr,
      level: c.level,
      categoryName: category?.name ?? c.category,
      color: category?.color ?? 1,
    };
  });

  return (
    <div className="mx-auto max-w-content px-6 py-12 sm:py-16">
      <PageHeader
        breadcrumb={
          <BreadcrumbTrail
            items={[
              { label: "Início", href: withBase("/") },
              { label: "Trilha" },
            ]}
          />
        }
        kicker="Trilha de aprendizado"
        title="Do iniciante ao avançado"
        description="Siga os conceitos na ordem sugerida e marque “já entendi” conforme avança. O progresso fica salvo só neste navegador."
      />
      <TrailView items={items} />
    </div>
  );
}
