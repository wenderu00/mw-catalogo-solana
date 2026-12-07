import type { MetadataRoute } from "next";
import { concepts } from "@/content";

export const dynamic = "force-static";

const site = "https://solana.marciowendell.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = ["/", "/catalogo/", "/trilha/", "/ferramentas/", "/glossario/"].map((caminho) => ({
    url: `${site}${caminho}`,
    changeFrequency: "monthly" as const,
    priority: caminho === "/" ? 1 : 0.8,
  }));
  return [...paginas, ...concepts.map((c) => ({ url: `${site}/conceitos/${c.slug}/`, changeFrequency: "monthly" as const, priority: 0.6 }))];
}
