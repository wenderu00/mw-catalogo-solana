import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeScript } from "@/components/ui/theme-toggle";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toast";
import { MotionProvider } from "@/components/ui/motion-provider";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteTour } from "@/components/site/tour";
import { Clarity } from "@/components/ui/clarity";

const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-bricolage" });

export const metadata: Metadata = {
  metadataBase: new URL("https://solana.marciowendell.com.br"),
  title: { default: "Catálogo Solana — conceitos explicados", template: "%s · Catálogo Solana" },
  description: "Um catálogo didático dos conceitos da Solana: contas, programas, transações, consenso, tokens, staking e mais.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Catálogo Solana" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={cn("antialiased", bricolage.variable, plexSans.variable, plexMono.variable)}>
      <head>
        <ThemeScript />
      </head>
      <body id="topo" className="flex min-h-dvh flex-col">
        <MotionProvider>
          <TooltipProvider>
            <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-tooltip focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent">
              Pular para o conteúdo
            </a>
            <SiteHeader />
            <main id="conteudo" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <SiteTour />
            <Toaster />
          </TooltipProvider>
        </MotionProvider>
        <Clarity id="zpkjbke6t3" dominio="solana.marciowendell.com.br" />
      </body>
    </html>
  );
}
