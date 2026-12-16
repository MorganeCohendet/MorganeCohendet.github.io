# Notes pour Claude — portfolio de Morgane Cohendet

Directrice artistique · Webdesigner · Illustratrice
Site : https://morganecohendet.github.io

Site statique en HTML / CSS / JavaScript, sans dépendance ni étape de build.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page d'accueil (grille bento, à la une, disciplines, index, parcours, contact) |
| `projet.html` | Gabarit unique des pages projet : `projet.html?p=<slug>` |
| `js/projects.js` | **Tous les projets** : textes, années, galeries, palettes. C'est le fichier à modifier. |
| `js/main.js` | Interactions de l'accueil |
| `js/project.js` | Remplit la page projet à partir de `projects.js` |
| `css/style.css` | Tous les styles (couleur d'accent : `--accent` en haut du fichier) |
| `assets/img/` | Visuels ; un dossier par projet pour les galeries |

## Ajouter un projet

1. Déposer les images dans `assets/img/<slug>/` (JPG, 1600 px de large max).
2. Ajouter une entrée dans `js/projects.js` en copiant un projet existant.
3. L'ordre du tableau donne l'ordre de l'index et du « projet suivant ».

## Voir le site en local

```bash
python3 -m http.server 5173
```
puis ouvrir http://localhost:5173

## Règles éditoriales
- Site uniquement en français.
- Contact public : email et LinkedIn seulement (pas d'adresse, téléphone ni date de naissance).
- Les projets d'école sont présentés comme les autres, sans mention « scolaire », mais sans jamais affirmer qu'une vraie marque (WWF, Freitag, Slate…) a commandé le travail.
- Accent : orange vif `#FF5A1F`. Système visuel : cercles et pilules issus du monogramme « mc. ».
