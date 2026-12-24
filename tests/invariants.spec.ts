import { expect, test, type Page } from "@playwright/test";
import { globSync } from "node:fs";
import { indexFigures, expectedFigures } from "../scripts/check-claims2.mjs";

async function violations(page: Page, route: string) {
  return page.evaluate(({ route, expected, ids }) => {
    const issues: string[] = [];
    const primary = document.querySelectorAll('[data-priority="primary"]');
    if (route === "/") {
      if (primary.length !== 1 || primary[0]?.getAttribute("href") !== "/testing-and-coa/") issues.push("primary CTA");
    } else if (primary.length) {
      issues.push("primary CTA");
    }
    for (const link of document.querySelectorAll<HTMLAnchorElement>("a[href]")) {
      if (/aminoclub\.com/i.test(link.href) || link.relList.contains("sponsored") || new URL(link.href).searchParams.has("utm_content")) {
        issues.push(`supplier link: ${link.href}`);
      }
    }
    if (document.querySelector('input[type="email"], #email-updates')) issues.push("email signup");
    if (/Last reviewed/i.test(document.body.innerText)) issues.push("review date stamp");
    const found: string[] = [];
    for (const node of document.querySelectorAll<HTMLElement>("[data-claim]")) {
      const id = node.dataset.claim!;
      if (!ids.includes(id)) continue;
      found.push(id);
      if (node.querySelectorAll("sup").length !== 1 || !node.querySelector('sup [role="img"][title]')?.getAttribute("aria-label")?.trim()) issues.push(`marker: ${id}`);
    }
    if (found.sort().join() !== expected.sort().join()) issues.push("figure occurrence inventory");
    document.querySelectorAll("details").forEach(detail => { detail.open = true; });
    const joined = document.body.innerText.match(/\d20%|[a-z]with\s|\dper\s/);
    if (joined) issues.push(`spacing: ${joined[0]}`);

    const chipText = "Expectation · practice, not trial data";
    const chips = [...document.querySelectorAll("span")].filter(el => el.textContent?.trim() === chipText);
    const sections = chips.map(el => el.closest("section")?.getAttribute("aria-labelledby"));
    if (route === "/" && sections.sort().join() !== "changes,questions,readers") issues.push("expectation section inventory");
    const checkTime = (body: string, label: string) => {
      const content = body.replace(/\bMT-[12]\b/gi, "");
      if (!/\d/.test(content) || !/\b(days?|weeks?|minutes?|hours?)\b/i.test(content)) issues.push(`expectation: ${label}`);
    };
    for (const chip of chips) {
      const section = chip.closest("section");
      if (!section) { issues.push("orphan expectation"); continue; }
      if (section.getAttribute("aria-labelledby") === "changes") {
        const stages = [...section.querySelectorAll("dl > div")];
        if (stages.map(el => el.querySelector("dt")?.innerText).join("|") !== "Days 1–3|Days 4–10|Weeks 2–3|Week 4 onward") issues.push("stage inventory");
        for (const stage of stages) checkTime(stage.querySelector("dd")?.innerText ?? "", stage.querySelector("dt")?.innerText ?? "stage");
      } else {
        const body = [...section.querySelectorAll<HTMLElement>("p, dd")].map(el => el.innerText).join(" ");
        checkTime(body, section.getAttribute("aria-labelledby") ?? "section");
      }
    }
    return issues;
  }, { route, expected: expectedFigures(route), ids: indexFigures });
}

const referenceRoutes = new Set(["/", "/faq/", "/side-effects/", "/mt-1-vs-mt-2/"]);
const routes = globSync("dist/**/*.html").map(file => file.slice(4).replace(/index\.html$/, ""));
if (!routes.includes("/") || !routes.includes("/404.html")) throw Error("Build all pages before testing");

for (const route of routes) {
  test(route, async ({ page }) => {
    expect((await page.goto(route))?.ok()).toBeTruthy();
    expect(await violations(page, route), route).toEqual([]);
    const headings = await page.locator("h1,h2,h3,h4,h5,h6").allTextContents();
    expect(headings.join("\n")).not.toMatch(/&(?:amp|lt|gt|quot|apos|nbsp|#\d+|#x[\da-f]+);/i);
    if (referenceRoutes.has(route)) {
      await expect(page.locator('main a[href="/about/#references"]')).toBeVisible();
    }
  });
}

const broken = [
  ["/", "stage loses its number", "section[aria-labelledby=changes] dd", "expectation: Days 1–3"],
  ["/", "stage removed", "section[aria-labelledby=changes] dl > div", "stage inventory"],
  ["/protocol/", "marker removed", '[data-claim="needle"] sup', "marker: needle"],
  ["/figures/", "figure removed", '[data-claim="angle"]', "figure occurrence inventory"],
  ["/", "extra primary", '[data-priority="primary"]', "primary CTA"],
  ["/", "supplier link restored", "h1", "supplier link: https://aminoclub.com/"],
  ["/", "joined text", "h1", "spacing: 020%"],
  ["/", "email signup restored", "h1", "email signup"],
  ["/", "review date stamp restored", "h1", "review date stamp"],
] as const;
for (const [route, fault, selector, expected] of broken) {
  test(`rejects fixture: ${fault}`, async ({ page }) => {
    await page.goto(route);
    if (fault === "stage loses its number") await page.locator(selector).first().evaluate(el => { el.textContent = "MT-2 in the first week"; });
    else if (fault === "stage removed") await page.locator(selector).first().evaluate(el => el.remove());
    else if (fault === "extra primary") await page.locator(selector).first().evaluate(el => {
      const clone = el.cloneNode(true) as HTMLElement;
      el.parentElement?.append(clone);
    });
    else if (fault === "supplier link restored") await page.locator(selector).evaluate(el => {
      const link = document.createElement("a");
      link.href = "https://aminoclub.com/";
      link.rel = "sponsored noopener";
      link.textContent = "Buy";
      el.after(link);
    });
    else if (fault === "joined text") await page.locator(selector).evaluate(el => { el.innerHTML = "<span>10</span><strong>20%</strong>"; });
    else if (fault === "email signup restored") await page.locator(selector).evaluate(el => {
      const input = document.createElement("input");
      input.type = "email";
      el.after(input);
    });
    else if (fault === "review date stamp restored") await page.locator(selector).evaluate(el => {
      const stamp = document.createElement("p");
      stamp.textContent = "Last reviewed 2026-12-24";
      el.after(stamp);
    });
    else await page.locator(selector).first().evaluate(el => el.remove());
    expect(await violations(page, route)).toContain(expected);
  });
}
