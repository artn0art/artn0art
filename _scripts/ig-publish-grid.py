#!/usr/bin/env python3
"""
ig-publish-grid.py — Publication automatisée d'une grille 3x3 Instagram via l'API Meta Graph (v21.0).
Zéro dépendance externe (stdlib Python 3 uniquement).

Lit :
  - <dossier>/tiles-1080/09.jpg ... 01.jpg
  - <dossier>/CAPTIONS*.md (format "## N → fichier XX.jpg" suivi d'un bloc ```...```)

Prérequis :
  1. Compte Instagram Pro (Créateur ou Entreprise) lié à une Page Facebook.
  2. Variables d'environnement (ou fichier ~/.prod2live/meta-ig.env) :
       IG_ACCESS_TOKEN="EAAG..."
       IG_USER_ID="178414..."   (optionnel si --check-token est utilisé pour le découvrir)
  3. Images accessibles en HTTPS public (ex: copiées dans artn0art/static/ig-staging/<nom>/ et poussées).

Exemples :
  # 1. Aperçu à blanc (aucune publication)
  python3 _scripts/ig-publish-grid.py _produits/able2play/insta-grille/naug-13-janvier --base-url https://artn0art.com/ig-staging/naug-13-janvier

  # 2. Vérifier le token et trouver son IG_USER_ID automatiquement
  python3 _scripts/ig-publish-grid.py --check-token

  # 3. Publier la grille complète (ordre 09 -> 01, 12s entre chaque post)
  python3 _scripts/ig-publish-grid.py _produits/able2play/insta-grille/naug-13-janvier --base-url https://artn0art.com/ig-staging/naug-13-janvier --publish --delay 12

  # 4. Publier 1 seule tuile (utile avec cron/launchd pour programmer 1 post/jour)
  python3 _scripts/ig-publish-grid.py _produits/able2play/insta-grille/naug-13-janvier --base-url https://artn0art.com/ig-staging/naug-13-janvier --publish --only 09.jpg
"""

import argparse
import json
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

GRAPH_VERSION = "v21.0"
GRAPH_BASE = f"https://graph.facebook.com/{GRAPH_VERSION}"


def load_env_file():
    env_path = pathlib.Path.home() / ".prod2perf" / "meta-ig.env"
    if not env_path.exists():
        env_path = pathlib.Path.home() / ".prod2live" / "meta-ig.env"
    if not env_path.exists():
        return
    for raw in env_path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k = k.strip()
        v = v.strip().strip('"').strip("'")
        if k and k not in os.environ:
            os.environ[k] = v


