import { expect, test } from "@playwright/test";
import { PMIDS } from "../src/content/claims";
import { references } from "../src/content/references";

test("research notes keep citations accessible by keyboard", async ({ page }) => {
  await page.goto("/about/#references");
  const section = page.getByRole("region", { name: "References" });
  await expect(section.getByRole("heading", { level: 2 })).toBeInViewport();
  const keys = ["dorr1996", "levine1991", "dorr2004", "wessells1998", "wessells2000"] as const;
  await expect(section.locator("details")).toHaveCount(keys.length);
  for (const key of keys) {
    const url = `https://pubmed.ncbi.nlm.nih.gov/${PMIDS[key]}/`;
    const note = section.getByRole("listitem").filter({ has: page.locator(`a[href="${url}"]`) });
    await expect(note.getByRole("heading")).toBeVisible();
    await expect(note.locator("details p")).toBeHidden();
    const toggle = note.locator("summary");
    await toggle.press("Enter");
    await expect(note.locator("details p")).toContainText(references[key].citation);
    await expect(note.getByRole("link", { name: /PubMed/ })).toBeVisible();
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
    await toggle.press("Space");
    await expect(note.locator("details p")).toBeHidden();
  }
});
