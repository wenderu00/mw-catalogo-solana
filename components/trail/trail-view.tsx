"use client";

import { useId, useMemo, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import type { Level } from "@/lib/types";
import { levelLabel } from "@/lib/types";
import { conceptHref } from "@/lib/paths";
import { cn } from "@/lib/utils";
import { Stepper } from "@/components/ui/stepper";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Meter } from "@/components/ui/meter";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { toast } from "@/components/ui/toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { getTrailServerSnapshot, getTrailSnapshot, parseTrail, subscribeTrail, writeTrail } from "./trail-store";

export type TrailItem = {
  slug: string;
  title: string;
  tldr: string;
  level: Level;
  categoryName: string;
  color: number;
};

const levels: Level[] = ["iniciante", "intermediario", "avancado"];

const stageIntro: Record<Level, string> = {
  iniciante: "Os conceitos de base. Comece por aqui, mesmo sem experiência prévia.",
  intermediario: "Com o básico em mãos, veja como as peças da rede funcionam por dentro.",
  avancado: "Detalhes para quem vai construir, operar ou se aprofundar na Solana.",
};

/** Classes literais para o Tailwind detectar (cores de categoria 1–8). */
const categoryClasses: Record<number, string> = {
  1: "bg-category-1-soft text-category-1-text",
  2: "bg-category-2-soft text-category-2-text",
  3: "bg-category-3-soft text-category-3-text",
  4: "bg-category-4-soft text-category-4-text",
  5: "bg-category-5-soft text-category-5-text",
  6: "bg-category-6-soft text-category-6-text",
  7: "bg-category-7-soft text-category-7-text",
  8: "bg-category-8-soft text-category-8-text",
};

const number = new Intl.NumberFormat("pt-BR");

