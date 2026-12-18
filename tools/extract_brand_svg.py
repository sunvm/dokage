"""Extract DOKAGE vector marks from the brand book PDF into clean SVG files.

Usage: python tools/extract_brand_svg.py "path/to/Руководство по работе.pdf"
"""
import os
import sys

import pymupdf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "brand")

PAGES = {"sign": 8, "wordmark": 9, "lockup": 10}


def pick(doc, pno, region):
    page = doc[pno]
    x0, y0, x1, y1 = region
    picked = []
    for d in page.get_drawings():
        r = d["rect"]
        if not d.get("fill"):
            continue
        if r.x0 >= x0 and r.y0 >= y0 and r.x1 <= x1 and r.y1 <= y1:
            picked.append(d)
    picked.sort(key=lambda d: (round(d["rect"].y0), d["rect"].x0))
    return picked


def fmt(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def xy(p, ox, oy):
    return f"{fmt(p.x - ox)} {fmt(p.y - oy)}"


def to_path(d, ox, oy):
    parts = []
    current = None
    subpaths = 0

    def move_to(p):
        parts.append(f"M{xy(p, ox, oy)}")

    for it in d["items"]:
        op = it[0]
        if op in ("l", "c"):
            start, end = it[1], it[-1]
            if current is None or abs(start.x - current.x) > 1e-6 or abs(start.y - current.y) > 1e-6:
                if current is not None:
                    parts.append("Z")
                move_to(start)
                subpaths += 1
            if op == "l":
                parts.append(f"L{xy(end, ox, oy)}")
            else:
                parts.append("C" + " ".join(xy(p, ox, oy) for p in it[2:5]))
            current = end
        elif op == "re":
            r = it[1]
            parts.append(
                f"M{fmt(r.x0 - ox)} {fmt(r.y0 - oy)}H{fmt(r.x1 - ox)}V{fmt(r.y1 - oy)}H{fmt(r.x0 - ox)}Z"
            )
            current = None
            subpaths += 1
        elif op == "qu":
            q = it[1]
            parts.append(
                "M{0} {1}L{2} {3}L{4} {5}L{6} {7}Z".format(
                    *(fmt(v - o) for o, v in zip((ox, oy) * 4,
                                                 (q.ul.x, q.ul.y, q.ur.x, q.ur.y,
                                                  q.lr.x, q.lr.y, q.ll.x, q.ll.y)))
                )
            )
            current = None
            subpaths += 1
    if not parts:
        return ""
    if current is not None:
        parts.append("Z")
    return "".join(parts)


def build_svg(drawings, color="#141417", pad=2.0):
    x0 = min(d["rect"].x0 for d in drawings) - pad
    y0 = min(d["rect"].y0 for d in drawings) - pad
    x1 = max(d["rect"].x1 for d in drawings) + pad
    y1 = max(d["rect"].y1 for d in drawings) + pad
    w, h = x1 - x0, y1 - y0
    paths = [to_path(d, x0, y0) for d in drawings]
    paths = [p for p in paths if p]
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fmt(w)} {fmt(h)}" '
        f'width="{fmt(w)}" height="{fmt(h)}" fill="{color}" role="img" aria-label="DOKAGE">'
        + "".join(f'<path d="{p}"/>' for p in paths)
        + "</svg>"
    )
    return svg, w, h


def main(pdf_path):
    os.makedirs(OUT, exist_ok=True)
    doc = pymupdf.open(pdf_path)

    sign = pick(doc, PAGES["sign"], (1000, 300, 1400, 700))
    word = pick(doc, PAGES["wordmark"], (700, 400, 1600, 650))
    lock = pick(doc, PAGES["lockup"], (700, 300, 1600, 700))

    sets = {"sign": sign, "logotype": word, "logo": lock}
    for name, drawings in sets.items():
        assert drawings, f"no drawings found for {name}"
        for tone, color in (("black", "#141417"), ("white", "#FFFFFF")):
            svg, w, h = build_svg(drawings, color)
            with open(os.path.join(OUT, f"{name}-{tone}.svg"), "w", encoding="utf-8") as f:
                f.write(svg)
            print(name, tone, f"{w:.1f}x{h:.1f}", len(drawings), "paths")

    # Favicon: white sign on black rounded square (mark ~14px tall inside 32px)
    _, sw, sh = build_svg(sign, "#FFFFFF", pad=0)
    sx0 = min(d["rect"].x0 for d in sign)
    sy0 = min(d["rect"].y0 for d in sign)
    inner_h = 15.0
    inner_w = inner_h * sw / sh
    inner_x = (32 - inner_w) / 2
    inner_y = (32 - inner_h) / 2
    fav = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'
        '<rect width="32" height="32" rx="7" fill="#141417"/>'
        f'<g fill="#FFFFFF" transform="translate({inner_x:.2f} {inner_y:.2f}) scale({inner_w / sw:.4f})">'
        + "".join(f'<path d="{to_path(d, sx0, sy0)}"/>' for d in sign)
        + "</g></svg>"
    )
    with open(os.path.join(OUT, "favicon.svg"), "w", encoding="utf-8") as f:
        f.write(fav)
    print("favicon written")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else r"C:\Users\Ilya\Downloads\Telegram Desktop\Руководство по работе.pdf")
