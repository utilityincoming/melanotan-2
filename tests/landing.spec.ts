import { expect, test } from "@playwright/test";

test("homepage names the vial", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator("h1").innerText()).toContain("Melanotan 2");
});

test("expectation blocks give a time or number and answer directly", async ({ page }) => {
  await page.goto("/");
  const chips = page.getByText("Expectation · practice, not trial data", { exact: true });
  expect(await chips.count()).toBeGreaterThan(0);
  for (const chip of await chips.all()) {
    const text = await chip.locator("xpath=ancestor::section[1]").innerText();
    expect.soft(text).toMatch(/\d|day|week|minute|hour/i);
    expect.soft(text).not.toMatch(/did not|gives no|cannot/i);
  }
});

test("five imperative preparation steps", async ({ page }) => {
  await page.goto("/protocol/");
  const items = await page.locator("div:has(> #reconstitution) + div > ol > li").allInnerTexts();
  expect(items).toHaveLength(5);
  for (const step of items) {
    expect.soft(step).not.toMatch(/^(Check|Confirm)\b/i);
    expect.soft(step).toMatch(/^(Swab|Draw|Angle|Roll|Refrigerate|Read|Identify|Follow|Inspect|Record|Find|Review|Locate|Use|Store|Keep|Set|Match)\b/);
  }
});

test("homepage has no supplier checkout links", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator('a[href*="aminoclub.com"]').count()).toBe(0);
  expect((await page.locator("body").innerText()).match(/we may earn a commission/gi)).toBeNull();
});

for (const route of ["/", "/protocol/"]) {
  test(route + " clean spacing", async ({ page }) => {
    await page.goto(route);
    expect(await page.locator("body").innerText()).not.toMatch(/\d20%|\dper |[a-z]with |\d[A-Z][a-z]/);
  });

  test(route + " no eight words repeated three times", async ({ page }) => {
    await page.goto(route);
    const words = (await page.locator("body").innerText()).toLowerCase().replaceAll("common practice, not established by the cited trial", " ").match(/[\p{L}\p{N}]+/gu) ?? [];
    const counts = new Map<string, number>();
    for (let i = 8; i <= words.length; i++) {
      const phrase = words.slice(i - 8, i).join(" ");
      counts.set(phrase, (counts.get(phrase) ?? 0) + 1);
    }
    expect([...counts].filter(([, count]) => count > 2)).toEqual([]);
  });
}

test("homepage one primary CTA", async ({ page }) => {
  await page.goto("/");
  const primary = page.locator('[data-cta="primary"]');
  expect(await primary.count()).toBe(1);
  await expect(page.locator('a[data-cta="primary"][href="/testing-and-coa/"]')).toBeVisible();
  expect(await page.locator("[data-price-card]").count()).toBe(0);
});

test("public pages show no currency figures", async ({ page }) => {
  for (const route of ["/", "/cost-per-dose/", "/protocol/", "/disclosure/"]) {
    await page.goto(route);
    expect((await page.locator("body").innerText()).match(/\$\s*\d/)).toBeNull();
  }
});

test("public pages have no email signup", async ({ page }) => {
  for (const route of ["/", "/about/", "/privacy/", "/disclosure/"]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { name: "Email updates" })).toHaveCount(0);
    await expect(page.locator('input[type="email"]')).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Subscribe" })).toHaveCount(0);
  }
});

test("hero shows the vial", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator("[data-hero]");
  await expect(hero.locator("img")).toBeInViewport({ ratio: 1 });
  await expect(hero.getByRole("button", { name: "Copy discount code" })).toHaveCount(0);
});

test("pages do not show a last-reviewed stamp", async ({ page }) => {
  for (const route of ["/", "/protocol/", "/faq/", "/about/"]) {
    await page.goto(route);
    expect((await page.locator("body").innerText()).match(/Last reviewed/i)).toBeNull();
  }
  await page.goto("/");
  await expect(page.locator("[data-hero]").getByText(/Last reviewed/i)).toHaveCount(0);
});
