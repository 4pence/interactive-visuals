# Consignes du dépôt

Ce dépôt publie des visuels pédagogiques interactifs, en français. La personne qui les demande débute sur GitHub : lui répondre en français, sans jargon, avec des liens directs.

Une demande courte suffit, par exemple « Crée un visuel sur la pompe à chaleur air-eau, pour des débutants ». Tout ce qui suit s'applique alors par défaut. **Si la demande dit autre chose, c'est elle qui l'emporte.**

## Repères

- `index.html` : accueil du site, une carte par visuel, rangée par catégorie.
- `visuels/` : les pages publiées, une par visuel.
- `sources/` et `outils/convertir.sh` : réservés aux exports Figma Make. Ne pas s'en servir pour un visuel créé directement en HTML. À l'inverse, `visuels/tgbt.html` est généré : modifier `sources/tgbt/`, puis lancer `./outils/convertir.sh tgbt`, jamais la page directement.
- Site en ligne : https://4pence.github.io/interactive-visuals/. Il se met à jour après une fusion dans `main`.

**Référence de qualité :** `visuels/moteur-diesel.html`. S'en inspirer pour le niveau de détail, les fonctions et la finition. Ne pas recopier son style ni ses couleurs : chaque visuel tire les siens de son sujet. Ne pas recopier non plus sa forme quand le sujet n'est pas un objet (voir la section 3).

## 1. Cadrer le sujet

Avant de dessiner, fixer :

