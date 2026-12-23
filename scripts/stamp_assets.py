#!/usr/bin/env python3
"""Sayfalardaki CSS ve JS bağlantılarına içeriğin özetini yazar: assets/site.css?v=1a2b3c4d.

Cloudflare bu dosyaları ziyaretçinin tarayıcısında 4 saat tutar. Adres içerikle birlikte
değişmezse siteyi az önce açmış biri, yeni sayfayı eski stil ve eski metinle görür.
CSS ya da JS değişince commit'ten önce:

    python3 scripts/stamp_assets.py            # sayfaları günceller
    python3 scripts/stamp_assets.py --check    # yalnız bakar, eskiyen varsa 1 döner
"""
import hashlib
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LINK = re.compile(r'((?:href|src)=")((?:\./|/)(?:assets/)?[\w-]+\.(?:css|js))(?:\?v=\w+)?"')


def stamp(match: re.Match) -> str:
    content = (ROOT / match[2].lstrip("./")).read_bytes()
    return f'{match[1]}{match[2]}?v={hashlib.sha256(content).hexdigest()[:8]}"'


def main() -> int:
    check = "--check" in sys.argv[1:]
    stale = []
    for page in sorted(ROOT.glob("*.html")):
        old = page.read_text(encoding="utf-8")
        new = LINK.sub(stamp, old)
        if new == old:
            continue
        stale.append(page.name)
        if not check:
            page.write_text(new, encoding="utf-8")
    print(("Eskiyen: " if check else "Güncellenen: ") + (", ".join(stale) or "yok"))
    return 1 if check and stale else 0


if __name__ == "__main__":
    raise SystemExit(main())
