const { chromium } = require('playwright');
const { readdirSync } = require('node:fs');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, channel: 'chrome' });
  try {
    const page = await browser.newPage();
    for (const file of readdirSync('dist', { recursive: true }).filter(file => file.endsWith('.html'))) {
      await page.goto('http://localhost:4173/' + file.replace(/index\.html$/, ''));
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const results = await page.evaluate(() => axe.run());
      for (const issue of results.violations.filter(issue => ['critical', 'serious'].includes(issue.impact))) {
        console.error(file, issue.id, issue.nodes.map(node => node.target));
        process.exitCode = 1;
      }
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
