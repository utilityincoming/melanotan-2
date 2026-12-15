import { readFileSync, globSync } from "node:fs";

// FAQPage markup belongs on /faq/ only. Repeating its questions on other pages splits the signal.
const files = globSync("dist/**/*.html");
const offenders = files.filter((f) => f !== "dist/faq/index.html" && readFileSync(f, "utf8").includes('"@type":"FAQPage"'));
const onFaq = readFileSync("dist/faq/index.html", "utf8").includes('"@type":"FAQPage"');
for (const f of offenders) console.error(`${f} carries FAQPage markup; keep it on /faq/ only`);
if (!onFaq) console.error("dist/faq/index.html has no FAQPage markup");
if (offenders.length || !onFaq) process.exitCode = 1;
else console.log(`FAQPage markup only on /faq/ (${files.length} pages checked).`);
