import { Footer } from "@/components/ui/footer";
import { categories } from "@/content";
import { withBase } from "@/lib/paths";

export function SiteFooter() {
  return (
    <Footer
      title="Aprenda Solana em camadas."
      description="Comece pelo resumo de uma frase. Aprofunde só quando quiser. Conteúdo educativo, revisado em dezembro de 2026 — não é recomendação financeira. Projeto independente, sem ligação com a Solana Foundation."
      groups={[
        {
          title: "Navegar",
          links: [
            { href: withBase("/catalogo/"), label: "Catálogo" },
            { href: withBase("/trilha/"), label: "Trilha de aprendizado" },
            { href: withBase("/ferramentas/"), label: "Ferramentas" },
            { href: withBase("/glossario/"), label: "Glossário" },
          ],
        },
        {
          title: "Categorias",
          links: categories.slice(0, 4).map((c) => ({ href: withBase(`/catalogo/?categoria=${c.id}`), label: c.name })),
        },
        {
          title: "Mais categorias",
          links: categories.slice(4).map((c) => ({ href: withBase(`/catalogo/?categoria=${c.id}`), label: c.name })),
        },
        {
          title: "Fontes oficiais",
          links: [
            { href: "https://solana.com/docs", label: "solana.com/docs" },
            { href: "https://docs.anza.xyz", label: "docs.anza.xyz" },
            { href: "https://www.anchor-lang.com", label: "anchor-lang.com" },
          ],
        },
      ]}
      copyright="código MIT · textos CC BY 4.0 · feito com o design system MWDS"
      backToTop={{ href: "#topo" }}
    >
      <p className="max-w-prose text-sm text-ink-muted">
        Este site não usa cookies. Usa o Microsoft Clarity, que registra cliques, rolagem e uma gravação da navegação, para entender como as páginas são
        usadas; esses dados vão para a Microsoft.
      </p>
    </Footer>
  );
}
