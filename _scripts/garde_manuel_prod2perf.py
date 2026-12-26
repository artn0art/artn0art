#!/usr/bin/env python3
"""Garde automatisée du Manuel pédagogique Prod2Perf (/manuel-prod2perf/).

Vérifie :
1. Présence des 20 pages Markdown (accueil + 10 chapitres + 9 fiches modules).
2. Note aux musiciens, fil conducteur éditorial et 3 portes d'entrée sur l'accueil.
3. Structure pédagogique de chaque fiche module (image existante, options avancées, exercice, quiz).
4. Existence de toutes les images référencées dans static/.
5. Build Hugo propre + existence de toutes les pages HTML générées + intégrité des liens internes.
6. Ancien manuel en ligne : premier geste 1.0.8 présent, vente toujours suspendue, pas de lien d’achat Gumroad.
"""
from __future__ import annotations

import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content" / "manuel-prod2perf"
PUBLIC = ROOT / "public" / "manuel-prod2perf"
STATIC = ROOT / "static"

EXPECTED_CHAPTERS = [
    "_index.md",
    "01-philosophie.md",
    "02-installer.md",
    "03-gestes.md",
    "04-premier-morceau.md",
    "05-modules/_index.md",
    "06-interactions.md",
    "07-scene.md",
    "08-personnaliser.md",
    "09-depannage.md",
    "10-quiz.md",
]

EXPECTED_MODULES = [
    "05-modules/clips.md",
    "05-modules/arrange.md",
    "05-modules/mixer.md",
    "05-modules/device.md",
    "05-modules/browser.md",
    "05-modules/keys.md",
    "05-modules/xy.md",
    "05-modules/studio.md",
    "05-modules/prompteur.md",
]


def main() -> int:
    errors: list[str] = []

    # 1. Présence des 20 fichiers source
    all_expected = EXPECTED_CHAPTERS + EXPECTED_MODULES
    for rel in all_expected:
        p = CONTENT / rel
        if not p.exists():
            errors.append(f"Fichier manquant : content/manuel-prod2perf/{rel}")

    if errors:
        for e in errors:
            print(f"❌ {e}")
        return 1

    # 2. Accueil : Note aux musiciens, fil conducteur, 3 portes
    home_txt = (CONTENT / "_index.md").read_text(encoding="utf-8")
    for needle in [
        "Avant de commencer…",
        "Didier — artn0art",
        "La liberté de faire simple, même lorsque l’on maîtrise un outil puissant.",
        "Je découvre",
        "J’apprends",
        "Je recherche",
    ]:
        if needle not in home_txt:
            errors.append(f"Texte fondateur absent sur l'accueil : {needle!r}")

    # 3. Structure de chaque fiche module
    for rel in EXPECTED_MODULES:
        txt = (CONTENT / rel).read_text(encoding="utf-8")
        if "p2p-exercise" not in txt:
            errors.append(f"Exercice musical manquant dans {rel}")
        if "p2p-quiz" not in txt:
            errors.append(f"Quiz ludique manquant dans {rel}")
        if "p2p-details" not in txt:
            errors.append(f"Options avancées repliables manquantes dans {rel}")
        if "/images/prod2perf-manuel/" not in txt:
            errors.append(f"Illustration manquante dans {rel}")

    # 3b. Vérification des indices Chromatic (◈) et de l'atelier Jouer à l'oreille
    if "chromatic-keys" not in (CONTENT / "05-modules/keys.md").read_text(encoding="utf-8"):
        errors.append("Indice Chromatic manquant dans 05-modules/keys.md")
    dev_txt = (CONTENT / "05-modules/device.md").read_text(encoding="utf-8")
    if "chromatic-osc" not in dev_txt or "chromatic-fx" not in dev_txt:
        errors.append("Indices Chromatic (osc/fx) manquants dans 05-modules/device.md")
    quiz_txt = (CONTENT / "10-quiz.md").read_text(encoding="utf-8")
    if "p2p-ear-lab" not in quiz_txt or "quiz-chromatic" not in quiz_txt:
        errors.append("Atelier Jouer à l'oreille ou quiz Chromatic manquant dans 10-quiz.md")

    # 4. Vérification de toutes les images référencées
    img_count = 0
    for md in CONTENT.rglob("*.md"):
        txt = md.read_text(encoding="utf-8")
        for src in re.findall(r'src="(/images/[^"]+)"', txt):
            img_count += 1
            disk = STATIC / src.lstrip("/")
            if not disk.exists():
                errors.append(f"Image introuvable ({md.name}) : {src}")

    # 5. Build Hugo
    res = subprocess.run(["hugo", "--quiet"], cwd=str(ROOT), capture_output=True, text=True)
    if res.returncode != 0:
        errors.append(f"Échec hugo build : {res.stderr.strip() or res.stdout.strip()}")
    else:
        html_files = list(PUBLIC.rglob("index.html"))
        if len(html_files) < 20:
            errors.append(f"Trop peu de pages générées : {len(html_files)} < 20")

        # Vérifier tous les liens internes /manuel-prod2perf/... et les 10 chapitres en sidebar
        checked_links = 0
        for html in html_files:
            body = html.read_text(encoding="utf-8")
            nav_count = body.count('class="p2p-nav__num"')
            if nav_count != 10:
                errors.append(f"Sommaire incomplet dans {html.relative_to(ROOT)} : {nav_count}/10 chapitres")
            for href in re.findall(r'href="(/manuel-prod2perf/[^"#?]*)"', body):
                checked_links += 1
                sub = href[len("/manuel-prod2perf/"):].strip("/")
                if not sub:
                    target = PUBLIC / "index.html"
                elif pathlib.Path(sub).suffix:
                    target = PUBLIC / sub
                else:
                    target = PUBLIC / sub / "index.html"
                if not target.exists():
                    errors.append(f"Lien interne cassé dans {html.relative_to(ROOT)} : {href}")

    # 6. L’ancien manuel reste publiable : premier geste aligné, vente suspendue.
    old_manual = (ROOT / "content/boutique/prod2perf-manuel/index.md").read_text(encoding="utf-8")
    for needed in (
        "Premier geste, sur le Mac",
        "Live d’essai peut jouer, mais ne peut pas enregistrer",
        "pas encore en vente",
    ):
        if needed not in old_manual:
            errors.append(f"ancien manuel en ligne incomplet : manque « {needed} »")
    if "gumroad.com/l/prod2perf" in old_manual.lower():
        errors.append("ancien manuel en ligne : lien d’achat Gumroad revenu alors que la vente est suspendue")
    if "Enregistre ton Set en cours avant de l’ouvrir" in old_manual:
        errors.append("ancien manuel en ligne : demande encore d’enregistrer avant la leçon")

    if errors:
        print(f"❌ Garde manuel Prod2Perf ÉCHOUÉE ({len(errors)} erreur(s)) :")
        for e in errors:
            print(f"   - {e}")
        return 1

    print(
        f"✅ Garde manuel Prod2Perf VERTE : {len(all_expected)} pages source, "
        f"{len(EXPECTED_MODULES)}/9 fiches modules complètes, {img_count} images vérifiées, "
        f"build Hugo OK, ancien manuel en ligne aligné."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
