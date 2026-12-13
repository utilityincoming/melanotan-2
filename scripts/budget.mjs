// Read the same cold mobile runs collected by Lighthouse CI.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const directory = process.argv[2] ?? ".lighthouseci";
const samples = [];
for (const filename of readdirSync(directory).filter(name => /^lhr-.*\.json$/.test(name))) {
  const report = JSON.parse(readFileSync(join(directory, filename), "utf8"));
  if (new URL(report.finalDisplayedUrl ?? report.finalUrl).pathname !== "/") continue;
  if (report.runtimeError || report.configSettings.formFactor !== "mobile") {
    throw new Error(`Invalid mobile measurement in ${filename}`);
  }
  const bytes = report.audits["total-byte-weight"].numericValue;
  const lcp = report.audits["largest-contentful-paint"].numericValue;
  if (![bytes, lcp].every(value => Number.isFinite(value) && value > 0)) {
    throw new Error(`Missing transfer or paint measurement in ${filename}`);
  }
  const element = report.audits["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node;
  const requests = report.audits["network-requests"]?.details?.items ?? [];
  const fonts = requests.filter(request => request.resourceType === "Font");
  console.log(`${filename}: ${lcp.toFixed(1)} ms LCP (${element?.selector ?? "element unavailable"}), ${bytes} bytes, ${fonts.length} fonts`);
  samples.push({ bytes, lcp });
}
if (samples.length !== 3) throw new Error("Expected three homepage Lighthouse reports.");
const median = key => samples.map(sample => sample[key]).sort((a, b) => a - b)[1];
const bytes = median("bytes");
const lcp = median("lcp");
console.log(`Homepage mobile medians: ${bytes} transferred bytes, ${lcp.toFixed(1)} ms LCP`);
if (bytes > 400_000 || lcp >= 1500) process.exitCode = 1;
