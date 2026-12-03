"use client";

import { useState, type ComponentType } from "react";
import { Coins, Gauge, HardDrive, Package } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Kbd } from "@/components/ui/kbd";
import { SolConverter } from "./sol-converter";
import { RentCalculator } from "./rent-calculator";
import { FeeEstimator } from "./fee-estimator";
import { TxSize } from "./tx-size";

type Tool = { id: string; label: string; icon: typeof Coins; Component: ComponentType<{ active?: boolean }> };

const tools: Tool[] = [
  { id: "conversor", label: "SOL ↔ lamports", icon: Coins, Component: SolConverter },
  { id: "rent", label: "Rent", icon: HardDrive, Component: RentCalculator },
  { id: "taxa", label: "Taxa", icon: Gauge, Component: FeeEstimator },
  { id: "tamanho", label: "Tamanho da transação", icon: Package, Component: TxSize },
];

export function ToolsTabs() {
  const [active, setActive] = useState("conversor");
  return (
    <div className="mt-10 flex flex-col gap-6">
      <p className="text-sm text-ink-muted">
        Tudo é calculado no seu navegador, sem rede. Nos campos numéricos, use <Kbd>↑</Kbd> <Kbd>↓</Kbd> para ajustar e <Kbd>PgUp</Kbd>{" "}
        <Kbd>PgDn</Kbd> para passos de 10.
      </p>
      <Tabs value={active} onValueChange={setActive}>
        <TabsList aria-label="Ferramentas">
          {tools.map(({ id, label, icon: Icon }) => (
            <TabsTrigger key={id} value={id}>
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tools.map(({ id, Component }) => (
          <TabsContent key={id} value={id} forceMount className="data-[state=inactive]:hidden">
            <Component active={active === id} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
