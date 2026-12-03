"use client";

import type { ReactNode } from "react";
import { Calculator } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/** Termo técnico com explicação curta em tooltip (focável pelo teclado). */
export function Term({ children, hint }: { children: ReactNode; hint: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className="cursor-help rounded-mark text-inherit underline decoration-line-control decoration-dotted underline-offset-4 hover:decoration-accent-line"
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent>{hint}</TooltipContent>
    </Tooltip>
  );
}

/** Botão "Como calculamos?" que abre um Dialog com a fórmula. */
export function HowDialog({ title, summary, children }: { title: string; summary: ReactNode; children: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm">
          <Calculator aria-hidden="true" />
          Como calculamos?
        </Button>
      </DialogTrigger>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{summary}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 text-ink-soft [&_code]:font-mono [&_code]:text-mono-sm [&_code]:text-ink">{children}</div>
      </DialogContent>
    </Dialog>
  );
}

/** Bloco de fórmula em mono, bordado. */
export function Formula({ children }: { children: ReactNode }) {
  return (
    <pre className="overflow-x-auto rounded-control border border-line bg-band px-4 py-3 font-mono text-mono-sm whitespace-pre-wrap text-ink">{children}</pre>
  );
}

export function ToolCard({
  title,
  description,
  how,
  children,
  className,
}: {
  title: ReactNode;
  description: ReactNode;
  how: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("gap-8", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <CardHeader className="max-w-measure">
          <CardTitle as="h2">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        {how}
      </div>
      {children}
    </Card>
  );
}

/** Linha de resultado: rótulo à esquerda, valor mono à direita. */
export function ResultRow({ label, value, unit, strong = false }: { label: ReactNode; value: ReactNode; unit?: ReactNode; strong?: boolean }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
      <dt className="text-sm text-ink-soft">{label}</dt>
      <dd className={cn("font-mono tabular-nums", strong ? "text-lg font-medium text-ink" : "text-mono-sm text-ink")}>
        {value}
        {unit && <span className="ml-1.5 text-mono-xs text-ink-muted">{unit}</span>}
      </dd>
    </div>
  );
}

export function Results({ children, className }: { children: ReactNode; className?: string }) {
  return <dl className={cn("flex flex-col divide-y divide-line rounded-control border border-line bg-ground px-4 py-1", className)}>{children}</dl>;
}