def graph_request(method: str, path: str, params: dict) -> dict:
    url = f"{GRAPH_BASE}/{path.lstrip('/')}"
    if method == "GET":
        qs = urllib.parse.urlencode(params)
        req = urllib.request.Request(f"{url}?{qs}", method="GET")
    else:
        data = urllib.parse.urlencode(params).encode("utf-8")
        req = urllib.request.Request(url, data=data, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Meta API HTTP {e.code}: {body}") from e


def check_token():
    token = os.environ.get("IG_ACCESS_TOKEN", "").strip()
    if not token:
        print("❌ Variable IG_ACCESS_TOKEN manquante (export IG_ACCESS_TOKEN=... ou ~/.prod2live/meta-ig.env)")
        sys.exit(1)
    print("🔎 Vérification du token Meta Graph…")
    pages = graph_request(
        "GET",
        "me/accounts",
        {"fields": "id,name,instagram_business_account{id,username,name}", "access_token": token},
    )
    items = pages.get("data", [])
    if not items:
        print("⚠️ Aucune Page Facebook trouvée pour ce token (vérifie la permission pages_show_list).")
        sys.exit(1)
    found = 0
    for p in items:
        ig = p.get("instagram_business_account")
        if ig:
            found += 1
            print(f"  ✅ Page: {p.get('name')} -> Instagram @{ig.get('username')} | IG_USER_ID={ig.get('id')}")
        else:
            print(f"  • Page: {p.get('name')} (pas de compte Instagram Pro lié)")
    if not found:
        print("❌ Aucun compte Instagram Pro lié trouvé. Lie ton compte IG Pro à une Page Facebook dans Meta Business Suite.")
        sys.exit(1)


def parse_captions_md(folder: pathlib.Path) -> list[dict]:
    md_files = sorted(folder.glob("CAPTIONS*.md"))
    if not md_files:
        raise FileNotFoundError(f"Aucun fichier CAPTIONS*.md trouvé dans {folder}")
    md_path = md_files[0]
    text = md_path.read_text(encoding="utf-8")

    # Format attendu : ## 1 → fichier 09.jpg \n ```\n...\n```
    pattern = re.compile(
        r"^##\s*(\d+)\s*(?:→|->|-)\s*fichier\s+([A-Za-z0-9_.-]+\.(?:jpg|jpeg|png))\s*$\s*```[^\n]*\n(.*?)\n```",
        re.MULTILINE | re.DOTALL,
    )
    posts = []
    for m in pattern.finditer(text):
        order = int(m.group(1))
        filename = m.group(2).strip()
        caption = m.group(3).strip()
        img_path = folder / "tiles-1080" / filename
        posts.append({
            "order": order,
            "filename": filename,
            "img_path": img_path,
            "exists": img_path.exists(),
            "caption": caption,
        })
    posts.sort(key=lambda x: x["order"])
    return posts


def wait_container_ready(creation_id: str, token: str, timeout_s: int = 60):
    t0 = time.time()
    while time.time() - t0 < timeout_s:
        st = graph_request("GET", creation_id, {"fields": "status_code,status", "access_token": token})
        code = st.get("status_code", "")
        if code == "FINISHED":
            return
        if code in ("ERROR", "EXPIRED"):
            raise RuntimeError(f"Conteneur {creation_id} en échec : {st}")
        time.sleep(2)
    raise RuntimeError(f"Timeout en attendant le conteneur {creation_id}")


def publish_one(ig_user_id: str, token: str, image_url: str, caption: str) -> str:
    # 1. Créer le conteneur média
    c = graph_request(
        "POST",
        f"{ig_user_id}/media",
        {"image_url": image_url, "caption": caption, "access_token": token},
    )
    creation_id = c.get("id")
    if not creation_id:
        raise RuntimeError(f"Création conteneur échouée : {c}")
    # 2. Attendre que Meta ait téléchargé et validé l'image
    wait_container_ready(creation_id, token)
    # 3. Publier
    pub = graph_request(
        "POST",
        f"{ig_user_id}/media_publish",
        {"creation_id": creation_id, "access_token": token},
    )
    return str(pub.get("id", ""))


def main():
    load_env_file()
    ap = argparse.ArgumentParser(description="Publie une grille 3x3 Instagram via Meta Graph API")
    ap.add_argument("folder", nargs="?", help="Dossier contenant tiles-1080/ et CAPTIONS*.md")
    ap.add_argument("--base-url", default="", help="URL HTTPS publique où sont hébergées les images (ex: https://artn0art.com/ig-staging/naug-13-janvier)")
    ap.add_argument("--check-token", action="store_true", help="Vérifie le token et affiche IG_USER_ID")
    ap.add_argument("--publish", action="store_true", help="Publie réellement sur Instagram (sinon dry-run)")
    ap.add_argument("--delay", type=int, default=12, help="Pause en secondes entre chaque post (défaut: 12s)")
    ap.add_argument("--only", default="", help="Ne traiter qu'un seul fichier (ex: 09.jpg)")
    args = ap.parse_args()

    if args.check_token:
        check_token()
        return

    if not args.folder:
        ap.error("Précise le dossier de grille (ou utilise --check-token).")

    folder = pathlib.Path(args.folder).resolve()
    posts = parse_captions_md(folder)
    if args.only:
        posts = [p for p in posts if p["filename"] == args.only]
    if not posts:
        print("❌ Aucun post trouvé dans CAPTIONS*.md.")
        sys.exit(1)

    base_url = args.base_url.rstrip("/")
    state_file = folder / ".ig-publish-state.json"
    done_map = {}
    if state_file.exists():
        try:
            done_map = json.loads(state_file.read_text(encoding="utf-8"))
        except Exception:
            done_map = {}

    mode_lbl = "🚀 PUBLICATION RÉELLE" if args.publish else "🧪 DRY-RUN (aucune publication)"
    print(f"=== {mode_lbl} — {len(posts)} post(s) dans {folder.name} ===")
    missing = [p["filename"] for p in posts if not p["exists"]]
    if missing:
        print(f"❌ Images manquantes dans tiles-1080/ : {missing}")
        sys.exit(1)

    for p in posts:
        img_url = f"{base_url}/{p['filename']}" if base_url else f"<BASE_URL>/{p['filename']}"
        already = done_map.get(p["filename"])
        first_line = p["caption"].splitlines()[0] if p["caption"] else ""
        status = f"déjà publié (id={already})" if already else "prêt"
        print(f"  [{p['order']}] {p['filename']} -> {img_url} | \"{first_line}\" [{status}]")

    if not args.publish:
        print("\n✅ Aperçu OK. Ajoute --base-url https://... --publish pour lancer la publication.")
        return

    token = os.environ.get("IG_ACCESS_TOKEN", "").strip()
    ig_user_id = os.environ.get("IG_USER_ID", "").strip()
    if not token or not ig_user_id or not base_url.startswith("https://"):
        print("\n❌ Pour --publish, il faut : IG_ACCESS_TOKEN, IG_USER_ID et --base-url https://...")
        sys.exit(1)

    for idx, p in enumerate(posts):
        if p["filename"] in done_map:
            print(f"⏭️  [{p['order']}] {p['filename']} déjà publié (id={done_map[p['filename']]}) — ignoré.")
            continue
        img_url = f"{base_url}/{p['filename']}"
        print(f"📤 [{p['order']}/{len(posts)}] Publication de {p['filename']}…")
        media_id = publish_one(ig_user_id, token, img_url, p["caption"])
        done_map[p["filename"]] = media_id
        state_file.write_text(json.dumps(done_map, indent=2), encoding="utf-8")
        print(f"   ✅ Publié ! media_id={media_id}")
        if idx + 1 < len(posts) and args.delay > 0:
            time.sleep(args.delay)

    print("\n🎉 Grille publiée avec succès !")


if __name__ == "__main__":
    main()
