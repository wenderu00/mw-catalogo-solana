"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { CodeComment } from "@/components/ui/code-comment";
import { IconButton } from "@/components/ui/icon-button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/components/ui/toast";

const langLabel = { rust: "Rust", ts: "TypeScript", bash: "Terminal" } as const;

export function CodeBlock({ lang, caption, source }: { lang: keyof typeof langLabel; caption: string; source: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
      toast({ title: "Código copiado", tone: "success", duration: 2500 });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Não foi possível copiar", description: "Selecione o trecho e copie manualmente.", tone: "danger" });
    }
  }

  return (
    <figure className="flex flex-col gap-2">
      <div className="overflow-hidden rounded-card border border-line bg-surface">
        <div className="flex items-center justify-between gap-3 border-b border-line py-1 pr-1 pl-4">
          <Badge appearance="outline">{langLabel[lang]}</Badge>
          <IconButton size="sm" aria-label={copied ? "Copiado" : "Copiar código"} onClick={copy}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          </IconButton>
        </div>
        <ScrollArea orientation="horizontal" aria-label={`Exemplo em ${langLabel[lang]}`}>
          <pre className="p-4 font-mono text-mono-sm text-ink">
            <code>{source}</code>
          </pre>
        </ScrollArea>
      </div>
      <figcaption>
        <CodeComment>{caption}</CodeComment>
      </figcaption>
    </figure>
  );
}
