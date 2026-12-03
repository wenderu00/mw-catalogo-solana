"use client";

import { useId, useState } from "react";
import { FormField } from "@/components/ui/form-field";
import { NumberInput } from "@/components/ui/number-input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Formula, HowDialog, ResultRow, Results, Term, ToolCard } from "./shared";
import {
  formatInt,
  MAX_TX_BYTES,
  TX_ACCOUNT_BYTES,
  TX_HEADER_AND_BLOCKHASH_BYTES,
  TX_LOOKUP_INDEX_BYTES,
  TX_SIGNATURE_BYTES,
  txSizeEstimate,
} from "./math";

const int = (value: number | null, min: number) => Math.max(min, Math.trunc(value ?? min));

export function TxSize() {
  const [signatures, setSignatures] = useState(1);
  const [accounts, setAccounts] = useState(8);
  const [dataBytes, setDataBytes] = useState(100);
  const [useAlt, setUseAlt] = useState(false);
  const [lookedUpInput, setLookedUpInput] = useState(5);
  const switchId = useId();

  const safeAccounts = Math.max(accounts, signatures);
  const maxLookup = Math.max(0, safeAccounts - signatures);
  const lookedUp = useAlt ? Math.min(lookedUpInput, maxLookup) : 0;
  const { parts, total, staticAccounts } = txSizeEstimate({ signatures, accounts: safeAccounts, dataBytes, lookedUp });
  const over = total > MAX_TX_BYTES;
  const remaining = MAX_TX_BYTES - total;

  return (
    <ToolCard
      title="Tamanho da transação"
      description={
        <>
          Uma transação inteira precisa caber em <strong className="font-medium text-ink">{formatInt(MAX_TX_BYTES)} bytes</strong> — o espaço útil
          de um pacote de rede. Assinaturas e endereços de contas costumam ser o que mais ocupa.
        </>
      }
      how={
        <HowDialog title="Como estimamos o tamanho" summary="Uma soma aproximada dos maiores blocos da transação.">
          <Formula>
            {`total ≈ ${TX_HEADER_AND_BLOCKHASH_BYTES} (cabeçalho + blockhash)\n      + ${TX_SIGNATURE_BYTES} × assinaturas\n      + ${TX_ACCOUNT_BYTES} × contas estáticas\n      + dados das instruções\n      (+ ${TX_ACCOUNT_BYTES} pelo endereço da ALT + ${TX_LOOKUP_INDEX_BYTES} × contas buscadas na ALT)`}
          </Formula>
          <p>
            Cada assinatura ocupa 64 bytes e cada endereço de conta, 32 bytes. O cabeçalho da mensagem mais o blockhash recente somam cerca de 35
            bytes.
          </p>
          <p>
            Com uma <code>Address Lookup Table</code> (ALT), a transação referencia contas por um índice de 1 byte dentro de uma tabela
            publicada on-chain, em vez de repetir os 32 bytes de cada endereço. Quem assina continua precisando aparecer por extenso.
          </p>
          <p>
            É uma <strong className="text-ink">aproximação</strong>: ignoramos os prefixos de tamanho (compact-u16), os índices de programa e de
            contas de cada instrução e outros bytes pequenos. O valor real costuma ser um pouco maior.
          </p>
        </HowDialog>
      }
    >
      <div className="grid gap-6 md:grid-cols-3">
        <FormField label="Assinaturas" description={`${TX_SIGNATURE_BYTES} B cada.`}>
          <NumberInput min={1} max={64} value={signatures} onValueChange={(value) => setSignatures(int(value, 1))} />
        </FormField>
        <FormField label="Contas (incluindo assinantes e programas)" description={`${TX_ACCOUNT_BYTES} B cada.`}>
          <NumberInput min={1} max={256} value={accounts} onValueChange={(value) => setAccounts(int(value, 1))} />
        </FormField>
        <FormField label="Dados das instruções (bytes)" description="Soma dos dados de todas as instruções.">
          <NumberInput min={0} max={10_000} value={dataBytes} onValueChange={(value) => setDataBytes(int(value, 0))} />
        </FormField>
      </div>

      <div className="flex flex-col gap-4 rounded-control border border-line p-4">
        <div className="flex items-center gap-3">
          <Switch id={switchId} checked={useAlt} onCheckedChange={setUseAlt} />
          <Label htmlFor={switchId} className="font-normal">
            Usar Address Lookup Table
          </Label>
        </div>
        <p className="text-sm text-ink-muted">
          Uma <Term hint="Address Lookup Table: tabela on-chain de endereços que a transação referencia por índice.">ALT</Term> troca endereços de
          32 B por índices de 1 B (transações versionadas).
        </p>
        {useAlt && (
          <FormField
            label="Contas buscadas na tabela"
            description={`1 B cada, em vez de 32 B. Até ${formatInt(maxLookup)}: quem assina não pode vir da tabela.`}
            className="max-w-sm"
          >
            <NumberInput min={0} max={maxLookup} value={lookedUp} onValueChange={(value) => setLookedUpInput(int(value, 0))} />
          </FormField>
        )}
      </div>

      <Separator />

      <div className="flex flex-col gap-4">
        <Progress
          value={Math.min(total, MAX_TX_BYTES)}
          max={MAX_TX_BYTES}
          label="Tamanho estimado"
          showValue
          valueText={`${formatInt(total)} / ${formatInt(MAX_TX_BYTES)} B`}
        />
        <Results>
          <ResultRow label="Cabeçalho + blockhash" value={formatInt(parts.header)} unit="B" />
          <ResultRow label={`Assinaturas (${formatInt(signatures)} × ${TX_SIGNATURE_BYTES})`} value={formatInt(parts.signatures)} unit="B" />
          <ResultRow label={`Contas estáticas (${formatInt(staticAccounts)} × ${TX_ACCOUNT_BYTES})`} value={formatInt(parts.staticAccounts)} unit="B" />
          {useAlt && <ResultRow label={`ALT (32 + ${formatInt(lookedUp)} × 1)`} value={formatInt(parts.lookups)} unit="B" />}
          <ResultRow label="Dados das instruções" value={formatInt(parts.data)} unit="B" />
          <ResultRow
            label={
              <span className="flex items-center gap-2">
                Total estimado {over ? <Badge tone="danger">acima do limite</Badge> : <Badge tone="success">cabe</Badge>}
              </span>
            }
            value={formatInt(total)}
            unit="B"
            strong
          />
        </Results>
        {over ? (
          <Alert tone="danger" title={`Passou ${formatInt(-remaining)} bytes do limite`}>
            Essa transação não seria aceita pela rede. Tente reduzir contas usando uma Address Lookup Table, dividir o trabalho em mais de uma
            transação ou enviar menos dados por instrução.
          </Alert>
        ) : (
          <Alert tone="neutral" title={`Sobram cerca de ${formatInt(remaining)} bytes`}>
            Lembre que é uma aproximação ({TX_SIGNATURE_BYTES} B por assinatura, {TX_ACCOUNT_BYTES} B por conta, ~{TX_HEADER_AND_BLOCKHASH_BYTES} B de
            cabeçalho e blockhash); prefixos de tamanho e índices das instruções somam mais alguns bytes.
          </Alert>
        )}
      </div>
    </ToolCard>
  );
}
