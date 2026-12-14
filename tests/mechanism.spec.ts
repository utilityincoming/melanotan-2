import { expect, test } from "@playwright/test";

test("mechanism guide links each article citation to an expandable source", async ({ page }) => {
  const route = "/how-melanotan-2-works/";
  await page.goto(route);
  const article = page.locator("main article");
  await expect(article.getByRole("img", { name: "From MC1R activation to pigment" })).toBeVisible();
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').first().innerText());
  const webpage = schema["@graph"].find((node: { "@type": string }) => node["@type"] === "WebPage");
  expect(webpage.mainEntity.headline).toBe(await article.locator("h1").innerText());
  const links = article.locator("details a");
  expect(await links.evaluateAll(nodes => nodes.map(node => node.getAttribute("href"))))
    .toEqual(webpage.mainEntity.citation.map((source: {url:string}) => source.url));
  expect(await links.count()).toBe(5);
  for (const toggle of await article.locator("summary").all()) await toggle.press("Enter");
  for (const link of await links.all()) await expect(link).toBeVisible();
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  for (const source of ["/", "/faq/", "/mt-1-vs-mt-2/"]) {
    await page.goto(source);
    await expect(page.locator(`main a[href^="${route}"]`)).toBeVisible();
  }
});

test("research navigation works by keyboard and offers onward reading", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const toggle = nav.getByRole("button", { name: "Toggle menu" });
  const guide = nav.getByRole("link", { name: "How it works" });
  const mobile = page.viewportSize()!.width < 768;
  if (mobile) {
    await toggle.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    const dialog = page.getByRole("dialog", { name: "Navigation menu" });
    await expect(dialog.getByRole("button", { name: "Close menu" })).toBeFocused();
    for (const name of ["Research", "Comparison", "Safety & testing", "About this site"]) {
      await expect(dialog.getByRole("group", { name })).toBeVisible();
    }
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await toggle.press("Enter");
  }
  await guide.press("Enter");
  await expect(page).toHaveURL(/\/how-melanotan-2-works\/$/);
  if (mobile) await toggle.press("Enter");
  await expect(guide).toHaveAttribute("aria-current", "page");
  if (mobile) await page.keyboard.press("Escape");
  const links = page.getByRole("navigation", { name: "Continue reading" }).getByRole("link");
  await expect(links).toHaveCount(3);
  expect(await links.evaluateAll(items => items.map(item => item.getAttribute("href"))))
    .toEqual(["/side-effects/", "/mt-1-vs-mt-2/", "/faq/"]);
});
