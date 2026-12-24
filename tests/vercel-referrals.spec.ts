import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const events: unknown[] = [];
    Object.assign(window, {
      referralEvents: events,
      va(command: string, payload: unknown) {
        if (command === "event") events.push(payload);
      },
    });
  });
});

for (const path of ["/", "/protocol/", "/mt-1-vs-mt-2/", "/cost-per-dose/"]) {
  test(path + " has no supplier affiliate links or click events", async ({ page }) => {
    await page.goto(path);
    expect(await page.locator('a[href*="aminoclub.com"], a[rel~="sponsored"], a[href*="utm_content="]').count()).toBe(0);
    const events = await page.evaluate(() => Reflect.get(window, "referralEvents"));
    expect(events).toEqual([]);
  });
}
