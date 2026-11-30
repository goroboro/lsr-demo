#!/usr/bin/env python3
"""Fetch all LSR Wix pages and extract text, images, and links.

Read-only: only does GET requests to the public site.
Outputs:
  raw/pages/<slug>.html          raw HTML
  pages/<slug>.json              structured extraction
  pages/<slug>.txt               readable text (for human/LLM review)
"""
import json, re, sys, time, pathlib, urllib.request

BASE = "https://www.leicestershiresharedreading.org"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
HERE = pathlib.Path(__file__).resolve().parent
RAW = HERE / "raw" / "pages"
OUT = HERE / "pages"
RAW.mkdir(parents=True, exist_ok=True)
OUT.mkdir(parents=True, exist_ok=True)

PAGES = [
    ("home", "/"),
    ("what-is-leicestershire-shared-readi", "/what-is-leicestershire-shared-readi"),
    ("what-we-do", "/what-we-do"),
    ("what-happens-in-shared-reading", "/what-happens-in-shared-reading"),
    ("what-are-the-benefits-of-shared-rea", "/what-are-the-benefits-of-shared-rea"),
    ("who-are-the-groups-for", "/who-are-the-groups-for"),
    ("our-groups", "/our-groups"),
    ("group-report", "/group-report"),
    ("how-to-get-involved", "/how-to-get-involved"),
    ("apply-for-training", "/apply-for-training"),
    ("available-roles", "/available-roles"),
    ("volunteer-role-description", "/volunteer-role-description"),
    ("copy-of-admin-volunteer-role-description", "/copy-of-admin-volunteer-role-description"),
    ("general-5", "/general-5"),
    ("the-fine-print", "/the-fine-print"),
    ("about-us", "/about-us"),
    ("contact", "/contact"),
    ("file-share", "/file-share"),
    ("members", "/members"),
]

def fetch(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.status, r.geturl(), r.read().decode("utf-8", "replace")

def clean_text(html):
    body = re.sub(r"<script.*?</script>", " ", html, flags=re.S)
    body = re.sub(r"<style.*?</style>", " ", body, flags=re.S)
    # mark block boundaries
    body = re.sub(r"</(p|div|h[1-6]|li|tr|section|header|footer|blockquote)>", "\n", body)
    body = re.sub(r"<br\s*/?>", "\n", body)
    body = re.sub(r"</td>", " | ", body)
    body = re.sub(r"<li[^>]*>", "• ", body)
    text = re.sub(r"<[^>]+>", "", body)
    import html as h
    text = h.unescape(text)
    lines = [l.strip() for l in text.split("\n")]
    out, prev_blank = [], True
    for l in lines:
        l = l.replace("\u200b", "").replace("\xa0", " ").strip()
        if not l:
            if not prev_blank:
                out.append("")
            prev_blank = True
        else:
            out.append(l)
            prev_blank = False
    return "\n".join(out).strip()

def media_urls(html):
    """wixstatic media URLs, de-duplicated; also produce original-size candidates."""
    urls = sorted(set(re.findall(r'https://static\.wixstatic\.com/media/[^"\'\s\\)]+', html)))
    orig = []
    for u in urls:
        # strip the /v1/fill/... transform suffix to get original file
        m = re.match(r"(https://static\.wixstatic\.com/media/[^/]+)/v1/", u)
        o = m.group(1) if m else u
        orig.append(o if o not in orig else None)
    return [u for u in orig if u], urls

def links(html):
    out = set()
    for m in re.findall(r'href="([^"]+)"', html):
        if m.startswith(BASE) or m.startswith("/") or m.startswith("mailto:"):
            out.add(m)
    return sorted(out)

report = []
for slug, path in PAGES:
    url = BASE + path
    try:
        status, final_url, html = fetch(url)
    except Exception as e:
        report.append((slug, f"FETCH ERROR: {e}"))
        continue
    (RAW / f"{slug}.html").write_text(html, encoding="utf-8")
    text = clean_text(html)
    imgs, all_imgs = media_urls(html)
    data = {
        "slug": slug,
        "url": final_url,
        "http_status": status,
        "html_bytes": len(html),
        "text_chars": len(text),
        "images_original": imgs,
        "images_all_variants": all_imgs,
        "links": links(html),
    }
    (OUT / f"{slug}.json").write_text(json.dumps(data, indent=1), encoding="utf-8")
    (OUT / f"{slug}.txt").write_text(text, encoding="utf-8")
    report.append((slug, f"ok {status} final={final_url[len(BASE):] or '/'} bytes={len(html)} text={len(text)} images={len(imgs)}"))
    time.sleep(0.4)

print("PAGE FETCH REPORT")
for slug, msg in report:
    print(f"  {slug:45} {msg}")
