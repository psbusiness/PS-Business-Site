import { expect, test, type Page } from "@playwright/test";
import axe from "axe-core";

// Nothing here reaches Google: the form and Analytics requests are intercepted.
let formPosts: number;
let gaLoads: number;

test.beforeEach(async ({ page }) => {
  formPosts = 0;
  gaLoads = 0;
  await page.route(/_serverFn/, (route) => {
    formPosts++;
    return route.abort();
  });
  await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => {
    gaLoads++;
    return route.abort();
  });
});

async function open(page: Page, path: string) {
  await page.goto(path);
  // The banner only shows once React is running on the page.
  await expect(
    page.getByRole("button", { name: /^(recusar|rechazar|reject|decline)$/i }),
  ).toBeVisible();
}

test("the three languages open with their own text and keep the choice on legal pages", async ({
  page,
}) => {
  for (const [path, lang, title] of [
    ["/", "pt-BR", "Conexões que"],
    ["/es", "es-PY", "Conexiones que"],
    ["/en", "en", "Connections that"],
  ]) {
    await open(page, path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(title);
  }
  await page.goto("/privacidade");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy Policy");
  await expect(page).toHaveTitle(/^Privacy Policy/);
});

test("Analytics loads only after the visitor accepts cookies", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  await page.reload();
  const accept = page.getByRole("button", { name: "Aceitar", exact: true });
  // Right after a reload the button may not be interactive yet.
  await expect(async () => {
    await page.getByRole("button", { name: "Preferências de cookies" }).click();
    await expect(accept).toBeVisible({ timeout: 1000 });
  }).toPass();
  expect(gaLoads).toBe(0);
  await accept.click();
  await expect.poll(() => gaLoads).toBeGreaterThan(0);
});

test("the form points out each error and does not send", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("button", { name: /enviar mensagem/i }).click();
  for (const id of ["nome", "email", "assunto", "msg"])
    await expect(page.locator(`#${id}-error`)).toBeVisible();
  expect(formPosts).toBe(0);
});

test("when sending fails, the visitor sees the error and never a success message", async ({
  page,
}) => {
  await open(page, "/");
  await page.locator("#nome").fill("Teste automatizado");
  await page.locator("#email").fill("teste@exemplo.com");
  await page.locator("#assunto").fill("Teste");
  await page.locator("#msg").fill("Mensagem de teste automatizado.");
  await page.getByRole("button", { name: /enviar mensagem/i }).click();
  await expect(page.getByRole("alert")).toContainText("contato@psbusiness.com.br");
  await expect(page.getByText("Recebemos sua mensagem")).toHaveCount(0);
  expect(formPosts).toBe(1);
});

test("no page scrolls sideways and unknown addresses return 404", async ({ page }) => {
  for (const path of ["/", "/es", "/en", "/privacidade", "/termos", "/aviso-legal"]) {
    await page.goto(path);
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(extra, path).toBeLessThanOrEqual(0);
  }
  expect((await page.goto("/nao-existe"))?.status()).toBe(404);
});

test("the phone menu never leaves the page locked nor hides its items", async ({ page }) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await open(page, "/");
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  await page.locator("button[aria-controls=mobile-nav]").click();
  const cta = page.locator("#mobile-nav a").last();
  await cta.scrollIntoViewIfNeeded();
  await expect(cta).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator("body")).toHaveCSS("overflow", /^visible|^auto/);
});

test("the form keeps the text when the language changes and focuses the first error", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await open(page, "/");
  await page.locator("#msg").fill("Mensagem de teste automatizado.");
  await page.getByRole("button", { name: /English/ }).click();
  await expect(page).toHaveURL(/\/en/);
  await expect(page.locator("#msg")).toHaveValue("Mensagem de teste automatizado.");
  await page.getByRole("button", { name: /send message/i }).click();
  await expect(page.locator("#nome")).toBeFocused();
});

test("refusing cookies after accepting removes the Analytics cookies", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("button", { name: "Aceitar", exact: true }).click();
  await page.evaluate(() => {
    document.cookie = "_ga=x; path=/";
    document.cookie = "_ga_TESTE=x; path=/";
  });
  await page.getByRole("button", { name: "Preferências de cookies" }).click();
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  expect(await page.evaluate(() => document.cookie)).not.toContain("_ga");
});

test("without JavaScript the text is visible", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("#sobre h2")).toHaveCSS("opacity", "1");
  const hidden = await page
    .locator('main [style*="opacity:0"]')
    .evaluateAll((els) => els.filter((e) => getComputedStyle(e).opacity !== "1").length);
  expect(hidden).toBe(0);
  await context.close();
});

test("after a failed submit the first wrong field is on screen", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  const submit = page.getByRole("button", { name: /enviar mensagem/i });
  await submit.scrollIntoViewIfNeeded();
  // Let the page stop: a scroll already in progress hides the defect.
  await page.waitForTimeout(1000);
  await submit.click();
  await expect(page.locator("#nome")).toBeFocused();
  await expect
    .poll(() =>
      page.evaluate(() => {
        const field = document.querySelector("#nome")!.getBoundingClientRect();
        const header = document.querySelector("header")!.getBoundingClientRect();
        return field.top >= header.bottom && field.bottom <= window.innerHeight;
      }),
    )
    .toBe(true);
});

