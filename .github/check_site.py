"""Checks the website for broken links, missing sitemap entries and missing search details. Run: python .github/check_site.py"""
import html
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
SITE = "https://silverblueconnections.com"
problems = []


def bad(where, what):
    problems.append(f"{where}: {what}")


def url_of(f):
    path = "/" + f.relative_to(ROOT).as_posix().removesuffix(".html")
    return "/" if path == "/index" else path


def find(path):
    p = ROOT / path.strip("/")
    if path == "/":
        return ROOT / "index.html"
    return next((x for x in (p, Path(f"{p}.html"), p / "index.html") if x.is_file()), None)


def plain(s):
    return " ".join(html.unescape(re.sub(r"<[^>]+>", "", s)).replace("’", "'").replace("“", '"').replace("”", '"').split())


pages = {f: f.read_text("utf-8") for f in sorted(ROOT.rglob("*.html")) if ".git" not in f.parts}
seen = defaultdict(list)
for f, t in pages.items():
    name, url = f.relative_to(ROOT).as_posix(), url_of(f)
    links = re.findall(r'\b(?:href|src|poster)="([^"]*)"', t)
    links += [x.split()[0] for s in re.findall(r'srcset="([^"]*)"', t) for x in s.split(",") if x.strip()]
    links += re.findall(r'content="(' + re.escape(SITE) + r'[^"]*)"', t)
    for link in set(links):
        link = html.unescape(link)
        if link.startswith(SITE):
            link = link[len(SITE):] or "/"
        if re.match(r"(https?:|//|mailto:|tel:|sms:|data:)", link):
            continue
        path, _, anchor = link.partition("#")
        path = path.split("?")[0]
        if path and not path.startswith("/"):
            bad(name, f'the link "{link}" must start with /')
            continue
        target = find(path) if path else f
        if not target:
            bad(name, f'the link or picture "{link}" does not exist')
        elif anchor and target in pages and f'id="{anchor}"' not in pages[target]:
            bad(name, f'the link "{link}" points to a section that does not exist')
    for img in re.findall(r"<img\b[^>]*>", t):
        if " alt=" not in img:
            bad(name, f"a picture has no alt text: {img[:90]}")
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, re.S):
        try:
            data = json.loads(block)
        except ValueError as e:
            bad(name, f"the hidden search data (JSON-LD) is broken: {e}")
            continue
        text = plain(re.sub(r"<script.*?</script>", "", t, flags=re.S))
        for item in data.get("@graph", [data]):
            for q in item.get("mainEntity", []) if item.get("@type") == "FAQPage" else []:
                if plain(q["name"]) not in text:
                    bad(name, f'the question "{q["name"]}" is in the hidden search data but not on the page')
    if 'aria-label="Breadcrumb"' in t and '"BreadcrumbList"' not in t:
        bad(name, "the breadcrumbs are missing from the hidden search data (BreadcrumbList)")
    if name == "404.html":
        continue
    if len(re.findall(r"<h1\b", t)) != 1:
        bad(name, "the page needs exactly one main heading (h1)")
    if re.search(r'name="robots"[^>]*noindex', t):
        bad(name, "the page is hidden from Google (noindex)")
    for label, pattern in (("title", r"<title>([^<]+)</title>"), ("description", r'<meta name="description" content="([^"]+)"')):
        m = re.search(pattern, t)
        if m:
            seen[label, m[1]].append(name)
        else:
            bad(name, f"the page has no {label}")
    for label, pattern in (("canonical address", r'<link rel="canonical" href="([^"]+)"'), ("og:url", r'<meta property="og:url" content="([^"]+)"')):
        m = re.search(pattern, t)
        if not m or m[1] != SITE + url:
            bad(name, f"the {label} must be {SITE}{url}")
for (label, value), names in seen.items():
    if len(names) > 1:
        bad(", ".join(names), f'these pages share the same {label}: "{value}"')

listed = re.findall(r"<loc>([^<]+)</loc>", (ROOT / "sitemap.xml").read_text("utf-8"))
wanted = {SITE + url_of(f) for f in pages if f.name != "404.html"}
for u in sorted(wanted - set(listed)):
    bad("sitemap.xml", f"add this page: <url><loc>{u}</loc></url>")
for u in sorted(set(listed) - wanted):
    bad("sitemap.xml", f"remove this page, it does not exist: {u}")
if len(listed) != len(set(listed)):
    bad("sitemap.xml", "a page is listed twice")
if not (ROOT / "CNAME").is_file() or (ROOT / "CNAME").read_text("utf-8").strip() != "silverblueconnections.com":
    bad("CNAME", "this file must contain exactly silverblueconnections.com, or the website goes offline")

print(f"Checked {len(pages)} pages.")
for p in problems:
    print("PROBLEM -", p)
print(f"{len(problems)} problem(s) found." if problems else "All good.")
sys.exit(bool(problems))
