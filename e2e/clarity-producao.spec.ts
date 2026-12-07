import { expect, test } from "@playwright/test";

// Roda no projeto "producao": o domínio real aponta para o servidor local. O clarity.ms é interceptado e
// respondido com um stub, então nada sai para a Microsoft.
test("no domínio de produção o Clarity do projeto carrega uma vez por documento", async ({ page }) => {
  const chamadas: string[] = [];
  await page.route(/clarity\.ms/, (rota) => {
    chamadas.push(rota.request().url());
    return rota.fulfill({ contentType: "text/javascript", body: "window.__clarityStub = (window.__clarityStub || 0) + 1;" });
  });
  const ativo = () => page.evaluate(() => (window as Window & { __clarityStub?: number }).__clarityStub ?? 0);

  // O tour de boas-vindas abre como diálogo modal na primeira visita; aqui ele já foi visto.
  await page.addInitScript(() => window.localStorage.setItem("sol-tour-v1", "visto"));
  await page.goto("/");
  await expect.poll(ativo).toBe(1);
  expect(chamadas).toEqual(["https://www.clarity.ms/tag/zpkjbke6t3"]);

  await page.locator("footer").getByRole("link", { name: "Glossário" }).click();
  await expect(page).toHaveURL(/\/glossario\/$/);
  await expect.poll(ativo).toBe(1);
});
