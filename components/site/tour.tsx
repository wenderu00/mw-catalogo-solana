"use client";

import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Tour, type TourStep } from "@/components/ui/tour";
import { Kbd } from "@/components/ui/kbd";
import { withBase } from "@/lib/paths";

const KEY = "sol-tour-v1";

function readSeen() {
  try {
    return window.localStorage.getItem(KEY) !== null;
  } catch {
    // sem localStorage não há como lembrar: não incomoda a cada visita
    return true;
  }
}

function markSeen() {
  try {
    window.localStorage.setItem(KEY, new Date().toISOString());
  } catch {
    /* ignora */
  }
}

const subscribeNothing = () => () => {};

function subscribeResize(notify: () => void) {
  window.addEventListener("resize", notify, { passive: true });
  return () => window.removeEventListener("resize", notify);
}

function isVisible(selector: string) {
  const element = document.querySelector<HTMLElement>(selector);
  if (!element) return false;
  const style = window.getComputedStyle(element);
  return element.getClientRects().length > 0 && style.visibility !== "hidden" && style.display !== "none";
}

/** Tour de primeira visita — só na página inicial, só depois de montar no cliente. */
export function SiteTour() {
  const pathname = usePathname();
  // snapshot do servidor = "já visto": nada é renderizado no HTML estático nem na hidratação
  const seen = useSyncExternalStore(subscribeNothing, readSeen, () => true);
  const themeVisible = useSyncExternalStore(subscribeResize, () => isVisible("#tour-theme"), () => false);
  const [closed, setClosed] = useState(false);

  const isHome = pathname === "/" || pathname === "";
  if (!isHome || seen || closed) return null;

  const finish = () => {
    markSeen();
    setClosed(true);
  };

  const steps: TourStep[] = [
    {
      placement: "center",
      title: "Bem-vindo ao Catálogo Solana",
      content:
        "Um catálogo didático dos conceitos da Solana — de contas e transações a consenso e staking — explicados com analogias e exemplos. Em 30 segundos, mostramos onde fica cada coisa.",
    },
    {
      target: "#tour-search",
      placement: "bottom",
      title: "Busque qualquer conceito",
      content: (
        <>
          Abra a busca a qualquer momento com <Kbd>⌘</Kbd> <Kbd>K</Kbd> no Mac ou <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> no Windows e Linux. Experimente
          “PDA”, “rent” ou “slot”.
        </>
      ),
    },
    ...(themeVisible
      ? [
          {
            target: "#tour-theme",
            placement: "bottom" as const,
            title: "Claro ou escuro",
            content: "Alterne o tema aqui. A escolha fica salva neste navegador.",
          },
        ]
      : []),
    {
      placement: "center",
      title: "Por onde começar?",
      content: (
        <>
          Siga a{" "}
          <a href={withBase("/trilha/")} onClick={markSeen} className="font-medium text-accent-text underline underline-offset-4">
            Trilha de aprendizado
          </a>
          : os conceitos na ordem sugerida, do iniciante ao avançado, com o seu progresso salvo.
        </>
      ),
    },
  ];

  return (
    <Tour
      steps={steps}
      defaultOpen
      onOpenChange={(open) => {
        if (!open) finish();
      }}
      labels={{ finish: "Começar" }}
    />
  );
}
