import { expect, test } from "@playwright/test";

test("supplier measurement follows the footer choice", async ({ page, context }) => {
  test.skip(process.env.PUBLIC_PLAUSIBLE_ENABLED !== "true", "Requires the analytics-enabled build");
  const events: { name: string; props: Record<string, string>; url: string }[] = [];
  await context.route("https://plausible.io/api/event", async route => {
    events.push(route.request().postDataJSON());
    await route.fulfill({ status: 202, headers: { "access-control-allow-origin": "*" } });
  });
  await context.route(/https:\/\/[^/]+\/(?:us\/products\/|\?utm_)/, route => route.abort());
  await page.goto("/?private=value");
  const choice = page.getByLabel("Share anonymous usage statistics");
  const link = page.locator('a[rel~="sponsored"]').first();
  await expect(choice).not.toBeChecked();
  await link.click();
  await choice.check();
  await link.click();
  await expect.poll(() => events.map(e => e.name)).toEqual(["pageview", "affiliate_click"]);
  const slot = new URL((await link.getAttribute("href"))!).searchParams.get("utm_content");
  expect(events[1]).toMatchObject({ url: "https://melanotan-2.com/", props: {
    supplier: "Amino Club", page: "/", section_id: slot, cta_variant: "control",
  } });
  await choice.uncheck();
  await link.click();
  await page.reload();
  await expect(choice).not.toBeChecked();
  expect(events).toHaveLength(2);
});

test("Global Privacy Control overrides a saved opt-in", async ({ page }) => {
  test.skip(process.env.PUBLIC_PLAUSIBLE_ENABLED !== "true", "Requires the analytics-enabled build");
  const hits: string[] = [];
  await page.route("https://plausible.io/**", async route => {
    hits.push(route.request().url());
    await route.abort();
  });
  await page.addInitScript(() => {
    localStorage.setItem("analytics-opt-in", "yes");
    Object.defineProperty(navigator, "globalPrivacyControl", { get: () => true });
  });
  await page.goto("/");
  await expect(page.getByLabel("Share anonymous usage statistics")).toBeHidden();
  expect(hits).toEqual([]);
});
