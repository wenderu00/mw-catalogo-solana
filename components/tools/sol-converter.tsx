"use client";

import { useId, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { NumberInput } from "@/components/ui/number-input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Formula, HowDialog, ResultRow, Results, Term, ToolCard } from "./shared";
import { formatInt, formatSol, LAMPORTS_PER_SOL, parseSol } from "./math";

const MAX_SAFE = BigInt(Number.MAX_SAFE_INTEGER);

const presets = [
  { label: "1 SOL", lamports: LAMPORTS_PER_SOL },
  { label: "1 assinatura", lamports: BigInt(5_000) },
  { label: "rent de conta vazia", lamports: BigInt(890_880) },
  { label: "1 lamport", lamports: BigInt(1) },
];

export function SolConverter() {
  const [solText, setSolText] = useState("1");
  const parsed = parseSol(solText);
  const lamports = parsed?.ok ? parsed.lamports : null;
  const lamportsFieldValue = lamports !== null && lamports <= MAX_SAFE ? Number(lamports) : null;
  const tooBig = lamports !== null && lamports > MAX_SAFE;
  const presetsId = useId();

  return (
    <ToolCard
      title="Conversor SOL ↔ lamports"
      description={
        <>
          O <Term hint="A menor unidade de SOL: 0,000000001 SOL.">lamport</Term> é a menor unidade do SOL. Todo saldo, taxa e rent na rede é
          contado em lamports inteiros — as carteiras só mostram em SOL por conveniência.
        </>
      }
      how={
        <HowDialog title="Como convertemos" summary="Uma multiplicação (ou divisão) por um bilhão, feita com inteiros exatos.">
          <Formula>{"lamports = SOL × 1.000.000.000\nSOL      = lamports ÷ 1.000.000.000"}</Formula>
          <p>
            O nome homenageia Leslie Lamport, cientista da computação cujo trabalho em sistemas distribuídos influenciou o design da Solana.
            Como 1 lamport = 10⁻⁹ SOL, qualquer valor em SOL tem no máximo 9 casas decimais.
          </p>
          <p>
            Para não perder precisão, a conversão é feita com <code>BigInt</code> (inteiros de tamanho arbitrário), sem números de ponto
            flutuante. Assim, mesmo valores enormes aparecem exatos, dígito por dígito.
          </p>
        </HowDialog>
      }
    >
      <div className="grid items-start gap-6 md:grid-cols-[1fr_auto_1fr]">
        <FormField
          label="SOL"
          description="Use vírgula para decimais. Até 9 casas."
          error={parsed && !parsed.ok ? parsed.error : undefined}
        >
          <Input inputMode="decimal" autoComplete="off" className="font-mono" value={solText} onChange={(event) => setSolText(event.target.value)} />
        </FormField>
        <ArrowLeftRight aria-hidden="true" className="mx-auto hidden size-5 text-ink-muted md:mt-9 md:block" />
        <FormField
          label="lamports"
          description={tooBig ? "Valor grande demais para este campo; veja o resultado exato abaixo." : "Somente inteiros."}
        >
          <NumberInput
            min={0}
            max={Number.MAX_SAFE_INTEGER}
            step={1}
            formatOptions={{ maximumFractionDigits: 0 }}
            value={lamportsFieldValue}
            onValueChange={(value) => setSolText(value === null ? "" : formatSol(BigInt(Math.max(0, Math.trunc(value)))))}
            decrementLabel="Menos 1 lamport"
            incrementLabel="Mais 1 lamport"
          />
        </FormField>
      </div>

      <div className="flex flex-col gap-2">
        <p id={presetsId} className="font-mono text-mono-xs tracking-kicker text-ink-muted uppercase">
          Exemplos
        </p>
        <div role="group" aria-labelledby={presetsId} className="flex flex-wrap gap-2">
          {presets.map((preset) => (
            <Button key={preset.label} variant="secondary" size="sm" onClick={() => setSolText(formatSol(preset.lamports))}>
              {preset.label}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      <Results>
        <ResultRow label="Em SOL" value={lamports === null ? "—" : formatSol(lamports)} unit="SOL" strong />
        <ResultRow label="Em lamports" value={lamports === null ? "—" : formatInt(lamports)} unit="lamports" strong />
      </Results>
      <p className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
        <Badge tone="accent">1 SOL = 1.000.000.000 lamports</Badge>
        <span>exato, sem arredondamento</span>
      </p>
    </ToolCard>
  );
}
