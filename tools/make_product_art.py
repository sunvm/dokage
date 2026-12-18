# -*- coding: utf-8 -*-
"""
Generates the technical garment drawings used as product "studio" shots.

The drawings are flat vector illustrations: garment silhouette, seam lines and
the DOKAGE sign on the chest. They intentionally look like a factory tech pack
rather than a rendered 3D mockup, which matches the brand's strict geometry.

Run:  python tools/make_product_art.py
Out:  assets/img/products/*.svg
"""

import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "img", "products")

# The DOKAGE sign path, same geometry as assets/brand/sign-white.svg (196.21 x 237.77)
SIGN = (
    "M88.77 211.97L71.82 151.93C70.16 146.1 65.77 141.42 60.04 139.39L40.48 132.47"
    "C25.37 127.14 11 141.98 16.82 156.9L42.93 223.87C45.71 231.04 52.63 235.77 60.34 235.77"
    "L70.77 235.77C83.18 235.77 92.16 223.91 88.77 211.97ZM60.34 2.01C52.63 2.01 45.71 6.73 "
    "42.93 13.91L2 118.89L60.04 98.39C65.77 96.35 70.16 91.68 71.82 85.83L95.5 2.01L60.34 2.01Z"
    "M107.44 25.8L124.39 85.83C126.05 91.67 130.44 96.35 136.17 98.38L155.73 105.3"
    "C170.84 110.63 185.21 95.79 179.39 80.87L153.28 13.9C150.5 6.73 143.58 2 135.87 2"
    "L125.44 2C113.03 2 104.05 13.85 107.44 25.8ZM135.87 235.76C143.58 235.76 150.5 231.04 "
    "153.28 223.86L194.21 118.88L136.17 139.38C130.44 141.42 126.05 146.09 124.39 151.94"
    "L100.71 235.76L135.87 235.76Z"
)


def page(label, body, fill, index, seam_light=True, sign_y=250, sign_x=258):
    seam = "rgba(255,255,255,0.28)" if seam_light else "rgba(0,0,0,0.32)"
    sign_fill = "#ffffff" if seam_light else "#141417"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" width="600" height="750" role="img" aria-label="{label}">
  <g fill="{fill}" stroke="#0b0b0e" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
{body}
  </g>
  <g fill="none" stroke="{seam}" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">
    <path d="M172 700h256" opacity="0"/>
  </g>
  <g transform="translate({sign_x} {sign_y}) scale(0.042)" fill="{sign_fill}" opacity="0.92">
    <path d="{SIGN}"/>
  </g>
  <g font-family="'Source Code Pro', ui-monospace, monospace" fill="#6d6f72" font-size="10.5" letter-spacing="2.4">
    <text x="40" y="716">DOKAGE</text>
    <text x="560" y="716" text-anchor="end">/ {index}</text>
  </g>
</svg>
"""


def tee():
    body = """    <path d="M300 198c-20 0-46-8-70-28l-78 22-62 106 56 46 38-40-8 342h248l-8-342 38 40 56-46-62-106-78-22c-24 20-50 28-70 28Z"/>
    <path d="M230 170c20 38 50 50 70 50s50-12 70-50" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2.4"/>
    <path d="M238 176c18 30 44 41 62 41s44-11 62-41" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
    <path d="M178 302c10-26 24-48 46-64M422 302c-10-26-24-48-46-64M172 632h256M146 316l30 22M454 316l-30 22" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" stroke-dasharray="4 5"/>"""
    return page("Футболка Heavyweight Tee — технический эскиз", body, "#1c1c21", "01")


