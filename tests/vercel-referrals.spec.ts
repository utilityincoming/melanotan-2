import { expect, test } from "@playwright/test";
import { affiliateUrl } from "../src/config";

test.beforeEach(async ({ page, context }) => {
  await context.route(new URL(affiliateUrl("hero")).origin + "/**", route => route.abort());
  // Capture the SDK boundary without sending synthetic events to production.
  await page.addInitScript(() => {
    // Cancel navigation only after the document listener has processed the event.
    window.addEventListener("click", event => event.preventDefault());
    window.addEventListener("auxclick", event => event.preventDefault());
    const events: unknown[] = [];
    Object.assign(window, {
      referralEvents: events,
      va(command: string, payload: unknown) {
        if (command === "event") events.push(payload);
      },
    });
  });
});

for (const path of ["/", "/protocol/"]) {
  test(path + " sends each supplier placement once to the selected provider", async ({ page }) => {
    await page.goto(path + "?private=value#vial");
    const links = page.locator('a[rel~="sponsored"][href*="utm_content="]');
    const expected = [];
    expect(await links.count()).toBeGreaterThan(0);
    for (const link of await links.all()) {
      const slot = new URL((await link.getAttribute("href"))!).searchParams.get("utm_content");
      await link.dispatchEvent("click", { button: 0 });
      expected.push({ name: "affiliate_click", data: { page: path, section_id: slot } });
    }
    const events = await page.evaluate(() => Reflect.get(window, "referralEvents"));
    expect(events).toEqual(process.env.PUBLIC_PLAUSIBLE_ENABLED === "true" ? [] : expected);
  });
}

test("keyboard and middle clicks count once, other actions and privacy signals stay silent", async ({ page }) => {
  await page.goto("/");
  const link = page.locator('[data-hero] a[rel~="sponsored"]');
  await link.press("Enter");
  await link.click({ button: "middle" });
  await link.dispatchEvent("auxclick", { button: 2 });
  await page.locator('a[href="/testing-and-coa/"]').first().dispatchEvent("click", { button: 0 });
  await page.evaluate(() => Object.defineProperty(navigator, "doNotTrack", { value: "1", configurable: true }));
  await link.click();
  await page.evaluate(() => {
    Object.defineProperty(navigator, "doNotTrack", { value: "0" });
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true });
  });
  await link.click();
  const hit = { name: "affiliate_click", data: { page: "/", section_id: "hero" } };
  expect(await page.evaluate(() => Reflect.get(window, "referralEvents")))
    .toEqual(process.env.PUBLIC_PLAUSIBLE_ENABLED === "true" ? [] : [hit, hit]);
});
