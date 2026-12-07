"""Check local navigation fragments against the HTML produced by Astro."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = set()
        self.links = []
        self.base = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.targets.add(attrs["id"])
        if tag == "a" and attrs.get("name"):
            self.targets.add(attrs["name"])
        href = attrs.get("href")
        if tag == "base" and self.base is None:
            self.base = href
        if tag in ("a", "area") and href and "#" in href:
            self.links.append(href)


root = Path("dist")
site = "https://melanotan-2.com"
pages = {}
targets = {}
for file in sorted(root.rglob("*.html")):
    path = "/" + file.relative_to(root).as_posix()
    route = path.removesuffix("index.html") if file.name == "index.html" else path
    page = Page()
    page.feed(file.read_text(encoding="utf-8"))
    page.close()
    pages[route] = page
    targets[path] = targets[route] = page.targets
    if route.endswith("/") and route != "/":
        targets[route.rstrip("/")] = page.targets

if "/" not in pages:
    raise SystemExit("Missing dist/index.html. Run npm run build first.")

errors = []
checked = 0
for route, page in pages.items():
    base = urljoin(site + route, page.base or "")
    for href in page.links:
        url = urlsplit(urljoin(base, href))
        if url.scheme not in ("http", "https") or url.hostname != urlsplit(site).hostname:
            continue
        fragment = unquote(url.fragment.partition(":~:")[0])
        if not fragment:
            continue
        checked += 1
        destination = targets.get(unquote(url.path or "/"))
        if destination is None or (fragment not in destination and fragment.lower() != "top"):
            errors.append(f"{route} -> {href}")

if errors:
    raise SystemExit("Broken internal fragment links:\n" + "\n".join(errors))
print(f"Verified {checked} internal fragment links across {len(pages)} built pages.")
