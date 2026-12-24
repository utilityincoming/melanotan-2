import { expect, test } from "@playwright/test";

test("optional statistics follow the footer choice", async ({ page, context }) => {
  test.skip(process.env.PUBLIC_PLAUSIBLE_ENABLED !== "true", "Requires the analytics-enabled build");
  const events: { name: string; props: Record<string, string>; url: string }[] = [];
  await context.route("https://plausible.io/api/event", async route => {
    events.push(route.request().postDataJSON());
    await route.fulfill({ status: 202, headers: { "access-control-allow-origin": "*" } });
  });
  await page.goto("/?private=value");
  const choice = page.getByLabel("Share anonymous usage statistics");
  await expect(choice).not.toBeChecked();
  expect(events).toEqual([]);
  await choice.check();
  await expect.poll(() => events.map(e => e.name)).toEqual(["pageview"]);
  await choice.uncheck();
  await page.reload();
  await expect(choice).not.toBeChecked();
  expect(events).toHaveLength(1);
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
