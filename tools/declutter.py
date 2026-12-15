"""Adds tools/declutter.js (diagram label tidying) to every lesson page that draws SVG."""
from pathlib import Path

JS = (Path(__file__).parent / "declutter.js").read_text(encoding="utf-8")


def apply(page):
    if not any(k in page for k in ("<svg", "SV.", "createElementNS")) or "</body>" not in page:
        return page
    head, tail = page.rsplit("</body>", 1)
    return f"{head}<script>{JS}</script></body>{tail}"
