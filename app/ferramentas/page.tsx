import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { BreadcrumbTrail } from "@/components/ui/breadcrumb";
import { ToolsTabs } from "@/components/tools/tools-tabs";
import { withBase } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Ferramentas",
  description: "Calculadoras didáticas da Solana: conversor SOL ↔ lamports, rent, taxas e tamanho de transação. Tudo local, sem rede.",
};

export default function FerramentasPage() {
  return (
    <div className="mx-auto max-w-content px-6 py-12 sm:py-16">
      <PageHeader
        breadcrumb={
          <BreadcrumbTrail
            items={[
              { label: "Início", href: withBase("/") },
              { label: "Ferramentas" },
            ]}
          />
        }
        kicker="Ferramentas"
        title="Calculadoras didáticas"
        description="Brinque com os números por trás da Solana: unidades, rent, taxas e o limite de tamanho das transações. Cada ferramenta explica a fórmula que usa."
      />
      <ToolsTabs />
    </div>
  );
}
