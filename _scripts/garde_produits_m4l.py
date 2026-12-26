#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""garde_produits_m4l.py — Garde automatisée des livrables Max for Live & Tellurack (artn0art).

Vérifie en lecture seule :
1. Intégrité ZIP (testzip, zéro .DS_Store / __MACOSX).
2. Alignement SHA-256 exact entre chaque dossier source et son archive ZIP.
3. Validité binaire + JSON des .amxd, présence de toutes les dépendances js / node.script dans le ZIP.
4. Cohérence entre le type binaire .amxd (mmmm = MIDI Effect, aaaa = Audio Effect) et LISEZMOI.md.
5. Validité gzip/XML des .adg (Tellurack).
6. Absence de chemins absolus /Users/ dans les scripts, HTML, CSS et guides.
7. Présence et statut publié (draft != true) des fiches boutique Hugo correspondantes.

Usage :
    /usr/bin/python3 _scripts/garde_produits_m4l.py
    /usr/bin/python3 _scripts/garde_produits_m4l.py --json
"""
from __future__ import annotations

import argparse
import gzip
import hashlib
import json
import os
import re
import sys
import zipfile
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
PROD = ROOT / "_produits"
BOUTIQUE = ROOT / "content" / "boutique"

PRODUITS_M4L = [
    {
        "slug": "smooth-automator-pro",
        "src": PROD / "max-for-live" / "smooth-automator-pro",
        "zip": PROD / "max-for-live" / "smooth-automator-pro-v1.zip",
        "prefix": "smooth-automator-pro",
        "exclude": (),
        "boutique": BOUTIQUE / "smooth-automator-pro" / "index.md",
    },
    {
        "slug": "mastering-check",
        "src": PROD / "max-for-live" / "mastering-check",
        "zip": PROD / "max-for-live" / "mastering-check-v1.zip",
        "prefix": "mastering-check",
        "exclude": (),
        "boutique": BOUTIQUE / "mastering-check" / "index.md",
    },
    {
        "slug": "joker",
        "src": PROD / "max-for-live" / "joker",
        "zip": PROD / "max-for-live" / "joker-v1.zip",
        "prefix": "joker",
        "exclude": (),
        "boutique": BOUTIQUE / "joker" / "index.md",
    },
    {
        "slug": "chant-companion",
        "src": PROD / "max-for-live" / "chant-companion",
        "zip": PROD / "max-for-live" / "chant-companion-v1.zip",
        "prefix": "chant-companion",
        "exclude": (),
        "boutique": BOUTIQUE / "chant-companion" / "index.md",
    },
    {
        "slug": "push3-harmonic-companion",
        "src": PROD / "max-for-live" / "push3-harmonic-companion",
        "zip": PROD / "max-for-live" / "push3-harmonic-companion-v1.zip",
        "prefix": "push3-harmonic-companion",
        "exclude": (),
        "boutique": BOUTIQUE / "push3-harmonic-companion" / "index.md",
    },
    {
        "slug": "push3-finger-drumming",
        "src": PROD / "max-for-live" / "push3-finger-drumming",
        "zip": PROD / "max-for-live" / "push3-finger-drumming-v1.zip",
        "prefix": "push3-finger-drumming",
        "exclude": (),
        "boutique": BOUTIQUE / "push3-finger-drumming" / "index.md",
    },
    {
        "slug": "tellurack",
        "src": PROD / "tellurack",
        "zip": PROD / "tellurack-ableton-live.zip",
        "prefix": "tellurack",
        "exclude": ("GUMROAD.md",),
        "boutique": BOUTIQUE / "tellurack" / "index.md",
    },
]


def _sha256_bytes(b: bytes) -> str:
    return hashlib.sha256(b).hexdigest()


def _verifier_amxd(data: bytes, zip_basenames: set[str], lisezmoi: str) -> list[str]:
    errs: list[str] = []
    if len(data) < 32 or data[:4] != b"ampf":
        return ["En-tête .amxd invalide (magic != ampf)"]
    kind = data[8:12].decode("latin1", "replace")
    idx = data.find(b"ptch")
    if idx == -1:
        return ["Bloc ptch introuvable dans .amxd"]
    ptch_len = int.from_bytes(data[idx + 4 : idx + 8], "little")
    raw_json = data[idx + 8 : idx + 8 + ptch_len].rstrip(b"\x00")
    try:
        j = json.loads(raw_json.decode("utf-8", "replace"))
    except Exception as exc:
        return [f"JSON interne .amxd invalide : {exc}"]

    for b in j.get("patcher", {}).get("boxes", []):
        txt = (b.get("box") or {}).get("text", "")
        m = re.match(r"^(?:js|node\.script)\s+([^\s@]+)", txt.strip())
        if m:
            dep = m.group(1)
            if dep not in zip_basenames:
                errs.append(f"Dépendance Max manquante dans le ZIP : {dep}")

    if kind == "mmmm" and "Max Audio Effect" in lisezmoi and "Max MIDI Effect" not in lisezmoi:
        errs.append("Type .amxd = mmmm (MIDI Effect) mais LISEZMOI indique Max Audio Effect")
    if kind == "aaaa" and "Max MIDI Effect" in lisezmoi and "Max Audio Effect" not in lisezmoi:
        errs.append("Type .amxd = aaaa (Audio Effect) mais LISEZMOI indique Max MIDI Effect")
    return errs


def verifier_produit(spec: dict[str, Any]) -> dict[str, Any]:
    slug = spec["slug"]
    src: Path = spec["src"]
    zp: Path = spec["zip"]
    prefix: str = spec["prefix"]
    exclude: set[str] = set(spec["exclude"])
    errs: list[str] = []

    if not src.is_dir():
        errs.append(f"Dossier source introuvable : {src}")
    if not zp.is_file():
        errs.append(f"Archive ZIP introuvable : {zp}")

    zip_sha = ""
    nb_fichiers = 0
    if src.is_dir() and zp.is_file():
        zip_sha = _sha256_bytes(zp.read_bytes())[:12]
        src_map: dict[str, str] = {}
        for root, dirs, files in os.walk(src):
            dirs[:] = [d for d in dirs if not d.startswith(".") and d != "__MACOSX"]
            for fn in files:
                if fn.startswith(".") or fn.endswith("~") or fn in exclude:
                    continue
                fp = Path(root) / fn
                rel = f"{prefix}/{fp.relative_to(src).as_posix()}"
                src_map[rel] = _sha256_bytes(fp.read_bytes())

        zip_map: dict[str, str] = {}
        with zipfile.ZipFile(zp, "r") as z:
            bad = z.testzip()
            if bad is not None:
                errs.append(f"Archive corrompue sur {bad}")
            names = [n for n in z.namelist() if not n.endswith("/")]
            nb_fichiers = len(names)
            for n in names:
                if "__MACOSX" in n or n.endswith(".DS_Store") or n.endswith("~"):
                    errs.append(f"Fichier parasite dans le ZIP : {n}")
                zip_map[n] = _sha256_bytes(z.read(n))

            if src_map != zip_map:
                only_src = sorted(set(src_map) - set(zip_map))
                only_zip = sorted(set(zip_map) - set(src_map))
                diff_sha = sorted(k for k in set(src_map) & set(zip_map) if src_map[k] != zip_map[k])
                if only_src:
                    errs.append(f"Absents du ZIP : {', '.join(only_src)}")
                if only_zip:
                    errs.append(f"En trop dans le ZIP : {', '.join(only_zip)}")
                if diff_sha:
                    errs.append(f"SHA désynchronisé source↔ZIP : {', '.join(diff_sha)}")

            basenames = {Path(n).name for n in names}
            if "LICENCE.txt" not in basenames:
                errs.append("LICENCE.txt absent du ZIP")
            if "LISEZMOI.md" not in basenames:
                errs.append("LISEZMOI.md absent du ZIP")

            lisezmoi_txt = ""
            for n in names:
                if Path(n).name == "LISEZMOI.md":
                    lisezmoi_txt = z.read(n).decode("utf-8", "replace")
                    break

            for n in names:
                raw = z.read(n)
                if n.endswith(".amxd"):
                    errs.extend(_verifier_amxd(raw, basenames, lisezmoi_txt))
                elif n.endswith(".adg"):
                    try:
                        xml = gzip.decompress(raw).decode("utf-8", "replace")
                        if "<Ableton" not in xml:
                            errs.append(f".adg sans racine <Ableton> : {n}")
                    except Exception as exc:
                        errs.append(f".adg illisible ({n}) : {exc}")
                elif n.endswith((".js", ".html", ".css", ".md", ".txt")):
                    txt = raw.decode("utf-8", "replace")
                    if "/Users/" in txt:
                        errs.append(f"Chemin absolu /Users/ trouvé dans {n}")

    boutique_md: Path = spec["boutique"]
    if not boutique_md.is_file():
        errs.append(f"Fiche boutique absente : {boutique_md}")
    else:
        btxt = boutique_md.read_text(encoding="utf-8")
        if re.search(r"^draft\s*[:=]\s*true\b", btxt, re.M):
            errs.append(f"Fiche boutique en draft=true : {boutique_md.name}")
        if "artn0art.gumroad.com/l/" not in btxt and "bientôt disponible" not in btxt.lower():
            errs.append(f"Lien Gumroad absent de la fiche boutique : {boutique_md}")

    return {
        "slug": slug,
        "ok": len(errs) == 0,
        "zip_sha": zip_sha,
        "zip_bytes": zp.stat().st_size if zp.is_file() else 0,
        "nb_fichiers": nb_fichiers,
        "erreurs": errs,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Garde produits Max for Live & Tellurack")
    ap.add_argument("--json", action="store_true", help="Sortie JSON")
    args = ap.parse_args()

    resultats = [verifier_produit(s) for s in PRODUITS_M4L]
    nb_ok = sum(1 for r in resultats if r["ok"])
    nb_tot = len(resultats)

    if args.json:
        print(json.dumps({"ok": nb_ok == nb_tot, "prets": nb_ok, "total": nb_tot, "produits": resultats}, ensure_ascii=False, indent=2))
    else:
        for r in resultats:
            ico = "🟢" if r["ok"] else "🔴"
            print(f"{ico} {r['slug']:<26} {r['nb_fichiers']:>2} fichiers · {r['zip_bytes']:>6} o · sha={r['zip_sha']}")
            for e in r["erreurs"]:
                print(f"     ❌ {e}")
        print(f"\nBilan garde M4L/Tellurack : {nb_ok}/{nb_tot} verts")
    return 0 if nb_ok == nb_tot else 1


if __name__ == "__main__":
    raise SystemExit(main())
