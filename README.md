# Catálogo Solana

Catálogo didático, em português, dos conceitos da Solana: contas, programas, transações, consenso, tokens, staking, ferramentas e o ecossistema do usuário. Cada conceito começa com um resumo de uma frase e se aprofunda em camadas, com exemplos de código, ligações entre conceitos, uma trilha de aprendizado e um glossário. Feito com o design system [@mw/ui](https://mwds.marciowendell.com.br).

No ar em https://solana.marciowendell.com.br/.

Conteúdo educativo, não é recomendação financeira. Projeto independente, sem ligação com a Solana Foundation.

## Conteúdo

- `content/concepts/*.ts`: os conceitos, um arquivo por categoria. `content/index.ts` junta tudo e falha o build se um conceito apontar para outro que não existe.
- `content/categories.ts`: as categorias e a ordem do catálogo.
- `app/`: catálogo com filtros, página de cada conceito, trilha (o progresso fica no navegador), ferramentas e glossário.

Para corrigir ou acrescentar um conceito, edite o arquivo da categoria e rode o build.

## Comandos

```bash
npm run dev     # desenvolvimento
npm run lint    # ESLint
npm run build   # export estático em out/
npm run e2e     # Playwright contra o out/ (npx playwright install chromium na primeira vez)
```

Analytics: Microsoft Clarity (`components/ui/clarity.tsx`, do registry `@marcio`), só em `solana.marciowendell.com.br`. Os E2E garantem que nada sai em localhost; o projeto `producao` aponta o domínio para o servidor local, com o `clarity.ms` interceptado, sem mandar dados.

Deploy: push na `main` roda lint, typecheck e build e, se passarem, publica a imagem (nginx com o `out/`) e atualiza o serviço `solana` na VPS.

## Licença

Código sob a licença MIT ([LICENSE](LICENSE)). Textos do catálogo sob CC BY 4.0 ([LICENSE-CONTEUDO](LICENSE-CONTEUDO)).
