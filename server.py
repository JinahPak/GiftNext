#!/usr/bin/env python3
"""GiftNext: static site, live store search, and product-image proxy.

    pip install curl_cffi
    python3 server.py
"""

import hashlib
import html
import json
import re
import threading
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CACHE = Path("/tmp/giftnext-search")
CACHE.mkdir(exist_ok=True)
HEADERS = {"User-Agent": "Mozilla/5.0", "Accept": "application/json", "Accept-Language": "en-CA"}
IMAGE_HOSTS = {
    "multimedia.bbycastatic.ca",
    "cdn.shopify.com",
    "www.ikea.com",
    "m.media-amazon.com",
}
SKIP_NAME = re.compile(
    r"gift\s*card|e-?gift|ebook|audiobook|\bkindle\b|\bkobo\b|gift bag|paper bag|wrapping paper|gift wrap",
    re.I,
)
ADULT_NAME = re.compile(
    r"\b(wine|beer|whisky|whiskey|vodka|champagne|lingerie|vibrator|condom|cigar)\b",
    re.I,
)


def fetch(url, timeout=25):
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return response.read()


def money(value):
    match = re.search(r"\d[\d,]*\.?\d*", str(value).replace(",", ""))
    if not match:
        return None
    try:
        amount = round(float(match.group(0)), 2)
    except ValueError:
        return None
    if amount <= 0 or amount > 100000:
        return None
    return amount


def image_allowed(url):
    host = (urllib.parse.urlparse(url).hostname or "").lower()
    if host in IMAGE_HOSTS:
        return True
    return host.endswith(".media-amazon.com") or host.endswith(".ssl-images-amazon.com") or host.endswith(".bbystatic.com")


def finish(item):
    name = html.unescape(re.sub(r"\s+", " ", item.get("name") or "")).strip()
    if not name or SKIP_NAME.search(name):
        return None
    price = item.get("price_cad")
    image = item.get("image_url") or ""
    link = item.get("product_url") or ""
    if not price or not image or not link or not image_allowed(image):
        return None
    adult = bool(ADULT_NAME.search(f"{name} {item.get('description') or ''}"))
    item["name"] = name
    item["adult_only"] = adult
    item["age_bands"] = ["adult"] if adult else ["child", "teen", "adult"]
    item["availability"] = "national"
    item["occasions"] = []
    item["relationships"] = []
    item["interests"] = []
    return item


def bestbuy_page(query, page):
    url = (
        "https://www.bestbuy.ca/api/v2/json/search?pageSize=100&page="
        + str(page)
        + "&query="
        + urllib.parse.quote(query)
    )
    data = json.loads(fetch(url))
    items = []
    for product in data.get("products", []):
        image = product.get("highResImage") or product.get("thumbnailImage") or ""
        items.append(finish({
            "id": f"bestbuy-{product.get('sku')}",
            "name": product.get("name") or "",
            "description": re.sub("<[^>]+>", " ", product.get("shortDescription") or ""),
            "price_cad": money(product.get("salePrice")),
            "image_url": image,
            "product_url": "https://www.bestbuy.ca" + (product.get("productUrl") or ""),
            "retailer": "Best Buy",
        }))
    return [item for item in items if item]


def bestbuy(query):
    items = []
    with ThreadPoolExecutor(max_workers=3) as pool:
        for page in pool.map(lambda number: bestbuy_page(query, number), (1, 2, 3)):
            items.extend(page)
    return items


def indigo(query):
    url = (
        "https://www.indigo.ca/search/suggest.json?q="
        + urllib.parse.quote(query)
        + "&resources[type]=product&resources[limit]=10"
    )
    data = json.loads(fetch(url))
    items = []
    for product in data.get("resources", {}).get("results", {}).get("products", []):
        image = product.get("image") or ""
        if image.startswith("//"):
            image = "https:" + image
        if product.get("available") is False:
            continue
        items.append(finish({
            "id": f"indigo-{product.get('id')}",
            "name": product.get("title") or "",
            "description": re.sub("<[^>]+>", " ", product.get("body") or ""),
            "price_cad": money(product.get("price")),
            "image_url": image,
            "product_url": "https://www.indigo.ca/products/" + (product.get("handle") or ""),
            "retailer": "Indigo",
        }))
    return [item for item in items if item]


def ikea(query):
    url = "https://sik.search.blue.cdtapps.com/ca/en/search-result-page?q=" + urllib.parse.quote(query)
    data = json.loads(fetch(url))
    items = []
    for entry in data.get("searchResultPage", {}).get("products", {}).get("main", {}).get("items", []):
        product = entry.get("product") or {}
        if not product.get("onlineSellable", True):
            continue
        items.append(finish({
            "id": f"ikea-{product.get('itemNo')}",
            "name": f"{product.get('name', '')} {product.get('typeName', '')}".strip(),
            "description": product.get("typeName") or "",
            "price_cad": money((product.get("salesPrice") or {}).get("numeral")),
            "image_url": product.get("mainImageUrl") or "",
            "product_url": product.get("pipUrl") or "",
            "retailer": "IKEA",
        }))
    return [item for item in items if item]


