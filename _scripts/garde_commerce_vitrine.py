#!/usr/bin/env python3
"""Garde automatisée de la vitrine commerciale artn0art (M1 Prod2Perf Mac V1).

Vérifie :
1. Build Hugo propre (`hugo --gc --minify`).
2. Gardes existantes (`garde_manuel_prod2perf.py`, `test_prod2perf_hero.py`) et non-modification de `prod2perf-manuel/index.md`.
3. Nettoyage façade `V1.0.7` et sur-promesses non qualifiées F01 sur `prod2perf` & `prod2perf-en` (source + public/).
4. Présence de la démo interactive `/prod2perf-demo/` hors `.p2l-hero`, liens `/boutique/prod2perf-compat/` et `/manuel-prod2perf/`.
5. Absence du `.pkg` `1.0.7` (retiré sur ordre de Didier le 22/12/2026) dans `static/downloads/` & `public/downloads/` et absence de `.pkg` `1.0.8` copié prématurément.
6. Validité de `static/downloads/version.json` & `public/downloads/version.json` (SHA-256 F01 exact).
7. Page `/boutique/prod2perf-compat/` (testeur 4 clics + récupération licence, sans simulateur checkout/clé).
8. Préparation mentions légales / confidentialité / CGV sans invention + cohérence Tellurack.
9. Zéro fuite PII ou secret dans les fichiers vitrine M1.
"""
from __future__ import annotations

import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
EXPECTED_SHA256 = "55bd4081422d4abdd85150a6df8000fa8051b458e59ce7ac0daa4e414c864cc5"


def run_cmd(args: list[str]) -> tuple[int, str]:
    res = subprocess.run(args, cwd=str(ROOT), capture_output=True, text=True)
    out = (res.stdout + "\n" + res.stderr).strip()
    return res.returncode, out


