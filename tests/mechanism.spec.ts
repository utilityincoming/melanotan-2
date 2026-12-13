import { expect, test } from "@playwright/test";

test("mechanism guide links each article citation to an expandable source", async ({ page }) => {
  const route = "/how-melanotan-2-works/";
  await page.goto(route);
  const article = page.locator("main article");
  await expect(article.getByRole("img", { name: "From MC1R activation to pigment" })).toBeVisible();
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').first().innerText());
  expect(schema.mainEntity.headline).toBe(await article.locator("h1").innerText());
  const links = article.locator("details a");
  expect(await links.evaluateAll(nodes => nodes.map(node => node.getAttribute("href"))))
    .toEqual(schema.mainEntity.citation.map((source: {url:string}) => source.url));
  expect(await links.count()).toBe(5);
  for (const toggle of await article.locator("summary").all()) await toggle.press("Enter");
  for (const link of await links.all()) await expect(link).toBeVisible();
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  for (const source of ["/", "/faq/", "/mt-1-vs-mt-2/"]) {
    await page.goto(source);
    await expect(page.locator(`main a[href^="${route}"]`)).toBeVisible();
  }
});
