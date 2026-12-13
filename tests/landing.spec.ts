import { expect, test } from "@playwright/test";

test("homepage names the vial", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator("h1").innerText()).toContain("10 mg vial");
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

test("homepage commission disclosure appears once", async ({ page }) => {
  await page.goto("/");
  expect((await page.locator("body").innerText()).match(/we may earn a commission/gi)).toHaveLength(1);
});

for (const route of ["/", "/protocol/"]) {
  test(route + " clean spacing", async ({ page }) => {
    await page.goto(route);
    expect(await page.locator("body").innerText()).not.toMatch(/\d20%|\dper |[a-z]with |\d[A-Z][a-z]/);
  });

  test(route + " no eight words repeated three times", async ({ page }) => {
    await page.goto(route);
    const words = (await page.locator("body").innerText()).toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
    const counts = new Map<string, number>();
    for (let i = 8; i <= words.length; i++) {
      const phrase = words.slice(i - 8, i).join(" ");
      counts.set(phrase, (counts.get(phrase) ?? 0) + 1);
    }
    expect([...counts].filter(([, count]) => count > 2)).toEqual([]);
  });

  test(route + " one primary CTA", async ({ page }) => {
    await page.goto(route);
    const primary = page.locator('[data-cta="primary"]');
    expect(await primary.count()).toBe(1);
    await expect(page.locator('[data-price-card] a[data-cta="primary"]')).toBeVisible();
  });
}

test("hero shows the vial and a touch-sized copy control", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator("[data-hero]");
  await expect(hero.locator("img")).toBeInViewport({ ratio: 1 });
  const copy = hero.getByRole("button", { name: "Copy discount code" });
  const box = await copy.boundingBox();
  expect(box?.width).toBeGreaterThanOrEqual(44);
  expect(box?.height).toBeGreaterThanOrEqual(44);
  await copy.press("Enter");
  await expect(hero.getByRole("status")).toHaveText(/Code copied|Copy the code manually/);
});