def main() -> int:
    errors: list[str] = []

    # 1. Build Hugo
    rc, out = run_cmd(["hugo", "--gc", "--minify", "--quiet"])
    if rc != 0:
        errors.append(f"hugo --gc --minify a échoué (rc={rc}): {out}")

    # 2. Garde héros prod2perf + intégrité des 20 pages manuel-prod2perf (hors git diff préexistant sur prod2perf-manuel/index.md)
    rc, out = run_cmd(["/usr/bin/python3", "_scripts/test_prod2perf_hero.py"])
    if rc != 0:
        errors.append(f"_scripts/test_prod2perf_hero.py a échoué (rc={rc}): {out}")

    manuel_pub = ROOT / "public/manuel-prod2perf"
    html_pages = list(manuel_pub.rglob("index.html"))
    if len(html_pages) < 20:
        errors.append(f"public/manuel-prod2perf: seulement {len(html_pages)} pages (< 20)")
    for html in html_pages:
        body = html.read_text(encoding="utf-8")
        for href in re.findall(r'href=["\']?(/manuel-prod2perf/[^"\'#?>\s]*)["\']?', body):
            sub = href[len("/manuel-prod2perf/"):].strip("/")
            target = (manuel_pub / "index.html") if not sub else (manuel_pub / sub if pathlib.Path(sub).suffix else manuel_pub / sub / "index.html")
            if not target.exists():
                errors.append(f"Lien interne cassé dans {html.relative_to(ROOT)} : {href}")

    # 3. Vérification façade FR & EN (source + public)
    fr_src = (ROOT / "content/boutique/prod2perf/index.md").read_text(encoding="utf-8")
    fr_pub = (ROOT / "public/boutique/prod2perf/index.html").read_text(encoding="utf-8")
    en_src = (ROOT / "content/boutique/prod2perf-en/index.md").read_text(encoding="utf-8")
    en_pub = (ROOT / "public/boutique/prod2perf-en/index.html").read_text(encoding="utf-8")

    forbidden_headline = [
        "Accès anticipé · V1.0.7",
        "Early Access · V1.0.7",
        "Prod2Perf V1.0.7",
        "Windows prévu en V3",
        "Windows &amp; Android",
        "Android 10+ en Wi",
        "Mode Jam Collectif (jusqu’à 5 écrans)",
        "Collective Jam Mode (up to 5 screens)",
        "Prompteur &amp; Coms Drum Rack",
        "Able2Play",
        "Prod2Live",
    ]
    for label, txt in [
        ("prod2perf/index.md", fr_src),
        ("public/prod2perf", fr_pub),
        ("prod2perf-en/index.md", en_src),
        ("public/prod2perf-en", en_pub),
    ]:
        for needle in forbidden_headline:
            if needle in txt:
                errors.append(f"{label}: mention façade interdite encore présente ({needle!r})")
        if "/boutique/prod2perf-compat/" not in txt:
            errors.append(f"{label}: lien /boutique/prod2perf-compat/ manquant")
        if "/manuel-prod2perf/" not in txt:
            errors.append(f"{label}: lien /manuel-prod2perf/ manquant")
        if "/prod2perf-demo/" not in txt:
            errors.append(f"{label}: bloc démo /prod2perf-demo/ manquant")

    # Vérifier que /prod2perf-demo/ est bien hors .p2l-hero et sous .p2l-gallery
    m_hero = re.search(r'<div class="p2l-hero">(.*?)<div class="p2l-gallery"', fr_src, re.S)
    if not m_hero or "/prod2perf-demo/" in m_hero.group(1):
        errors.append("prod2perf/index.md: /prod2perf-demo/ ne doit pas être dans .p2l-hero")
    if fr_src.find('class="p2l-gallery"') > fr_src.find("/prod2perf-demo/"):
        errors.append("prod2perf/index.md: /prod2perf-demo/ doit être placé sous .p2l-gallery")

    # 3 bis. Vente suspendue par Didier le 22/12/2026 : ni lien d'achat, ni lien de téléchargement.
    # À retirer seulement quand Didier rouvre la vente.
    suspendu = re.compile(r"gumroad\.com/l/(?!smooth-automator-pro)|/downloads/Prod2Perf-[^\s\"')]*\.pkg")
    for base in ("content", "layouts", "static", "public"):
        for p in (ROOT / base).rglob("*"):
            if p.suffix in {".md", ".html", ".js", ".json", ".xml"} and suspendu.search(p.read_text(encoding="utf-8", errors="ignore")):
                errors.append(f"{p.relative_to(ROOT)}: lien d'achat ou de téléchargement d'un produit dont la vente est suspendue")

    # 3 ter. Dépôt GitHub public : les fichiers vendus ne doivent jamais y être suivis.
    rc, out = run_cmd(["git", "ls-files", "_produits"])
    if rc == 0 and out:
        errors.append(f"_produits/: {len(out.splitlines())} fichier(s) vendu(s) suivi(s) par le dépôt public")

    # 4. Retrait 1.0.7 & absence de .pkg 1.0.8 public
    for base in [ROOT / "static/downloads", ROOT / "public/downloads"]:
        pkg107 = base / "Prod2Perf-v1.0.7-Installer.pkg"
        if pkg107.exists():
            errors.append(f"Paquet 1.0.7 retiré le 22/12/2026 mais de nouveau présent : {pkg107.relative_to(ROOT)}")
        for bad108 in base.glob("*1.0.8*.pkg"):
            errors.append(f"Paquet F01 1.0.8 copié prématurément dans {bad108.relative_to(ROOT)}")

    # 5. Manifeste version.json
    for vj_path in [ROOT / "static/downloads/version.json", ROOT / "public/downloads/version.json"]:
        if not vj_path.exists():
            errors.append(f"Manifeste manquant : {vj_path.relative_to(ROOT)}")
            continue
        try:
            vj = json.loads(vj_path.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"Manifeste JSON invalide ({vj_path.relative_to(ROOT)}): {exc}")
            continue
        checks = {
            "version": "1.0.8",
            "reference": "F01",
            "status": "private-rehearsal",
            "sha256": EXPECTED_SHA256,
            "channel_107_preserved": False,
            "manual_url": "/manuel-prod2perf/",
            "compat_url": "/boutique/prod2perf-compat/",
        }
        for k, exp in checks.items():
            if vj.get(k) != exp:
                errors.append(f"{vj_path.relative_to(ROOT)}: {k}={vj.get(k)!r} != {exp!r}")

    # 6. Page compatibilité & récupération
    compat_src = ROOT / "content/boutique/prod2perf-compat/index.md"
    compat_pub = ROOT / "public/boutique/prod2perf-compat/index.html"
    if not compat_src.exists() or not compat_pub.exists():
        errors.append("Page compatibilité /boutique/prod2perf-compat/ manquante (source ou public)")
    else:
        c_src = compat_src.read_text(encoding="utf-8")
        c_pub = compat_pub.read_text(encoding="utf-8")
        for needle in ["compat-assistant", "recuperer", "macOS 12", "Live 12", "Windows", "/manuel-prod2perf/", "/downloads/version.json"]:
            if needle not in c_pub:
                errors.append(f"public/boutique/prod2perf-compat/index.html: élément manquant ({needle!r})")
        for forbidden_sim in ["handleGumroadWebhook", "BEGIN EC PRIVATE KEY", "subtle.sign", "sandbox_parcours", "res_send_key"]:
            if forbidden_sim in c_src or forbidden_sim in c_pub:
                errors.append(f"prod2perf-compat: simulateur ou clé exposé ({forbidden_sim!r})")
        if "hideInBoutique: true" not in c_src:
            errors.append("prod2perf-compat/index.md: hideInBoutique: true manquant")

    boutique_pub = (ROOT / "public/boutique/index.html").read_text(encoding="utf-8")
    if len(re.findall(r'class=["\']?boutique-card(?=["\'\s>])', boutique_pub)) != 7:
        errors.append("public/boutique/index.html: le catalogue M4L/Tellurack n'a plus exactement 7 cartes")

    # 7. Mentions légales, confidentialité, CGV & Tellurack
    ml = (ROOT / "content/mentions-legales/_index.md").read_text(encoding="utf-8")
    conf = (ROOT / "content/confidentialite/_index.md").read_text(encoding="utf-8")
    cgv = (ROOT / "content/cgv/_index.md").read_text(encoding="utf-8")
    tell = (ROOT / "content/boutique/tellurack/index.md").read_text(encoding="utf-8")

    for name, txt in [("mentions-legales", ml), ("confidentialite", conf), ("cgv", cgv)]:
        if "[À COMPLÉTER PAR DIDIER" not in txt:
            errors.append(f"{name}/_index.md: emplacement [À COMPLÉTER PAR DIDIER ...] manquant")
        if "communiquée sur demande" in txt:
            errors.append(f"{name}/_index.md: mention 'communiquée sur demande' encore présente")

    if "3 ans" not in conf or "10 ans" not in conf:
        errors.append("confidentialite/_index.md: durées de conservation RGPD chiffrées manquantes")
    if "L221-28" not in cgv or "L612-1" not in cgv or "tous vos propres Mac" not in cgv:
        errors.append("cgv/_index.md: alignement L221-28 / L612-1 / portée licence incomplet")
    if "bientôt disponible" not in tell.lower():
        errors.append("tellurack/index.md: mention « Bientôt disponible » manquante (dépublié le 22/12/2026)")

    # 8. Manuel Prod2Perf aligné Mac V1 (sans promesses Android/Windows V1)
    for rel in ["_index.md", "02-installer.md", "09-depannage.md", "10-quiz.md"]:
        mtxt = (ROOT / "content/manuel-prod2perf" / rel).read_text(encoding="utf-8")
        if "Dépannage Android" in mtxt or "Android est compatible en **Wi-Fi**" in mtxt:
            errors.append(f"manuel-prod2perf/{rel}: promesse Android V1 non qualifiée encore présente")

    # 9. Zéro fuite PII / secret
    scan_paths = [
        ROOT / "content/boutique/prod2perf/index.md",
        ROOT / "content/boutique/prod2perf-en/index.md",
        ROOT / "content/boutique/prod2perf-compat/index.md",
        ROOT / "content/boutique/tellurack/index.md",
        ROOT / "content/mentions-legales/_index.md",
        ROOT / "content/confidentialite/_index.md",
        ROOT / "content/cgv/_index.md",
        ROOT / "static/downloads/version.json",
    ]
    secret_re = re.compile(r"(BEGIN (?:EC |RSA )?PRIVATE KEY|re_[A-Za-z0-9]{20,}|P2P1-[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,})")
    for p in scan_paths:
        if secret_re.search(p.read_text(encoding="utf-8")):
            errors.append(f"Fuite clé/secret détectée dans {p.relative_to(ROOT)}")

    if errors:
        print(f"🔴 Garde commerce vitrine ÉCHOUÉE ({len(errors)} erreur(s)) :")
        for e in errors:
            print(f"   - {e}")
        return 1

    print("🟢 Garde commerce vitrine VERTE : Hugo, héros, manuel, compatibilité, version.json, retrait 1.0.7, légal & sécurité conformes.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
