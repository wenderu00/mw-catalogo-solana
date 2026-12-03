import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { concepts, getConcept, getNeighbors, categoryById } from "@/content";
import { levelLabel, type Concept } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DescriptionList } from "@/components/ui/description-list";
import { Kbd } from "@/components/ui/kbd";
import { Kicker } from "@/components/ui/kicker";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { SectionTitle } from "@/components/ui/section-title";
import { Separator } from "@/components/ui/separator";
import { Timeline } from "@/components/ui/timeline";
import { Heading } from "@/components/ui/typography";
import { categoryBadgeClass, levelTone } from "@/components/concept/category-style";
import { CodeBlock } from "@/components/concept/code-block";
import { ConceptTabs, type ConceptTab } from "@/components/concept/concept-tabs";
import { ConceptToc, type TocItem } from "@/components/concept/concept-toc";
import { Eli5 } from "@/components/concept/eli5";
import { GlossaryChips } from "@/components/concept/glossary-chips";
import { KeyboardNav } from "@/components/concept/keyboard-nav";
import { RichText } from "@/components/concept/rich-text";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  // output: 'export' exige ao menos um parâmetro; o placeholder cai em notFound().
  if (concepts.length === 0) return [{ slug: "_vazio" }];
  return concepts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const concept = getConcept(slug);
  if (!concept) return { title: "Conceito não encontrado" };
  return { title: concept.title, description: concept.tldr };
}

