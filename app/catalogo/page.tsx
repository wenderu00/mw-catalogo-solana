import type { Metadata } from "next";
import { Suspense } from "react";
import { BreadcrumbTrail } from "@/components/ui/breadcrumb";
import { PageHeader } from "@/components/ui/page-header";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { CatalogSkeleton } from "@/components/catalog/catalog-skeleton";
import { categories, concepts } from "@/content";
import { withBase } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Todos os conceitos da Solana em um só lugar: busque, filtre por nível e categoria e abra cada um para se aprofundar.",
};

export default function CatalogPage() {
  return (
    <div className="mx-auto flex max-w-content flex-col gap-8 px-6 pt-10 pb-20">
      <PageHeader
        breadcrumb={<BreadcrumbTrail items={[{ label: "Início", href: withBase("/") }, { label: "Catálogo" }]} />}
        kicker={`${concepts.length} conceitos · ${categories.length} categorias`}
        title="Catálogo de conceitos"
        description="Cada cartão resume um conceito em uma frase. Abra o que despertar curiosidade para ver a explicação completa."
      />
      <Suspense fallback={<CatalogSkeleton />}>
        <CatalogBrowser />
      </Suspense>
    </div>
  );
}
