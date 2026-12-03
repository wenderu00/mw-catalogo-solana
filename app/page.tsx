import Link from "next/link";
import { ArrowRight, Route } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Chart } from "@/components/ui/chart";
import { DotField } from "@/components/ui/dot-field";
import { FeatureGrid } from "@/components/ui/feature-grid";
import { Hero } from "@/components/ui/hero";
import { IconTile } from "@/components/ui/icon-tile";
import { Kbd } from "@/components/ui/kbd";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { ScrambleText } from "@/components/ui/scramble-text";
import { SectionTitle } from "@/components/ui/section-title";
import { StatCard } from "@/components/ui/stat-card";
import { Tilt } from "@/components/ui/tilt";
import { CategoryBadge, CategoryIcon, LevelBadge } from "@/components/catalog/meta";
import { categories, categoryById, concepts, getByCategory } from "@/content";

const plural = (n: number) => `${n} ${n === 1 ? "conceito" : "conceitos"}`;

export default function Home() {
  const counts = categories.map((c) => ({ category: c, count: getByCategory(c.id).length }));
  const starters = concepts.filter((c) => c.level === "iniciante").slice(0, 3);

  const stats = [
    { label: "Slot", value: "~400 ms", detail: "Tempo-alvo de cada slot, a janela em que um líder produz um bloco." },
    { label: "1 SOL", value: "10⁹", detail: "lamports — a menor unidade, como centavos do SOL." },
    { label: "Época", value: "432.000", detail: "slots, cerca de 2 dias. Marca o ciclo de staking." },
    { label: "Taxa base", value: "5.000", detail: "lamports por assinatura da transação." },
    { label: "Neste catálogo", value: String(concepts.length), detail: `conceitos em ${categories.length} categorias.` },
  ];

  // A paleta categórica do Chart pinta a série i com --mw-chart-(i+1): ordenar pela cor da categoria mantém cada barra na cor dela.
  const chartSeries = [...categories].sort((a, b) => a.color - b.color).map((c) => ({ key: c.id, label: c.name }));
  const chartData = [{ Catálogo: "Conceitos", ...Object.fromEntries(counts.map(({ category, count }) => [category.id, count])) }];

  return (
    <>
      <div className="relative isolate overflow-hidden border-b border-line">
        <DotField spacing={30} />
        <Hero
          decorated={false}
          kicker="Catálogo didático · Solana"
          title={
            <>
              A Solana explicada <ScrambleText text="conceito a conceito" className="block text-accent-text" />
            </>
          }
          description="Uma frase para entender, uma página para se aprofundar. Contas, transações, consenso, tokens e staking — sem jargão desnecessário."
          actions={
            <>
              <Magnetic>
                <Button asChild size="lg">
                  <Link href="/catalogo/">
                    Explorar catálogo <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </Magnetic>
              <Button asChild size="lg" variant="secondary">
                <Link href="/trilha/">
                  <Route aria-hidden="true" /> Seguir a trilha
                </Link>
              </Button>
              <p className="flex w-full items-center gap-1.5 pt-2 text-sm text-ink-muted">
                Pressione <Kbd>⌘K</Kbd> / <Kbd>Ctrl K</Kbd> para buscar
              </p>
            </>
          }
        />
      </div>

      <div className="mx-auto flex max-w-content flex-col gap-20 px-6 py-16 sm:py-20">
        <Reveal as="section">
          <h2 className="sr-only">Números-chave da Solana</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((s) => (
              <li key={s.label}>
                <StatCard label={s.label} value={s.value} detail={s.detail} className="h-full" />
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="section" className="flex flex-col gap-8">
          <SectionTitle index="01" kicker="Categorias">
            Escolha um assunto
          </SectionTitle>
          <FeatureGrid
            columns={4}
            numbered={false}
            className="[&>li]:relative [&>li]:transition-colors [&>li]:duration-base [&>li:has(a:focus-visible)]:outline-3 [&>li:has(a:focus-visible)]:outline-offset-3 [&>li:has(a:focus-visible)]:outline-focus [&>li:hover]:border-accent-line"
            items={counts.map(({ category, count }) => ({
              icon: (
                <IconTile category={category.color}>
                  <CategoryIcon name={category.icon} />
                </IconTile>
              ),
              title: (
                <Link
                  href={`/catalogo/?categoria=${category.id}`}
                  className="outline-none after:absolute after:inset-0 after:rounded-card after:content-['']"
                >
                  {category.name}
                </Link>
              ),
              description: (
                <>
                  {category.description}
                  <span className="mt-3 block font-mono text-mono-xs text-ink-muted">{plural(count)} →</span>
                </>
              ),
            }))}
          />
        </Reveal>

        {starters.length > 0 && (
          <Reveal as="section" className="flex flex-col gap-8">
            <SectionTitle index="02" kicker="Iniciante">
              Por onde começar
            </SectionTitle>
            <ul className="grid gap-4 md:grid-cols-3">
              {starters.map((c, i) => {
                const category = categoryById[c.category];
                return (
                  <li key={c.slug}>
                    <Tilt className="h-full">
                      <Card interactive className="h-full gap-4">
                        <div className="flex items-center justify-between gap-2">
                          <span aria-hidden="true" className="font-mono text-mono-xs text-accent-text">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <LevelBadge level={c.level} />
                        </div>
                        <CardHeader className="flex-1">
                          <CardTitle>
                            <CardAction asChild>
                              <Link href={`/conceitos/${c.slug}/`}>{c.title}</Link>
                            </CardAction>
                          </CardTitle>
                          <CardDescription>{c.tldr}</CardDescription>
                        </CardHeader>
                        <CardFooter className="justify-between">
                          {category && <CategoryBadge category={category} />}
                          <ArrowRight aria-hidden="true" className="size-4 text-ink-muted" />
                        </CardFooter>
                      </Card>
                    </Tilt>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        )}

        <Reveal as="section" className="flex flex-col gap-8">
          <SectionTitle index={starters.length > 0 ? "03" : "02"} kicker="Panorama">
            O catálogo em números
          </SectionTitle>
          <div className="rounded-card border border-line p-5 sm:p-6">
            <Chart
              kind="bar"
              title="Conceitos por categoria"
              description={`${plural(concepts.length)} distribuídos em ${categories.length} categorias.`}
              data={chartData}
              categoryKey="Catálogo"
              series={chartSeries}
              height={280}
            />
          </div>
        </Reveal>
      </div>
    </>
  );
}