export function TrailView({ items }: { items: TrailItem[] }) {
  const raw = useSyncExternalStore(subscribeTrail, getTrailSnapshot, getTrailServerSnapshot);
  const validSlugs = useMemo(() => new Set(items.map((item) => item.slug)), [items]);
  const done = useMemo(() => new Set(parseTrail(raw).filter((slug) => validSlugs.has(slug))), [raw, validSlugs]);
  const [hideDone, setHideDone] = useState(false);
  const switchId = useId();

  const stages = levels.map((level) => {
    const list = items.filter((item) => item.level === level);
    const completed = list.filter((item) => done.has(item.slug)).length;
    return { level, list, completed, total: list.length, finished: list.length > 0 && completed === list.length };
  });

  const total = items.length;
  const completedAll = done.size;
  const firstOpen = stages.findIndex((stage) => stage.total > 0 && !stage.finished);
  const current = total === 0 ? 0 : firstOpen === -1 ? levels.length : firstOpen;

  function toggle(item: TrailItem, checked: boolean) {
    const next = new Set(done);
    if (checked) next.add(item.slug);
    else next.delete(item.slug);
    writeTrail(next);

    if (!checked) return;
    const stage = stages.find((s) => s.level === item.level);
    if (!stage) return;
    const stageDone = stage.list.every((c) => next.has(c.slug));
    if (!stageDone) return;
    const allDone = items.every((c) => next.has(c.slug));
    toast(
      allDone
        ? { tone: "success", title: "Trilha completa!", description: "Você marcou todos os conceitos da trilha como entendidos." }
        : {
            tone: "success",
            title: `Etapa ${levelLabel[item.level]} concluída`,
            description: `Os ${number.format(stage.total)} conceitos desta etapa estão marcados como entendidos.`,
          },
    );
  }

  function reset() {
    writeTrail([]);
    toast({ tone: "info", title: "Progresso zerado", description: "Todos os conceitos voltaram a ficar pendentes." });
  }

  function scrollToStage(index: number) {
    document.getElementById(`etapa-${levels[index]}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (total === 0) {
    return (
      <EmptyState
        className="mt-10"
        comment="trilha vazia"
        title="A trilha está sendo preparada"
        description="Os conceitos ainda estão sendo escritos. Volte em breve para seguir o caminho do iniciante ao avançado."
      />
    );
  }

  return (
    <div className="mt-10 flex flex-col gap-12">
      <Card className="gap-6">
        <Progress
          value={completedAll}
          max={total}
          label="Progresso geral"
          showValue
          valueText={`${number.format(completedAll)} de ${number.format(total)}`}
        />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Switch id={switchId} checked={hideDone} onCheckedChange={setHideDone} />
            <Label htmlFor={switchId} className="font-normal">
              Ocultar concluídos
            </Label>
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" disabled={completedAll === 0}>
                <RotateCcw aria-hidden="true" />
                Zerar progresso
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>Zerar o progresso?</AlertDialogTitle>
                <AlertDialogDescription>
                  Os {number.format(completedAll)} conceitos marcados como “já entendi” voltarão a ficar pendentes. O progresso fica salvo só
                  neste navegador, então não dá para desfazer.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={reset}>Zerar progresso</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <Stepper
          aria-label="Etapas da trilha"
          current={current}
          onStepChange={scrollToStage}
          steps={stages.map((stage) => ({
            title: levelLabel[stage.level],
            description: `${number.format(stage.completed)}/${number.format(stage.total)} entendidos`,
          }))}
        />
      </Card>

      {stages.map((stage, index) => {
        const visible = hideDone ? stage.list.filter((item) => !done.has(item.slug)) : stage.list;
        const headingId = `etapa-${stage.level}-titulo`;
        return (
          <section key={stage.level} id={`etapa-${stage.level}`} aria-labelledby={headingId} className="flex scroll-mt-24 flex-col gap-5">
            <div className="flex flex-col gap-4 border-b border-line pb-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-mono-xs tracking-kicker text-accent-text uppercase">Etapa {index + 1}</p>
                  <h2 id={headingId} className="font-display text-display-sm font-extrabold text-ink">
                    {levelLabel[stage.level]}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge tone={stage.finished ? "success" : "neutral"}>
                    {number.format(stage.completed)}/{number.format(stage.total)}
                  </Badge>
                  {stage.finished && <Badge tone="success" appearance="outline">concluída</Badge>}
                </div>
              </div>
              <p className="max-w-measure text-ink-soft">{stageIntro[stage.level]}</p>
              {stage.total > 0 && <Meter label={`Etapa ${levelLabel[stage.level]}`} value={stage.completed} max={stage.total} />}
            </div>

            {stage.total === 0 ? (
              <p className="font-mono text-mono-sm text-ink-muted">{"// nenhum conceito nesta etapa ainda"}</p>
            ) : visible.length === 0 ? (
              <p className="font-mono text-mono-sm text-ink-muted">{"// etapa concluída — conceitos ocultos"}</p>
            ) : (
              <ol className="flex flex-col divide-y divide-line rounded-card border border-line">
                {visible.map((item) => (
                  <TrailRow key={item.slug} item={item} checked={done.has(item.slug)} onToggle={toggle} />
                ))}
              </ol>
            )}
          </section>
        );
      })}
    </div>
  );
}

function TrailRow({ item, checked, onToggle }: { item: TrailItem; checked: boolean; onToggle: (item: TrailItem, checked: boolean) => void }) {
  const id = useId();
  return (
    <li className={cn("flex flex-col gap-3 p-4 transition-colors duration-base sm:flex-row sm:items-start sm:gap-6 sm:p-5", checked && "bg-band")}>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={conceptHref(item.slug)}
            className={cn(
              "group inline-flex items-center gap-1 rounded-mark font-medium text-ink underline-offset-4 hover:text-accent-text hover:underline",
              checked && "text-ink-soft",
            )}
          >
            {item.title}
            <ArrowUpRight aria-hidden="true" className="size-4 text-ink-muted group-hover:text-accent-text" />
          </a>
          <span className={cn("rounded-control px-2 py-0.5 font-mono text-mono-xs", categoryClasses[item.color] ?? categoryClasses[1])}>
            {item.categoryName}
          </span>
        </div>
        <p className="max-w-measure text-sm text-ink-soft">{item.tldr}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Checkbox id={id} checked={checked} onCheckedChange={(value) => onToggle(item, value === true)} />
        <Label htmlFor={id} className="font-normal text-ink-soft">
          Já entendi<span className="sr-only">: {item.title}</span>
        </Label>
      </div>
    </li>
  );
}