def hoodie(zip_style=False):
    fill = "#65676c" if zip_style else "#26262c"
    index = "03" if zip_style else "02"
    label = "Зип-худи Zip Hoodie — технический эскиз" if zip_style else "Худи Oversize Hoodie — технический эскиз"
    if zip_style:
        pocket = """    <path d="M206 512l92 12M394 512l-92 12" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="1.6"/>
    <path d="M300 252v392" fill="none" stroke="rgba(0,0,0,0.55)" stroke-width="2"/>
    <path d="M292 252v392M308 252v392" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1" stroke-dasharray="3 4"/>"""
        seam = "rgba(0,0,0,0.34)"
    else:
        pocket = """    <path d="M212 506h176l26 100H186Z" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.4"/>
    <path d="M186 606h284M236 512l-14 88M364 512l14 88" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.1" stroke-dasharray="3 5"/>"""
        seam = "rgba(255,255,255,0.28)"
    body = f"""    <path d="M300 196c-26 0-52-10-74-32l-74 26-68 114 10 258 54 6 46-256-6 314h244l-6-314 46 256 54-6 10-258-68-114-74-26c-22 22-48 32-74 32Z"/>
    <path d="M232 178c2 32 30 60 68 66 38-6 66-34 68-66-16-28-40-42-68-42s-52 14-68 42Z" fill="none" stroke="{seam}" stroke-width="2.4"/>
    <path d="M240 184c10 26 34 46 60 52 26-6 50-26 60-52" fill="none" stroke="{seam}" stroke-width="1.2"/>
    <path d="M282 250l-6 84M318 250l6 84" fill="none" stroke="{seam}" stroke-width="2.2"/>
    <path d="M280 332h6M320 332h6" fill="none" stroke="{seam}" stroke-width="4"/>
    <path d="M194 322l-12 24M406 322l12 24M94 560l54 6M506 560l-54 6M170 632h260" fill="none" stroke="{seam}" stroke-width="1.2" stroke-dasharray="4 5"/>
{pocket}"""
    return page(label, body, fill, index, seam_light=not zip_style)


def longsleeve():
    body = """    <path d="M300 198c-20 0-46-8-70-28l-78 22-72 118 12 268 52 6 46-266-4 322h248l-4-322 46 266 52-6 12-268-72-118-78-22c-24 20-50 28-70 28Z"/>
    <path d="M230 170c20 38 50 50 70 50s50-12 70-50" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2.4"/>
    <path d="M178 302c10-26 24-48 46-64M422 302c-10-26-24-48-46-64M92 560l48 6M508 560l-48 6M172 632h256" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" stroke-dasharray="4 5"/>"""
    return page("Лонгслив Longsleeve — технический эскиз", body, "#2b2c31", "04")


def shorts():
    body = """    <path d="M190 208h220l42 314-124 10-28-158-28 158-124-10Z"/>
    <path d="M190 250h220" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
    <path d="M284 250c0 34 6 62 16 78M316 250c0 34-6 62-16 78" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
    <path d="M193 546h30M407 546h-30M300 368v150" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.1" stroke-dasharray="4 5"/>"""
    return page("Шорты Training Shorts — технический эскиз", body, "#1c1c21", "05")


def pants():
    body = """    <path d="M196 136h208l24 216-6 312h-92l-30-288-30 288h-92l-6-312Z"/>
    <path d="M196 178h208" fill="none" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
    <path d="M284 178c0 34 8 58 16 70M316 178c0 34-8 58-16 70" fill="none" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
    <path d="M200 192l10 96M400 192l-10 96M212 430h72M316 430h72M204 630h88M396 630h-88" fill="none" stroke="rgba(0,0,0,0.26)" stroke-width="1.1" stroke-dasharray="4 5"/>"""
    return page("Брюки Straight Pants — технический эскиз", body, "#4e5156", "06", seam_light=False)


def joggers():
    body = """    <path d="M196 136h208l24 212-20 158-16 152h-74l-18-276-18 276h-74l-16-152-20-158Z"/>
    <path d="M196 178h208M196 626h78M326 626h78" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="2"/>
    <path d="M284 178c0 34 8 58 16 70M316 178c0 34-8 58-16 70" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="2"/>
    <path d="M200 192l10 92M400 192l-10 92M210 420h74M316 420h74" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.1" stroke-dasharray="4 5"/>"""
    return page("Джоггеры Joggers — технический эскиз", body, "#1c1c21", "07")


def tank():
    body = """    <path d="M232 164h34c4 58 18 88 34 98 16-10 30-40 34-98h34c4 62 28 88 62 98l14 48-12 152-4 188H172l-4-188-12-152 14-48c34-10 58-36 62-98Z"/>
    <path d="M232 164c-4 56-18 88-30 106M368 164c4 56 18 88 30 106" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="2.2"/>
    <path d="M266 166c4 52 16 84 34 96 18-12 30-44 34-96" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.2"/>
    <path d="M172 470h20M428 470h-20M176 632h248" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.1" stroke-dasharray="4 5"/>"""
    return page("Майка Tank Top — технический эскиз", body, "#1c1c21", "08")


FILES = {
    "tee-black.svg": tee(),
    "hoodie-charcoal.svg": hoodie(False),
    "zip-hoodie-ash.svg": hoodie(True),
    "longsleeve-graphite.svg": longsleeve(),
    "shorts-black.svg": shorts(),
    "pants-grey.svg": pants(),
    "joggers-black.svg": joggers(),
    "tank-black.svg": tank(),
}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, svg in FILES.items():
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as fh:
            fh.write(svg)
        print("wrote", name)