def parse_amazon(html):
    items = []
    for block in html.split('data-component-type="s-search-result"')[1:]:
        asin = re.search(r"amzn1\.asin\.([A-Z0-9]{10})", block)
        title = re.search(r"<h2[^>]*>.*?<span[^>]*>(.*?)</span>", block, re.S)
        image = re.search(r'<img[^>]+class="[^"]*s-image[^"]*"[^>]+src="([^"]+)"', block)
        if not image:
            image = re.search(r'<img[^>]+src="([^"]+)"[^>]+class="[^"]*s-image', block)
        price = re.search(r'a-offscreen">([^<]+)', block)
        if not (asin and title and image and price):
            continue
        name = re.sub(r"\s+", " ", re.sub("<[^>]+>", "", title.group(1))).strip()
        items.append(finish({
            "id": f"amazon-{asin.group(1)}",
            "name": name,
            "description": name,
            "price_cad": money(price.group(1)),
            "image_url": image.group(1),
            "product_url": f"https://www.amazon.ca/dp/{asin.group(1)}",
            "retailer": "Amazon.ca",
        }))
    return [item for item in items if item]


AMAZON_BROWSER = None
AMAZON_BROWSERS = ("chrome131", "chrome120", "safari18_0", "safari17_0")


def amazon_html(url):
    global AMAZON_BROWSER
    from curl_cffi import requests

    order = [AMAZON_BROWSER] if AMAZON_BROWSER else []
    order.extend(name for name in AMAZON_BROWSERS if name not in order)
    for name in order:
        try:
            response = requests.get(
                url,
                impersonate=name,
                timeout=25,
                headers={"Accept-Language": "en-CA,en;q=0.9"},
            )
        except Exception:
            continue
        if response.status_code == 200 and "s-search-result" in response.text:
            AMAZON_BROWSER = name
            return response.text
    return ""


def amazon_page(query, page):
    url = "https://www.amazon.ca/s?k=" + urllib.parse.quote(query)
    if page > 1:
        url += "&page=" + str(page)
    return parse_amazon(amazon_html(url))


def amazon(query):
    key = hashlib.sha256(query.encode()).hexdigest()[:16]
    cache_file = CACHE / f"amazon-v2-{key}.json"
    if cache_file.exists() and time.time() - cache_file.stat().st_mtime < 6 * 3600:
        return json.loads(cache_file.read_text())
    try:
        items = amazon_page(query, 1) + amazon_page(query, 2)
    except Exception:
        items = []
    if not items:
        print("Amazon.ca returned no products for:", query)
    if items:
        cache_file.write_text(json.dumps(items))
    return items


def search_stores(query):
    key = hashlib.sha256(query.encode()).hexdigest()[:16]
    cache_file = CACHE / f"all-v2-{key}.json"
    if cache_file.exists() and time.time() - cache_file.stat().st_mtime < 6 * 3600:
        return json.loads(cache_file.read_text())
    found = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = [pool.submit(fn, query) for fn in (bestbuy, indigo, ikea, amazon)]
        for job in jobs:
            try:
                found.extend(job.result())
            except Exception:
                continue
    deduped = []
    seen = set()
    for item in found:
        if not item or item["product_url"] in seen:
            continue
        seen.add(item["product_url"])
        deduped.append(item)
    if deduped:
        cache_file.write_text(json.dumps(deduped))
    return deduped


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/api/rank":
            self.send_error(404)
            return
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > 1_500_000:
            self.send_error(413)
            return
        try:
            from ranker import MODEL_NAME, rank_products

            payload = json.loads(self.rfile.read(length).decode())
            scores = rank_products(payload.get("query") or "", payload.get("products") or [])
            body = json.dumps({"model": MODEL_NAME, "scores": scores}).encode()
        except Exception:
            body = json.dumps({"model": None, "scores": {}}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/search":
            params = urllib.parse.parse_qs(parsed.query)
            query = (params.get("q") or ["gift"])[0][:120]
            try:
                products = search_stores(query)
            except Exception:
                products = []
            body = json.dumps({"products": products}).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if parsed.path == "/api/image":
            params = urllib.parse.parse_qs(parsed.query)
            target = (params.get("u") or [""])[0]
            if not image_allowed(target):
                self.send_error(400)
                return
            try:
                request = urllib.request.Request(target, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(request, timeout=20) as response:
                    data = response.read()
                    kind = response.headers.get("Content-Type", "image/jpeg").split(";")[0]
            except Exception:
                self.send_error(404)
                return
            if not kind.startswith("image/"):
                if data.startswith(b"\x89PNG"):
                    kind = "image/png"
                elif data.startswith(b"GIF8"):
                    kind = "image/gif"
                elif data.startswith(b"RIFF") and b"WEBP" in data[:16]:
                    kind = "image/webp"
                else:
                    kind = "image/jpeg"
            self.send_response(200)
            self.send_header("Content-Type", kind)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        super().do_GET()


def warm_model():
    try:
        from ranker import MODEL_NAME, rank_products

        rank_products("christmas gift for a parent who likes cooking", [
            {"id": "warm", "text": "cookbook"},
        ])
        print("Gift model ready:", MODEL_NAME)
    except Exception as exc:
        print("Gift model unavailable, using the written rules instead:", exc)


if __name__ == "__main__":
    threading.Thread(target=warm_model, daemon=True).start()
    server = ThreadingHTTPServer(("127.0.0.1", 8000), Handler)
    print("GiftNext http://127.0.0.1:8000")
    server.serve_forever()
