"use client";

import { useState } from "react";
import { FormField } from "@/components/ui/form-field";
import { NumberInput } from "@/components/ui/number-input";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Formula, HowDialog, ResultRow, Results, Term, ToolCard } from "./shared";
import {
  ACCOUNT_STORAGE_OVERHEAD,
  formatInt,
  formatSol,
  LAMPORTS_PER_BYTE_YEAR,
  MAX_ACCOUNT_DATA,
  RENT_LAMPORTS_PER_BYTE,
  rentExemptMinimum,
} from "./math";

const SLIDER_MAX = 10_240;

const presets = [
  { id: "vazia", label: "Conta vazia (carteira)", bytes: 0 },
  { id: "token", label: "Token account", bytes: 165 },
  { id: "mint", label: "Mint", bytes: 82 },
] as const;

const CUSTOM = "personalizada";

export function RentCalculator() {
  const [bytes, setBytes] = useState(165);
  const [customSelected, setCustomSelected] = useState(false);
  const matched = presets.find((preset) => preset.bytes === bytes);
  const selected = customSelected || !matched ? CUSTOM : matched.id;
  const minimum = rentExemptMinimum(bytes);

  return (
    <ToolCard
      title="Calculadora de rent"
      description={
        <>
          Toda conta precisa guardar um saldo mínimo proporcional ao espaço que ocupa — o{" "}
          <Term hint="Saldo mínimo que mantém a conta viva. É devolvido integralmente se a conta for fechada.">mínimo rent-exempt</Term>. Esse
          valor não é gasto: volta para você quando a conta é fechada.
        </>
      }
      how={
        <HowDialog title="Como calculamos o rent" summary="Um preço fixo por byte, multiplicado pelo tamanho da conta mais um overhead fixo.">
          <Formula>{`mínimo = (${ACCOUNT_STORAGE_OVERHEAD} + bytes de dados) × ${formatInt(RENT_LAMPORTS_PER_BYTE)} lamports`}</Formula>
          <p>
            <strong className="text-ink">{ACCOUNT_STORAGE_OVERHEAD} bytes</strong> é o overhead que toda conta tem, mesmo sem dados: endereço,
            dono, saldo e outros metadados.
          </p>
          <p>
            <strong className="text-ink">{formatInt(RENT_LAMPORTS_PER_BYTE)} lamports por byte</strong> vem de{" "}
            <code>{formatInt(LAMPORTS_PER_BYTE_YEAR)} lamports/byte-ano × 2 anos</code>: a conta é isenta quando guarda o equivalente a dois anos
            de rent.
          </p>
          <p>
            Exemplos: uma conta vazia custa <code>128 × 6.960 = 890.880</code> lamports; uma token account de 165 bytes custa{" "}
            <code>(128 + 165) × 6.960 = 2.039.280</code> lamports. O limite de dados por conta é de 10 MiB (10.485.760 bytes).
          </p>
        </HowDialog>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Tipo de conta" description="Tamanhos comuns de dados, em bytes.">
          <Select
            value={selected}
            onValueChange={(value) => {
              const preset = presets.find((p) => p.id === value);
              setCustomSelected(!preset);
              if (preset) setBytes(preset.bytes);
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {presets.map((preset) => (
                <SelectItem key={preset.id} value={preset.id}>
                  {preset.label} · {preset.bytes} B
                </SelectItem>
              ))}
              <SelectItem value={CUSTOM}>Conta personalizada</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
        <FormField label="Bytes de dados" description={`De 0 a ${formatInt(MAX_ACCOUNT_DATA)} (10 MiB).`}>
          <NumberInput
            min={0}
            max={MAX_ACCOUNT_DATA}
            step={1}
            value={bytes}
            onValueChange={(value) => {
              setCustomSelected(false);
              setBytes(Math.min(MAX_ACCOUNT_DATA, Math.max(0, Math.trunc(value ?? 0))));
            }}
            decrementLabel="Menos 1 byte"
            incrementLabel="Mais 1 byte"
          />
        </FormField>
      </div>

      <FormField label="Ajuste rápido (0 a 10.240 bytes)" description="Para contas maiores, digite o valor no campo acima.">
        <Slider
          min={0}
          max={SLIDER_MAX}
          step={1}
          value={[Math.min(bytes, SLIDER_MAX)]}
          formatValue={(value) => `${formatInt(value)} bytes`}
          onValueChange={([value]) => {
            setCustomSelected(false);
            setBytes(value ?? 0);
          }}
        />
      </FormField>

      <Separator />

      <Results>
        <ResultRow label="Tamanho cobrado" value={formatInt(ACCOUNT_STORAGE_OVERHEAD + bytes)} unit={`bytes (${ACCOUNT_STORAGE_OVERHEAD} + ${formatInt(bytes)})`} />
        <ResultRow label="Mínimo rent-exempt" value={formatInt(minimum)} unit="lamports" strong />
        <ResultRow label="Em SOL" value={formatSol(minimum)} unit="SOL" strong />
      </Results>
      <p className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
        <Badge tone="success">reembolsável</Badge>
        Fechar a conta devolve todo esse saldo para quem você indicar.
      </p>
    </ToolCard>
  );
}
