#!/usr/bin/env python3
"""Descarga las fotos de la web a assets/fotos/ (solo biblioteca estándar).

Uso, desde la carpeta del proyecto:   python3 descargar_fotos.py
Genera assets/fotos/fotos.js y assets/fotos/CREDITOS.md (autor y licencia).
"""
import html, json, re, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "assets" / "fotos"
AGENT = {"User-Agent": "TripEasy/1.0 (proyecto educativo de viaje)"}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=AGENT), timeout=30) as r:
        return r.read()


def titles():
    js = (ROOT / "script.js").read_text(encoding="utf-8")
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    found = re.findall(r"photo: '([^']+)'", js) + re.findall(r'data-photo="([^"]+)"', page)
    found += re.findall(r"stay\('[^']+', '[^']+', '([^']+)'", js)
    found += re.findall(r"dish\('[^']+', '([^']+)'", js)
    return sorted(set(found))


def credit(image_url):
    """Autor y licencia desde Wikimedia Commons."""
    parts = urllib.parse.urlparse(image_url).path.split("/")
    name = urllib.parse.unquote(parts[-2] if "thumb" in parts else parts[-1])
    query = urllib.parse.urlencode({"action": "query", "format": "json", "prop": "imageinfo",
                                    "iiprop": "extmetadata", "titles": "File:" + name})
    data = json.loads(get("https://commons.wikimedia.org/w/api.php?" + query))
    meta = next(iter(data["query"]["pages"].values()))["imageinfo"][0]["extmetadata"]
    clean = lambda k: html.unescape(re.sub(r"<[^>]+>", "", meta.get(k, {}).get("value", "?"))).strip()
    return name, clean("Artist"), clean("LicenseShortName")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    photos, credits, failed = {}, ["# Créditos de las fotos", ""], []
    for title in titles():
        try:
            slug = urllib.parse.quote(title.replace(" ", "_"), safe="")
            info = json.loads(get("https://es.wikipedia.org/api/rest_v1/page/summary/" + slug))
            small = info["thumbnail"]["source"]
            try:
                data, used = get(re.sub(r"/\d+px-", "/960px-", small)), small
            except OSError:
                data, used = get(small), small
            ext = Path(urllib.parse.urlparse(used).path).suffix.lower() or ".jpg"
            filename = re.sub(r"\W+", "-", title.lower()).strip("-") + ext
            page = info["content_urls"]["desktop"]["page"]
            name, author, licence = credit(small)
            (OUT / filename).write_bytes(data)
            photos[title] = {"file": "assets/fotos/" + filename, "page": page}
            credits.append(f"- **{title}**: «{name}», {author}, {licence}. {page}")
            print("OK ", title)
        except Exception as error:  # seguir con las demás
            failed.append(title)
            print("ERROR", title, "-", error)
        time.sleep(1)
    (OUT / "fotos.js").write_text("window.FOTOS_LOCALES = " + json.dumps(photos, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    (OUT / "CREDITOS.md").write_text("\n".join(credits) + "\n", encoding="utf-8")
    print(f"\n{len(photos)} fotos descargadas, {len(failed)} fallidas.")


if __name__ == "__main__":
    main()