- **l'idée principale** à comprendre à la fin. Elle décide de l'animation. Pour une notion abstraite ou historique, la formuler comme une question (« pourquoi une hausse des taux freine-t-elle l'inflation ? ») ;
- **le type de sujet**, qui décide de la forme du visuel (section 3) ;
- **le public**, débutant si rien n'est précisé ;
- **le cas représenté** : un type, un modèle ou une époque, jamais un mélange non signalé. Pour l'économie ou l'histoire : un pays, une période, un modèle.

Si le thème est trop large (« l'inflation », « la guerre de 14-18 »), choisir une question précise et l'annoncer.

Commencer sans poser de questions si un choix raisonnable existe, puis résumer ces choix à la livraison. Demander seulement si deux lectures du sujet mèneraient à des visuels vraiment différents.

## 2. Exactitude

C'est la priorité, avant l'esthétique.

- Vérifier dans des sources fiables les chiffres, dates, normes et consignes de sécurité. Préférer les organismes officiels, les fabricants, les normes et les publications scientifiques.
- Ne jamais inventer une valeur, une référence ou une source. Sans confirmation, donner un ordre de grandeur annoncé comme tel, ou ne pas donner de chiffre.
- Une valeur qui dépend du modèle, du pays ou de l'époque doit le dire.
- Vérifier aussi **le visuel et l'animation** : sens des flux et des flèches, ordre des étapes et des dates, rapports de vitesse, positions, éléments qui se traversent. Une animation fausse est une erreur de contenu.
- Si l'animation affiche des valeurs calculées, vérifier qu'elles sont plausibles et préciser qu'il s'agit d'un modèle simplifié.
- Terminer la page par une section « Limites et points à vérifier » : simplifications, valeurs incertaines, variantes. Y citer en texte les sources utilisées. (`moteur-diesel.html` a cette section, mais sans la liste des sources.)
- Santé, électricité, pression, produits dangereux : ajouter les mises en garde utiles et préciser que la page ne remplace pas un professionnel ou la documentation officielle.

## 3. Adapter au type de sujet

Choisir la forme d'après ce qu'il faut comprendre. Un sujet peut combiner deux types : retenir celui de l'idée principale, emprunter à l'autre si cela aide.

| Type | Visuel central | Vues possibles | Interaction clé | Rubriques des fiches |
| --- | --- | --- | --- | --- |
| **Objet** (moteur, cœur, bâtiment) | Dessin détaillé, avec volume et ombres | Coupe, face, éclatée, circuits | Lancer le fonctionnement, isoler une pièce | Rôle, caractéristiques, point de vigilance |
| **Processus** (photosynthèse, vote d'une loi) | Schéma des étapes et de ce qui passe de l'une à l'autre | Ensemble, détail d'une étape, échelles différentes | Avancer étape par étape, changer une condition | Ce qui entre, ce qui se passe, ce qui sort, erreur fréquente |
| **Notion abstraite** (inflation, probabilités) | Schéma des acteurs et des relations, graphiques liés | Un acteur, le système entier, cas concret chiffré | Modifier un paramètre et voir l'effet se propager | Définition, exemple chiffré, idée reçue |
| **Histoire** (événement, période) | Carte, frise ou réseau d'acteurs | Chronologie, carte, causes et conséquences | Avancer dans le temps, comparer des points de vue | Contexte, rôle, conséquences, débats |

Ce tableau est un point de départ, pas un cadre fixe. Pour les sujets qui ne sont pas des objets :

- **Le visuel doit porter l'explication.** Pas d'illustration décorative, pas de suite de cartes de texte, pas de métaphore qui fausse l'idée. Si une métaphore est utile, dire où elle s'arrête.
- **Chaque flèche a un sens précis**, écrit ou légendé : cause, flux d'argent, influence, succession. Ne pas mêler ces sens sous un même signe.

**Règles d'exactitude propres à l'économie et aux modèles**
- Afficher les hypothèses et les limites du modèle à côté de la simulation.
- Distinguer visiblement les données réelles (source, pays, période, unité) des exemples construits pour expliquer.
- Ne pas présenter une corrélation comme une cause, ni un effet probable comme automatique. Indiquer les délais et les conditions.
- Signaler les désaccords importants entre économistes, sans prendre parti.
- Graphiques : axes nommés, unités, échelle honnête. Signaler un axe qui ne part pas de zéro si cela change la lecture.

**Règles d'exactitude propres à l'histoire**
- Distinguer les faits établis, les interprétations et ce qui reste débattu. Ne pas réduire un événement à une cause unique.
- Dater et situer chaque élément. Écrire « vers » ou « entre » quand la date est incertaine.
- Utiliser des cartes aux frontières de l'époque. Si le tracé est simplifié ou incertain, l'écrire sur la carte.
- N'attribuer une citation qu'avec une source vérifiée. Ne jamais inventer de citation, de dialogue ou de document d'époque.
- Donner la place aux points de vue des différents acteurs. Traiter les violences avec sobriété, sans mise en scène ludique.

## 4. Contenu attendu

Ces attentes valent pour tous les types. « Élément » désigne une pièce, une étape, un acteur, une notion ou un événement.

**Visuel central**
- Grand visuel SVG détaillé et soigné, de la forme choisie en section 3.
- Deux à quatre vues, choisies parce qu'elles montrent chacune autre chose.
- Repères numérotés et cliquables, avec le même numéro dans toutes les vues. Les éléments eux-mêmes sont cliquables aussi. Sur une frise ou un graphique, la date ou le nom peut remplacer le numéro.
- L'élément sélectionné est mis en valeur dans le visuel, pas seulement dans la fiche.

**Animation**
- Elle montre ce qui circule, bouge, se propage ou change, et sert l'idée principale.
- Lecture, pause et réglage de la vitesse ; un curseur ou des étapes si le phénomène a un déroulé.
- Elle ne démarre pas seule si le système demande moins d'animations (`prefers-reduced-motion`).

**Fiches et répertoire**
- Une fiche par élément, avec les rubriques de la section 3, à ajuster au sujet.
- Répertoire de tous les éléments, avec recherche insensible aux accents et filtres par famille.
- Chaque élément du répertoire est visible dans au moins une vue.

**Textes**
- En français correct et accentué, phrases courtes, termes techniques expliqués.

## 5. Règles techniques

- Un seul fichier : `visuels/nom-du-visuel.html`, en minuscules, sans accent, avec des tirets.
- Il fonctionne sans connexion : aucune requête réseau. Styles, scripts, images et polices sont dans le fichier. (`tgbt.html` charge ses polices en ligne : ne pas l'imiter sur ce point.)
- N'intégrer que des polices et des images dont la licence le permet, et l'indiquer dans un commentaire.
- Lisible du téléphone (340 px) au grand écran, en thème clair et sombre, sans défilement horizontal de la page.
- Textes d'au moins 13 px à l'écran, y compris dans le dessin. Sur petit écran, garder les numéros ou les dates et retirer les noms plutôt que de les réduire.
- Utilisable au clavier, avec un focus visible et des libellés pour les lecteurs d'écran.
- **Lien « Retour à l'accueil » en haut de chaque visuel**, vers `../index.html`, visible sans défiler, sur ordinateur et mobile. Il reprend le style du visuel et mesure au moins 44 px de haut.
- **Ranger le visuel dans une catégorie**, dans `index.html` (une `<section>` par catégorie) **et** dans le tableau de `README.md`, avec le même nom.
  - Catégories actuelles : Électricité, Mécanique. Réutiliser une catégorie existante si elle convient. Sinon, en créer une, avec un nom court et général (Économie, Histoire, Biologie…), et l'ajouter à cette liste.
  - Classer les catégories par ordre alphabétique. Pas de catégorie vide.
  - Les fichiers restent tous dans `visuels/`, sans sous-dossier, pour que les adresses déjà partagées continuent de marcher.
- Ne pas modifier les autres visuels sans demande.

## 6. Vérifier avant de livrer

Tester le fichier final avec Playwright, réseau coupé, à 1360, 768, 390 et 340 px de large. Garder scripts et captures hors du dépôt.

- [ ] Chaque repère de chaque vue ouvre la bonne fiche et met en valeur le bon élément.
- [ ] Chaque commande fonctionne : vues, lecture, pause, vitesse, curseurs, zoom, recherche, filtres, « aucun résultat ».
- [ ] Si un paramètre est réglable : les valeurs minimale, moyenne et maximale donnent un résultat cohérent, et le texte affiché reste juste.
- [ ] La navigation au clavier fonctionne.
- [ ] Aucune erreur JavaScript, aucune requête réseau.
- [ ] Aucun texte coupé ou trop petit, aucun chevauchement, aucun trait mal placé.
- [ ] Les captures de **toutes** les vues ont été regardées, sur ordinateur et mobile, en clair et en sombre, à plusieurs moments de l'animation.
- [ ] La carte de `index.html`, dans la bonne catégorie, ouvre bien le visuel, et « Retour à l'accueil » ramène à `index.html`.

Corriger, puis refaire les contrôles concernés. Un test automatique ne remplace pas le regard sur les captures. Dire franchement ce qui n'a pas pu être testé.

## 7. Livrer

Demander un nouveau visuel ou la modification d'un visuel vaut demande de pull request.

1. Travailler sur une branche, jamais directement sur `main`. Si la pull request précédente est fusionnée, repartir du dernier `main`.
2. Pousser la branche et ouvrir une pull request vers `main`. **Ne jamais la fusionner.**
3. Envoyer le fichier HTML dans la conversation.
4. Conclure par un résumé court : choix faits, contrôles effectués, points incertains et sources. Donner le lien de la pull request et l'adresse du visuel, en précisant qu'elle ne marchera qu'après la fusion.
