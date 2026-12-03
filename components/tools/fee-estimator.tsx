"use client";

import { useState } from "react";
import { Flame } from "lucide-react";
import { FormField } from "@/components/ui/form-field";
import { NumberInput } from "@/components/ui/number-input";
import { Slider } from "@/components/ui/slider";
import { Meter } from "@/components/ui/meter";
import { Chart } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";
import { Alert } from "@/components/ui/alert";
import { Formula, HowDialog, ResultRow, Results, Term, ToolCard } from "./shared";
import { feeEstimate, formatInt, formatSol, LAMPORTS_PER_SIGNATURE, MAX_CU_PER_TX } from "./math";

export function FeeEstimator({ active = true }: { active?: boolean }) {
  const [signatures, setSignatures] = useState(1);
  const [cuLimit, setCuLimit] = useState(200_000);
  const [price, setPrice] = useState(1_000);
  const fee = feeEstimate(signatures, cuLimit, price);

  const chartData = [
    { parte: "Taxa base", queimado: Number(fee.burned), lider: Number(fee.base - fee.burned) },
    { parte: "Prioridade", queimado: 0, lider: Number(fee.priority) },
  ];

  return (
    <ToolCard
      title="Estimador de taxa"
      description={
        <>
          Uma transação paga uma <strong className="font-medium text-ink">taxa base</strong> fixa por assinatura e, opcionalmente, uma{" "}
          <strong className="font-medium text-ink">taxa de prioridade</strong> para furar a fila quando a rede está disputada.
        </>
      }
      how={
        <HowDialog title="Como calculamos a taxa" summary="Duas parcelas somadas: base (por assinatura) e prioridade (por unidade de computação reservada).">
          <Formula>
            {`base       = ${formatInt(LAMPORTS_PER_SIGNATURE)} × assinaturas\nprioridade = ⌈ limite de CU × preço (micro-lamports) ÷ 1.000.000 ⌉\ntotal      = base + prioridade`}
          </Formula>
          <p>
            O preço da prioridade é definido em <code>micro-lamports</code> por CU (1 lamport = 1.000.000 micro-lamports), por isso a divisão.
            O resultado é arredondado para cima até o lamport inteiro.
          </p>
          <p>
            A prioridade é cobrada sobre o <strong className="text-ink">limite</strong> de CU que a transação pede, não sobre o que ela de fato
            consome. Pedir um limite justo (com uma folga pequena) evita pagar por computação que não foi usada.
          </p>
          <p>
            Destino: <strong className="text-ink">50% da taxa base é queimada</strong> e os outros 50% vão para o validador líder que produziu o
            bloco; <strong className="text-ink">100% da taxa de prioridade</strong> vai para o líder.
          </p>
        </HowDialog>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Assinaturas" description={`Cada uma custa ${formatInt(LAMPORTS_PER_SIGNATURE)} lamports.`}>
          <NumberInput min={1} max={127} step={1} value={signatures} onValueChange={(value) => setSignatures(Math.max(1, Math.trunc(value ?? 1)))} />
        </FormField>
        <FormField
          label="Preço por CU (micro-lamports)"
          description={
            <>
              <Term hint="Compute unit: a medida do trabalho de execução de uma transação.">CU</Term> é a unidade de computação. 0 = sem taxa de
              prioridade.
            </>
          }
        >
          <NumberInput min={0} max={1_000_000_000} step={100} value={price} onValueChange={(value) => setPrice(Math.max(0, Math.trunc(value ?? 0)))} />
        </FormField>
      </div>

      <div className="flex flex-col gap-4">
        <FormField label="Limite de compute units (CU)" description={`Até ${formatInt(MAX_CU_PER_TX)} CU por transação.`}>
          <Slider
            min={0}
            max={MAX_CU_PER_TX}
            step={1_000}
            value={[cuLimit]}
            formatValue={(value) => `${formatInt(value)} CU`}
            onValueChange={([value]) => setCuLimit(value ?? 0)}
          />
        </FormField>
        <Meter label="Limite de CU pedido" value={cuLimit} max={MAX_CU_PER_TX} rate={`${Math.round((cuLimit / MAX_CU_PER_TX) * 100)}% do máximo por transação`} />
      </div>

      <Separator />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Results>
            <ResultRow label={`Taxa base (${formatInt(signatures)} × ${formatInt(LAMPORTS_PER_SIGNATURE)})`} value={formatInt(fee.base)} unit="lamports" />
            <ResultRow label="Taxa de prioridade" value={formatInt(fee.priority)} unit="lamports" />
            <ResultRow label="Total" value={formatInt(fee.total)} unit="lamports" strong />
            <ResultRow label="Total em SOL" value={formatSol(fee.total)} unit="SOL" strong />
          </Results>
          <Alert tone="info" icon={<Flame aria-hidden="true" />} title="Para onde vai a taxa">
            50% da taxa base é queimada ({formatInt(fee.burned)} lamports); o restante da base e 100% da prioridade vão para o validador líder (
            {formatInt(fee.toLeader)} lamports).
          </Alert>
        </div>
        {active && <Chart
          kind="bar"
          stacked
          title="Composição da taxa"
          description="Quanto de cada parcela é queimado e quanto vai para o líder, em lamports."
          data={chartData}
          categoryKey="parte"
          series={[
            { key: "queimado", label: "Queimado" },
            { key: "lider", label: "Para o líder" },
          ]}
          unit="lamports"
          height={220}
        />}
      </div>
    </ToolCard>
  );
}
