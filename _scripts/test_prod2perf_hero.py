#!/usr/bin/env python3
"""Garde héros /boutique/prod2perf/ (demandes canal 3132·3133·3135·3136, Didier 16-17/12).
- le héros n'a plus « Essayer en direct » ni « Vidéos » ; plus de bouton d'achat tant que la vente est suspendue (Didier, 22/12/2026) ;
- le h2 : « Pilote Ableton Live au doigt » puis, en dessous, « de la production à la scène. » sur une ligne.
Lit la source, le rendu public/ et (si joignable) le serveur Hugo local. Sortie 0 = vert."""
import re, sys, pathlib, urllib.request
R = pathlib.Path(__file__).resolve().parent.parent
def hero(html):
    m = re.search(r'<div\s+class=["\']?p2l-hero["\']?>(.*?)<div\s+class=["\']?p2l-gallery["\']?', html, re.S)
    return m.group(1) if m else None
def check(nom, html):
    h = hero(html); err = []
    if h is None: return [f"{nom}: héros introuvable"]
    if re.search(r'href=["\']?#demo["\']?', h) or "Essayer en direct" in h: err.append(f"{nom}: bouton Essayer encore là")
    if re.search(r'href=["\']?#videos["\']?', h) or "▶ Vidéos" in h: err.append(f"{nom}: bouton Vidéos encore là")
    if "gumroad.com/l/prod2perf" in h: err.append(f"{nom}: bouton d'achat présent alors que la vente est suspendue")
    m = re.search(r"<h2>(.*?)</h2>", h, re.S)
    if not m or not re.search(r"Pilote Ableton Live au doigt\s*<br\s*/?>\s*<span\s+class=[\"']?p2l-h2-sub[\"']?[^>]*>de la production à la scène\.</span>", m.group(1)):
        err.append(f"{nom}: h2 pas sur deux lignes ({m.group(1) if m else '∅'})")
    return err
errs = check("source", (R/"content/boutique/prod2perf/index.md").read_text())
errs += check("public", (R/"public/boutique/prod2perf/index.html").read_text())
try:
    errs += check("hugo:1313", urllib.request.urlopen("http://127.0.0.1:1313/boutique/prod2perf/", timeout=5).read().decode())
except Exception as e:
    print(f"(serveur Hugo non joignable : {e})")
for e in errs: print("🔴", e)
print("🟢 héros prod2perf conforme" if not errs else f"🔴 {len(errs)} écart(s)")
sys.exit(1 if errs else 0)
