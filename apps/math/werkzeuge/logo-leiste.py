# ============================================================
# werkzeuge/logo-leiste.py – 17.12.2026 (Wunsch Markus): Auf jedes Bild für Google Bilder kommt unten eine Leiste
#   links:  miStudia-Logo + Link zur Kachel (math.mistudia.com/<kachel>)
#   rechts: VocabBoss-Logo + vocabboss.com
# Gilt für alle Bilder in img/beispiele/ (Alltags-Zeichnungen, Graphen) und img/kombinatorik-uebersicht-formeln.webp.
# Die Formel-Übersichten (werkzeuge/formel-bilder.js, physik-bilder.js) haben die Leiste schon in der Vorlage und werden übersprungen.
# Doppelt stempeln geht nicht: werkzeuge/logo-leiste.json merkt sich den Fingerabdruck jedes fertigen Bildes;
# nur neue oder neu erzeugte Bilder (anderer Fingerabdruck) bekommen die Leiste.
# Aufruf im Ordner der App:  python3 werkzeuge/logo-leiste.py
# ============================================================
import glob, hashlib, json, os, re
from PIL import Image, ImageDraw, ImageFont

HIER = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(HIER)
MERK = os.path.join(HIER, "logo-leiste.json")
FONT = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
MS = Image.open(os.path.join(APP, "img", "mistudia-logo-learnbygame.png")).convert("RGBA")
VB = Image.open(os.path.join(APP, "img", "logo-vocabboss.png")).convert("RGBA")

def sha(p):
    return hashlib.sha1(open(p, "rb").read()).hexdigest()

def ohne_rand(im):  # weißen Rand am miStudia-Logo abschneiden
    g = Image.eval(im.convert("L"), lambda v: 255 if v < 245 else 0)
    return im.crop(g.getbbox())
MS = ohne_rand(MS)

# Kachel je Bild aus /beispiel-bilder.js
txt = open(os.path.join(APP, "beispiel-bilder.js"), encoding="utf8").read()
BB = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
KACHEL = {}
for k, E in BB.items():
    for b in E.get("bsp", []): KACHEL[b["f"]] = k
    if E.get("graph"): KACHEL[E["graph"]] = k
    for x in E.get("extra", []): KACHEL[x["f"]] = k
FORMEL = set()  # Bilder mit eingebauter Leiste
for w in ("formel-bilder.js", "physik-bilder.js"):
    p = os.path.join(HIER, w)
    if os.path.exists(p): FORMEL |= {m + ".webp" for m in re.findall(r'\["([a-z0-9-]+)", [A-Z_0-9]+(?:, "[a-z]+")?\]', open(p, encoding="utf8").read())}
    # englische Fassungen (EN_NAME in formel-bilder.js) haben die Leiste ebenfalls schon
    if os.path.exists(p):
        q = open(p, encoding="utf8").read(); m = re.search(r"const EN_NAME = (\{.*?\});", q, re.S)
        if m: FORMEL |= {v + ".webp" for v in json.loads(m.group(1)).values()}

def logo(im, h):
    return im.resize((max(1, round(im.width * h / im.height)), h), Image.LANCZOS)

def stempeln(pfad, kachel):
    im = Image.open(pfad).convert("RGB"); w, h = im.size
    bh = max(64, round(w * 0.066)); pad = round(bh * 0.22)
    neu = Image.new("RGB", (w, h + bh), "#ffffff"); neu.paste(im, (0, 0))
    d = ImageDraw.Draw(neu)
    d.rectangle([0, h, w, h + max(2, bh // 28)], fill="#d6dde8")
    f = ImageFont.truetype(FONT, round(bh * 0.30))
    lm = logo(MS, bh - 2 * pad); neu.paste(lm, (pad, h + pad), lm)
    t1 = "math.mistudia.com/" + kachel
    d.text((pad + lm.width + round(pad * 0.8), h + bh / 2), t1, font=f, fill="#0f766e", anchor="lm")
    lv = logo(VB, bh - 2 * pad); t2 = "vocabboss.com"
    x2 = w - pad - lv.width; neu.paste(lv, (x2, h + pad), lv)
    d.text((x2 - round(pad * 0.8), h + bh / 2), t2, font=f, fill="#1d4ed8", anchor="rm")
    neu.save(pfad, "WEBP", quality=84, method=6)

merk = json.load(open(MERK)) if os.path.exists(MERK) else {}
bilder = sorted(glob.glob(os.path.join(APP, "img", "beispiele", "*.webp"))) + [os.path.join(APP, "img", "kombinatorik-uebersicht-formeln.webp")]
n = 0
for p in bilder:
    name = os.path.basename(p)
    if name in FORMEL or not os.path.exists(p): continue
    if merk.get(name) == sha(p): continue
    kachel = KACHEL.get(name) or ("kombinatorik" if name.startswith("kombinatorik") else name.split("-")[0])
    stempeln(p, kachel); merk[name] = sha(p); n += 1
json.dump(merk, open(MERK, "w"), indent=0, sort_keys=True)
print("Leiste neu auf", n, "Bildern; übersprungen (Formel-Vorlage):", len(FORMEL))
