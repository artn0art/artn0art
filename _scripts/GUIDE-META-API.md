# Guide rapide — Configurer l’API Meta Graph pour `ig-publish-grid.py`

> **Note importante sur la programmation** : l’API Instagram Graph (`instagram_content_publish`) publie immédiatement les posts (Meta ne propose pas de paramètre `scheduled_publish_time` natif sur Instagram).
> - Pour poster une **grille 3×3 complète d’un coup** (ordre `09 → 01`) : utilise `--publish --delay 12`.
> - Pour **espacer dans le temps** (ex. 1 tuile/jour) : appelle `--publish --only 09.jpg` via un `cron` / raccourci Mac, ou utilise Meta Business Suite si tu préfères programmer à la main.

## 1. Prérequis côté Meta (10 min, 1 seule fois)
1. Passe ton compte Instagram en **Compte Professionnel** (Créateur ou Entreprise) et **lie-le à une Page Facebook** (dans *Instagram → Paramètres → Centre de comptes* ou *Meta Business Suite*).
2. Ouvre **[developers.facebook.com](https://developers.facebook.com)** → **Mes apps → Créer une app** → type **Autre / Entreprise** → ajoute le produit **Instagram** (API Graph).
3. Ouvre **Outils → Graph API Explorer**, sélectionne ton app, clique **Générer un jeton d’accès** avec les permissions :
   - `instagram_basic`
   - `instagram_content_publish`
   - `pages_show_list`
   - `pages_read_engagement`
4. Convertis ce jeton court (1 h) en **jeton longue durée (60 jours)** dans *Outils → Débogueur de jetons d’accès → Étendre le jeton*.

## 2. Enregistrer le jeton localement (jamais dans Git !)
Crée le fichier `~/.prod2live/meta-ig.env` :
```bash
mkdir -p ~/.prod2live
cat > ~/.prod2live/meta-ig.env <<'EOF'
IG_ACCESS_TOKEN="TON_JETON_LONGUE_DUREE_META"
IG_USER_ID=""
EOF
chmod 600 ~/.prod2live/meta-ig.env
```

Trouve automatiquement ton `IG_USER_ID` :
```bash
python3 /Users/artnoart/Code/_projets/artn0art/_scripts/ig-publish-grid.py --check-token
```
Puis colle l’ID affiché dans `IG_USER_ID="..."` dans `~/.prod2live/meta-ig.env`.

## 3. Publier une grille 3×3
1. Copie tes 9 tuiles dans `artn0art/static/ig-staging/<campagne>/` et pousse sur GitHub Pages (Meta exige une URL `https://` publique).
2. Vérifie à blanc :
```bash
python3 /Users/artnoart/Code/_projets/artn0art/_scripts/ig-publish-grid.py \
  /Users/artnoart/Code/_projets/artn0art/_produits/able2play/insta-grille/naug-13-janvier \
  --base-url https://artn0art.com/ig-staging/naug-13-janvier
```
3. Publie réellement (ordre `09 → 01`) :
```bash
python3 /Users/artnoart/Code/_projets/artn0art/_scripts/ig-publish-grid.py \
  /Users/artnoart/Code/_projets/artn0art/_produits/able2play/insta-grille/naug-13-janvier \
  --base-url https://artn0art.com/ig-staging/naug-13-janvier \
  --publish --delay 12
```
