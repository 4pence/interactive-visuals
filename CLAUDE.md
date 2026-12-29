# Consignes du dépôt

Ce dépôt publie des visuels pédagogiques interactifs, en français. La personne qui les demande débute sur GitHub : lui répondre en français, sans jargon, avec des liens directs.

Une demande courte suffit, par exemple « Crée un visuel sur la pompe à chaleur air-eau, pour des débutants ». Tout ce qui suit s'applique alors par défaut. **Si la demande dit autre chose, c'est elle qui l'emporte.**

## Repères

- `index.html` : accueil du site, une carte par visuel.
- `visuels/` : les pages publiées, une par visuel.
- `sources/` et `outils/convertir.sh` : réservés aux exports Figma Make. Ne pas s'en servir pour un visuel créé directement en HTML.
- Site en ligne : https://4pence.github.io/interactive-visuals/. Il se met à jour après une fusion dans `main`.

**Référence de qualité :** `visuels/moteur-diesel.html`. S'en inspirer pour le niveau de détail, les fonctions et la finition. Ne pas recopier son style ni ses couleurs : chaque visuel tire les siens de son sujet.

## 1. Cadrer le sujet

Avant de dessiner, fixer :

- **l'idée principale** à comprendre à la fin. Elle décide de l'animation ;
- **le public**, débutant si rien n'est précisé ;
- **le cas représenté** : un type, un modèle ou une époque, jamais un mélange non signalé.

Commencer sans poser de questions si un choix raisonnable existe, puis résumer ces choix à la livraison. Demander seulement si deux lectures du sujet mèneraient à des visuels vraiment différents.

## 2. Exactitude

C'est la priorité, avant l'esthétique.

- Vérifier dans des sources fiables les chiffres, dates, normes et consignes de sécurité. Préférer les organismes officiels, les fabricants, les normes et les publications scientifiques.
- Ne jamais inventer une valeur, une référence ou une source. Sans confirmation, donner un ordre de grandeur annoncé comme tel, ou ne pas donner de chiffre.
- Une valeur qui dépend du modèle, du pays ou de l'époque doit le dire.
- Vérifier aussi **le dessin et l'animation** : sens de circulation, ordre des étapes, rapports de vitesse, positions, éléments qui se traversent. Une animation fausse est une erreur de contenu.
- Si l'animation affiche des valeurs calculées, vérifier qu'elles sont plausibles et préciser qu'il s'agit d'un modèle simplifié.
- Terminer la page par une section « Limites et points à vérifier » : simplifications, valeurs incertaines, variantes. Y citer en texte les sources utilisées. (`moteur-diesel.html` a cette section, mais sans la liste des sources.)
- Santé, électricité, pression, produits dangereux : ajouter les mises en garde utiles et préciser que la page ne remplace pas un professionnel ou la documentation officielle.

## 3. Contenu attendu

**Dessin**
- Grand dessin SVG détaillé, avec volume et ombres.
- Deux à quatre vues, choisies parce qu'elles montrent chacune autre chose (coupe, face, éclatée, circuit, plan, chronologie…).
- Repères numérotés et cliquables, avec le même numéro dans toutes les vues. Les pièces elles-mêmes sont cliquables aussi.
- L'élément sélectionné est mis en valeur dans le dessin, pas seulement dans la fiche.

**Animation**
- Elle montre ce qui circule, bouge ou change, et sert l'idée principale.
- Lecture, pause et réglage de la vitesse ; un curseur ou des étapes si le phénomène a un déroulé.
- Elle ne démarre pas seule si le système demande moins d'animations (`prefers-reduced-motion`).

**Fiches et répertoire**
- Une fiche par élément : rôle, caractéristiques, point de vigilance. Adapter ces rubriques au sujet (pour l'histoire : fonction, époque, idée reçue).
- Répertoire de tous les éléments, avec recherche insensible aux accents et filtres par famille.
- Chaque élément du répertoire est visible dans au moins une vue.

**Textes**
- En français correct et accentué, phrases courtes, termes techniques expliqués.

## 4. Règles techniques

- Un seul fichier : `visuels/nom-du-visuel.html`, en minuscules, sans accent, avec des tirets.
- Il fonctionne sans connexion : aucune requête réseau. Styles, scripts, images et polices sont dans le fichier. (`tgbt.html` charge ses polices en ligne : ne pas l'imiter sur ce point.)
- N'intégrer que des polices et des images dont la licence le permet, et l'indiquer dans un commentaire.
- Lisible du téléphone (340 px) au grand écran, en thème clair et sombre, sans défilement horizontal de la page.
- Textes d'au moins 13 px à l'écran, y compris dans le dessin. Sur petit écran, garder les numéros et retirer les noms plutôt que de les réduire.
- Utilisable au clavier, avec un focus visible et des libellés pour les lecteurs d'écran.
- Ajouter le visuel à la liste de `index.html` **et** au tableau de `README.md`.
- Ne pas modifier les autres visuels sans demande.

## 5. Vérifier avant de livrer

Tester le fichier final avec Playwright, réseau coupé, à 1360, 768, 390 et 340 px de large. Garder scripts et captures hors du dépôt.

- [ ] Chaque repère de chaque vue ouvre la bonne fiche et met en valeur le bon élément.
- [ ] Chaque commande fonctionne : vues, lecture, pause, vitesse, curseurs, zoom, recherche, filtres, « aucun résultat ».
- [ ] La navigation au clavier fonctionne.
- [ ] Aucune erreur JavaScript, aucune requête réseau.
- [ ] Aucun texte coupé ou trop petit, aucun chevauchement, aucun trait mal placé.
- [ ] Les captures de **toutes** les vues ont été regardées, sur ordinateur et mobile, en clair et en sombre, à plusieurs moments de l'animation.
- [ ] La carte de `index.html` ouvre bien le visuel.

Corriger, puis refaire les contrôles concernés. Un test automatique ne remplace pas le regard sur les captures. Dire franchement ce qui n'a pas pu être testé.

## 6. Livrer

Demander un nouveau visuel ou la modification d'un visuel vaut demande de pull request.

1. Travailler sur une branche, jamais directement sur `main`. Si la pull request précédente est fusionnée, repartir du dernier `main`.
2. Pousser la branche et ouvrir une pull request vers `main`. **Ne jamais la fusionner.**
3. Envoyer le fichier HTML dans la conversation.
4. Conclure par un résumé court : choix faits, contrôles effectués, points incertains et sources. Donner le lien de la pull request et l'adresse du visuel, en précisant qu'elle ne marchera qu'après la fusion.