export default async function ConceptPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const concept = getConcept(slug);
  if (!concept) notFound();

  const category = categoryById[concept.category];
  const { prev, next } = getNeighbors(concept.slug);
  const related = concept.related.map(getConcept).filter((c): c is Concept => c !== undefined && c.slug !== concept.slug);
  const tabs = buildTabs(concept);
  const faq = concept.faq ?? [];
  const glossary = concept.glossary ?? [];

  const toc: TocItem[] = [
    { id: "resumo", label: "Em uma frase" },
    { id: "analogia", label: "Analogia" },
    ...(tabs.length ? [{ id: "detalhes", label: "Detalhes" }] : []),
    ...(faq.length ? [{ id: "faq", label: "Perguntas frequentes" }] : []),
    ...(glossary.length ? [{ id: "termos", label: "Termos-chave" }] : []),
    ...(related.length ? [{ id: "relacionados", label: "Relacionados" }] : []),
    ...(prev || next ? [{ id: "navegacao", label: "Anterior / próximo" }] : []),
  ];

  return (
    <>
      <ScrollProgress className="fixed inset-x-0 top-0 z-popover" />
      <KeyboardNav prev={prev?.slug} next={next?.slug} />

      <div className="mx-auto max-w-content px-6 py-10 lg:py-14">
        <PageHeader
          breadcrumb={
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <NextLink href="/">Início</NextLink>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>›</BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <NextLink href="/catalogo/">Catálogo</NextLink>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>›</BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <NextLink href={`/catalogo/?categoria=${category.id}`}>{category.name}</NextLink>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>›</BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbPage>{concept.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          }
          title={concept.title}
          actions={
            <>
              <Badge className={categoryBadgeClass[category.color]}>{category.name}</Badge>
              <Badge tone={levelTone[concept.level]} appearance="outline">
                {levelLabel[concept.level]}
              </Badge>
            </>
          }
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px]">
          <article className="flex min-w-0 max-w-[760px] flex-col gap-12">
            <div className="flex flex-col gap-6">
              {concept.evolving && (
                <Alert tone="info" title="Em evolução">
                  <RichText text={concept.evolving} />
                </Alert>
              )}

              <section id="resumo" aria-label="Resumo" className="scroll-mt-24 border-l-4 border-accent-line bg-surface py-5 pr-5 pl-6">
                <Kicker>em uma frase</Kicker>
                <p className="mt-2 text-lead text-ink">
                  <RichText text={concept.tldr} />
                </p>
              </section>

              <section id="analogia" aria-label="Analogia" className="scroll-mt-24">
                <Eli5 defaultOpen={concept.level === "iniciante"}>
                  <p>
                    <RichText text={concept.analogy} />
                  </p>
                </Eli5>
              </section>
            </div>

            {tabs.length > 0 && (
              <section id="detalhes" aria-label="Detalhes" className="scroll-mt-24">
                <ConceptTabs tabs={tabs} />
              </section>
            )}

            {faq.length > 0 && (
              <Reveal as="section" id="faq" className="flex scroll-mt-24 flex-col gap-4">
                <SectionTitle as="h2" size="sm" kicker="dúvidas comuns">
                  Perguntas frequentes
                </SectionTitle>
                <Accordion type="single" collapsible className="border-t border-line">
                  {faq.map((item, i) => (
                    <AccordionItem key={i} value={`faq-${i}`}>
                      <AccordionTrigger>
                        <RichText text={item.q} />
                      </AccordionTrigger>
                      <AccordionContent>
                        <RichText text={item.a} />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            )}

            {glossary.length > 0 && (
              <section id="termos" className="flex scroll-mt-24 flex-col gap-4">
                <SectionTitle as="h2" size="sm" kicker="toque para ver a definição">
                  Termos-chave
                </SectionTitle>
                <GlossaryChips items={glossary} />
              </section>
            )}

            {related.length > 0 && (
              <Reveal as="section" id="relacionados" className="flex scroll-mt-24 flex-col gap-4">
                <SectionTitle as="h2" size="sm" kicker="continue explorando">
                  Conceitos relacionados
                </SectionTitle>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {related.map((r) => {
                    const rc = categoryById[r.category];
                    return (
                      <li key={r.slug} className="flex">
                        <Card interactive className="flex-1 gap-3 p-5">
                          <Badge className={categoryBadgeClass[rc.color]}>{rc.name}</Badge>
                          <CardHeader>
                            <CardTitle as="h3" className="text-base font-display">
                              <CardAction asChild>
                                <NextLink href={`/conceitos/${r.slug}/`}>{r.title}</NextLink>
                              </CardAction>
                            </CardTitle>
                            <CardDescription className="text-sm">{r.tldr}</CardDescription>
                          </CardHeader>
                        </Card>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            )}

            {(prev || next) && (
              <nav id="navegacao" aria-label="Navegação entre conceitos" className="flex scroll-mt-24 flex-col gap-4">
                <Separator />
                <div className="grid gap-4 sm:grid-cols-2">
                  {prev ? (
                    <Button asChild variant="secondary" size="lg" className="h-auto justify-start py-3 whitespace-normal">
                      <NextLink href={`/conceitos/${prev.slug}/`} rel="prev">
                        <ArrowLeft aria-hidden="true" />
                        <span className="flex min-w-0 flex-col items-start gap-0.5 text-left">
                          <span className="inline-flex items-center gap-2 font-mono text-mono-xs text-ink-muted">
                            Anterior <Kbd aria-label="seta para a esquerda">←</Kbd>
                          </span>
                          <span>{prev.title}</span>
                        </span>
                      </NextLink>
                    </Button>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  {next && (
                    <Button asChild variant="secondary" size="lg" className="h-auto justify-end py-3 whitespace-normal">
                      <NextLink href={`/conceitos/${next.slug}/`} rel="next">
                        <span className="flex min-w-0 flex-col items-end gap-0.5 text-right">
                          <span className="inline-flex items-center gap-2 font-mono text-mono-xs text-ink-muted">
                            <Kbd aria-label="seta para a direita">→</Kbd> Próximo
                          </span>
                          <span>{next.title}</span>
                        </span>
                        <ArrowRight aria-hidden="true" />
                      </NextLink>
                    </Button>
                  )}
                </div>
              </nav>
            )}
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 flex flex-col gap-4">
              <p className="font-mono text-mono-xs font-medium tracking-kicker text-ink-muted uppercase">Nesta página</p>
              <ConceptToc items={toc} />
              <Separator />
              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-mono-xs text-ink-muted">Categoria</dt>
                  <dd>
                    <Badge className={categoryBadgeClass[category.color]}>{category.name}</Badge>
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-mono-xs text-ink-muted">Nível</dt>
                  <dd>
                    <Badge tone={levelTone[concept.level]} appearance="outline">
                      {levelLabel[concept.level]}
                    </Badge>
                  </dd>
                </div>
              </dl>
              {(prev || next) && (
                <>
                  <Separator />
                  <p className="flex items-center gap-2 font-mono text-mono-xs text-ink-muted">
                    <Kbd>←</Kbd>
                    <Kbd>→</Kbd>
                    navegar
                  </p>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

function buildTabs(concept: Concept): ConceptTab[] {
  const tabs: ConceptTab[] = [];
  const steps = concept.steps ?? [];
  const facts = concept.keyFacts ?? [];
  const pitfalls = concept.pitfalls ?? [];

  if (concept.body.length > 0 || steps.length > 0) {
    tabs.push({
      value: "como-funciona",
      label: "Como funciona",
      content: (
        <div className="flex flex-col gap-10">
          {concept.body.map((section, i) => (
            <div key={i} className="flex flex-col gap-3">
              <Heading as="h3" size="display-sm">
                {section.heading}
              </Heading>
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-ink-soft">
                  <RichText text={p} />
                </p>
              ))}
            </div>
          ))}
          {steps.length > 0 && (
            <div className="flex flex-col gap-4">
              <Heading as="h3" size="display-sm">
                Passo a passo
              </Heading>
              <Timeline
                aria-label="Passo a passo"
                className="rounded-card border border-line p-5"
                items={steps.map((s, i) => ({
                  title: (
                    <>
                      <span className="mr-2 font-mono text-mono-xs text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                      <RichText text={s.title} />
                    </>
                  ),
                  description: <RichText text={s.description} />,
                }))}
              />
            </div>
          )}
        </div>
      ),
    });
  }

  if (facts.length > 0) {
    tabs.push({
      value: "numeros",
      label: "Números-chave",
      content: (
        <DescriptionList
          orientation="horizontal"
          className="rounded-card border border-line px-5"
          items={facts.map((f) => ({ term: f.term, description: <RichText text={f.value} /> }))}
        />
      ),
    });
  }

  if (concept.code || pitfalls.length > 0) {
    tabs.push({
      value: "na-pratica",
      label: "Na prática",
      content: (
        <div className="flex flex-col gap-8">
          {concept.code && <CodeBlock lang={concept.code.lang} caption={concept.code.caption} source={concept.code.source} />}
          {pitfalls.length > 0 && (
            <Alert tone="warning" title="Armadilhas comuns">
              <ul className={cn("flex flex-col gap-2", pitfalls.length > 1 && "list-disc pl-5")}>
                {pitfalls.map((p, i) => (
                  <li key={i}>
                    <RichText text={p} />
                  </li>
                ))}
              </ul>
            </Alert>
          )}
        </div>
      ),
    });
  }

  return tabs;
}
