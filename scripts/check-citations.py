from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import subprocess


class Citations(HTMLParser):
    urls = set()

    def handle_starttag(self, tag, attrs):
        href = dict(attrs).get("href") or ""
        host = urlsplit(href).hostname or ""
        if tag == "a" and host.endswith((".ncbi.nlm.nih.gov", ".fda.gov", ".ema.europa.eu", ".tga.gov.au")):
            self.urls.add(href)


parser = Citations()
for page in Path("dist").rglob("*.html"):
    parser.feed(page.read_text())
if not parser.urls:
    raise SystemExit("No citations found in build")
failed = False
for url in sorted(parser.urls):
    result = subprocess.run(["curl", "-LsS", "--retry", "2", "--max-time", "30",
                             "-o", "/dev/null", "-w", "%{http_code}", url], capture_output=True, text=True)
    print(result.stdout, url, flush=True)
    failed |= result.returncode != 0 or result.stdout != "200"
raise SystemExit(int(failed))