async function accessibilityViolations(page: Page, selector: string) {
  await page.evaluate(axe.source);
  return page.evaluate(async (target) => {
    const result = await (window as unknown as { axe: typeof axe }).axe.run(target, {
      runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
    });
    return result.violations.map((v) => `${v.id}: ${v.nodes[0].target}`);
  }, selector);
}

test("form errors and the open phone menu are readable", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await open(page, "/");
  await page.getByRole("button", { name: "Recusar", exact: true }).click();

  await page.locator("button[aria-controls=mobile-nav]").click();
  expect(await accessibilityViolations(page, "#mobile-nav")).toEqual([]);
  // The page behind must not show through, even where the blur is not drawn.
  const opacity = await page.locator("#mobile-nav").evaluate((el) => {
    const context = document.createElement("canvas").getContext("2d")!;
    context.fillStyle = getComputedStyle(el).backgroundColor;
    context.fillRect(0, 0, 1, 1);
    return context.getImageData(0, 0, 1, 1).data[3] / 255;
  });
  expect(opacity).toBeGreaterThan(0.9);
  // One line only: two lines pushed the button against the languages.
  const button = await page.locator("#mobile-nav a").last().boundingBox();
  expect(button!.height).toBeLessThan(50);

  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /enviar mensagem/i }).click();
  await expect(page.locator("#nome-error")).toBeVisible();
  expect(await accessibilityViolations(page, "form")).toEqual([]);
});

async function fillForm(page: Page) {
  await page.locator("#nome").fill("Teste automatizado");
  await page.locator("#email").fill("teste@exemplo.com");
  await page.locator("#assunto").fill("Teste");
  await page.locator("#msg").fill("Mensagem de teste automatizado.");
}

test("a page from another server (hotel Wi-Fi login) is never taken as sent", async ({ page }) => {
  await open(page, "/");
  await page.route(/_serverFn/, (route) =>
    route.fulfill({ status: 200, contentType: "text/html", body: "<html>Wi-Fi login</html>" }),
  );
  await fillForm(page);
  await page.getByRole("button", { name: /enviar mensagem/i }).click();
  await expect(page.getByRole("alert")).toContainText("contato@psbusiness.com.br");
  await expect(page.getByText("Recebemos sua mensagem")).toHaveCount(0);
  await expect(page.locator("#msg")).toHaveValue("Mensagem de teste automatizado.");
});

test("when the server does not answer, the visitor is told and can try again", async ({ page }) => {
  await open(page, "/");
  await page.route(/_serverFn/, () => {});
  await fillForm(page);
  await page.getByRole("button", { name: /enviar mensagem/i }).click();
  await expect(page.getByRole("alert")).toBeVisible({ timeout: 20_000 });
  await expect(page.getByRole("button", { name: /enviar mensagem/i })).toBeEnabled();
});

test("fields stop at the accepted size and an error goes away once fixed", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  await expect(page.locator("#nome")).toHaveAttribute("maxlength", "100");
  await expect(page.locator("#empresa")).toHaveAttribute("maxlength", "120");
  await expect(page.locator("#nome")).toHaveAttribute("autocomplete", "name");
  await page.getByRole("button", { name: /enviar mensagem/i }).click();
  await expect(page.locator("#email-error")).toBeVisible();
  await page.locator("#email").pressSequentially("ana@exemplo.com");
  await expect(page.locator("#email-error")).toHaveCount(0);
  // Clearing one error must not move the visitor to another field while typing.
  await expect(page.locator("#email")).toBeFocused();
  await expect(page.locator("#email")).toHaveValue("ana@exemplo.com");
  await expect(page.locator("#nome-error")).toBeVisible();
});

test("tapping outside closes the phone menu; large text does not cut the page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await open(page, "/");
  await page.getByRole("button", { name: "Recusar", exact: true }).click();
  await page.locator("button[aria-controls=mobile-nav]").click();
  await page.mouse.click(200, 760);
  await expect(page.locator("#mobile-nav")).toHaveCount(0);
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(extra).toBeLessThanOrEqual(0);
  const brand = await page.getByText("PS BUSINESS", { exact: true }).first().boundingBox();
  const button = await page.locator("button[aria-controls=mobile-nav]").boundingBox();
  expect(brand!.x + brand!.width).toBeLessThanOrEqual(button!.x);
});

test("sending before the page is ready never puts personal data in the address", async ({
  page,
}) => {
  await page.route(/\/assets\/.*\.js/, async (route) => {
    await new Promise((r) => setTimeout(r, 4000));
    await route.continue().catch(() => {});
  });
  await page.goto("/", { waitUntil: "commit" });
  await fillForm(page);
  const send = page.locator("form button[type=submit]");
  await expect(send).toBeDisabled();
  await page.locator("#assunto").press("Enter");
  await expect(send).toBeEnabled({ timeout: 15_000 });
  expect(new URL(page.url()).search).toBe("");
  // What was typed while the page loaded is still there to be sent.
  await expect(page.locator("#msg")).toHaveValue("Mensagem de teste automatizado.");
  await expect(page.locator("form")).toHaveAttribute("method", "post");
});
