# Tellurack — Démarrage rapide Live 13

> **3 presets prêts à jouer** · **1 contrôleur Max for Live natif** · **3 bandes indépendantes (`L` · `M` · `H`)**

---

## 1. Les 3 presets inclus

| Preset | Caractère | Usage rapide |
| --- | --- | --- |
| **Tellurack Monstrueux** | Sub massif + médium saturé très présent | Techno, Bass Music, drops frontaux |
| **Tellurack Mystique** | Texture large, médium/aigu évolutif, sub posé | Deep, UK Bass, ambiances sombres |
| **Tellurack Mythique** | Basse organique, attaque ciselée, équilibre polyvalent | Live set, Electro, Breaks, Melodic |

---

## 2. Prise en main en 4 gestes (Live 13)

### Geste 1 — Isoler et régler les coupures
1. Charge l'un des 3 presets sur une piste MIDI et joue entre **D1 et A1**.
2. Sur **`in-multiband-ctrl`**, clique **`S`** sous **`L`**, **`M`** ou **`H`** pour écouter chaque bande seule.
3. Glisse les 2 lignes cyan dans le graphe (ou tourne **`L/M`** et **`M/H`**) :
   - `L/M` autour de **110–140 Hz** (tout ce qui est dessous reste mono et propre).
   - `M/H` autour de **1,4–2,2 kHz** (sépare le corps saturé de l'air/attaque).

### Geste 2 — Ouvrir et modifier une bande en 1 clic
- Clique **`H`**, **`M`** ou **`L`** sur la **colonne droite** de `in-multiband-ctrl` : Live ouvre directement la chaîne correspondante dans `h-in-multiband`.
- Dans Live 13, appuie sur **`+`** pour ajouter un effet dans la chaîne (`Roar` sur `M`, `Looplet` / `Hybrid Reverb` sur `H`), et navigue les presets avec **`⌥` + flèches haut/bas**.

### Geste 3 — Sculpter en XY et capturer sans enregistrer (`N`)
- Glisse les pastilles **`L`**, **`M`**, **`H`** dans le graphe (Haut/Bas = Volume en dB, Gauche/Droite = Crossover).
- **Double-clic** sur une pastille = retour immédiat à **`0.0 dB`**.
- **Astuce Live 13** : bouge la pastille **`M`** pendant que la boucle tourne, puis appuie sur **Capture (`N`)** → Live transforme ton geste en automation propre sans avoir armé l'enregistrement.

### Geste 4 — Frappe & Plafond (Live 13 Suite)
- En sortie du rack, ajuste **Transient Shaper** (Attack / Sustain) puis **Clipper** (active **Delta** pour n'entendre que les pics rabotés, puis coupe Delta).

---

## 3. Dépannage rapide

- **Le contrôleur ne pilote pas les filtres** → clique **`LINK`** en haut à droite du graphe.
- **Push 2 / Push 3** → les 2 banques (`LM_Freq`, `MH_Freq`, `Filter`, `Low/Mid/High Vol`, `Pan`, `On`, `Solo`, `Link`) sont mappées automatiquement.
- **Recettes avancées** → voir `Guide/GESTES.md` (808 Body & Bite · Reese parlante · UK Bass).
