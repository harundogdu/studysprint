#!/usr/bin/env python3
"""og.jpg'yi scripts/og_template.html'den üretir (1200x630).

Şablon sitenin kendi stilini, yazı tiplerini ve ekranlarını kullanır; bu yüzden depo
kısa süreliğine yerelde sunulur. Ana sayfadaki ekran, renk ya da ikon değiştiğinde:

    python3 scripts/gen_og.py

Gereksinim: playwright (pip install playwright && playwright install chromium).
"""
import functools
import http.server
import pathlib
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "og.jpg"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main() -> int:
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        page.goto(f"http://127.0.0.1:{server.server_port}/scripts/og_template.html", wait_until="load")
        page.evaluate("document.fonts.ready")
        page.screenshot(path=str(OUT), type="jpeg", quality=90)
        browser.close()

    server.shutdown()
    print(f"tamam: {OUT.relative_to(ROOT)} 1200x630")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
