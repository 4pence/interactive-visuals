# interactive-visuals

Des visuels interactifs créés avec Figma ou d'autres outils, publiés sous forme de pages web.

| Visuel | Page |
| --- | --- |
| Le TGBT, de l'intérieur | [`visuels/tgbt.html`](visuels/tgbt.html) |
| Le moteur diesel, de l'intérieur | [`visuels/moteur-diesel.html`](visuels/moteur-diesel.html) |

## Organisation

- `index.html` : page d'accueil, avec un lien vers chaque visuel
- `visuels/` : les pages HTML publiées, une par visuel
- `sources/` : les projets exportés de Figma Make, pour les modifier plus tard
- `outils/convertir.sh` : transforme un projet Figma Make en page HTML

## Ajouter un visuel

**Export Figma Make (.zip)** : décompresser dans `sources/mon-visuel/`, puis lancer :

```bash
./outils/convertir.sh mon-visuel
```

**Page HTML déjà prête** : la déposer dans `visuels/`.

Dans les deux cas, ajouter ensuite le visuel à la liste de `index.html`.

## Publier avec GitHub Pages

Dans le dépôt : **Settings → Pages → Deploy from a branch**, branche `main`, dossier `/ (root)`.
Les pages sont alors en ligne à `https://4pence.github.io/interactive-visuals/`.

Les polices viennent de Google Fonts : sans connexion, une police système les remplace.
