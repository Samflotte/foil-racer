# Fiche de test – Version v2-24c (petits défauts corrigés)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester : toutes les étapes et toutes les courses ouvertes), ou `foil-racer-v2-24c.zip`. À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-20b, plus la v2-24a et la v2-24b.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-24c Petits défauts corrigés – 09.12.2026 »**.

## Ta demande du 09.12 → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Corriger les petits défauts » | Fait : 3 défauts trouvés et corrigés (tableau ci-dessous) |
| « Oublie la musique » | Fait : la musique reste celle d'avant, les 3 MP3 ne sont pas dans le jeu |

## Comment je les ai cherchés

– Le robot a joué les 10 courses (entraînement, lac 1-3, Annecy 1-3, Bora Bora 1-3) sur 3 tailles d'écran : petit (1280 × 720), moyen (1536 × 793) et le tien (1920 × 1039). Un outil regardait toutes les 0,25 s si 2 textes se chevauchaient.

– J'ai pris en photo tous les menus.

– Aucune erreur du jeu pendant ces 30 courses.

## Ce qui change

| N° | Défaut | Avant | Après |
|---|---|---|---|
| v2-24a | Un conseil sur 2 lignes (« Un gros bateau va longer… ») recouvrait le message de vague (« Vague prenable… ») | Les 2 textes l'un sur l'autre, sur les petits écrans (dans 7 courses sur 10) | Le message de vague se met juste sous le conseil. Sur ton écran, rien ne bouge : il y avait déjà la place |
| v2-24b | Les noms des adversaires passaient **par-dessus** le classement et la barre du haut | Un nom pouvait cacher une ligne du classement | Les noms passent derrière |
| v2-24c | L'accueil parlait encore seulement du lagon | « Course de pump foil dans le lagon », « Bienvenue sur le lagon ! » ; onglet « Foil Racer – V1 bêta » | « Course de pump foil, du lac de montagne à Bora Bora », « Bienvenue sur l'eau ! » (si pas de pseudo) ; onglet « Foil Racer » |

**Le vol ne change pas** : le robot fait exactement les mêmes temps qu'en v2-20b.

Petit défaut vu mais pas corrigé : au départ, les 5 noms des coureurs se touchent sur le ponton pendant ½ seconde. C'est normal, ils sont côte à côte.

## Image avant / après

`comparaison-v2-24c.png`, de haut en bas :

– Le début de Bora Bora – course 1, à 7 s, avec la caméra du jeu, sur un petit écran : avant en haut, après en bas.

– Le classement à 18 s : le nom « Rocket Léo » par-dessus (avant, à gauche), puis derrière (après, à droite).

– L'accueil : avant à gauche, après à droite.

## Le test (3 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index.html` dans Chrome | « v2-24c » en bas de l'accueil ; « Course de pump foil, du lac de montagne à Bora Bora » sous le titre |
| 2 | Pour voir le petit écran : rétrécis la fenêtre de Chrome (environ la moitié de l'écran), puis Course libre → Bora Bora – course 1 | Vers 5-7 s, « Un gros bateau va longer… » et, en dessous, le message de vague, sans chevauchement |
| 3 | Pendant la course, regarde le classement en haut à droite quand un adversaire passe près de toi | Son nom passe derrière le classement |

Pas de mesure de 30 s pour cette version : rien ne change dans le dessin de l'eau ni du décor.
