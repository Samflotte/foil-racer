# Fiche de test – Version v2-40 (accueil peint, visages et bateaux)

Version du 10.12.2026. Fichiers : `index.html`, `index-test-lac-ouvert.html`, ou `foil-racer-v2-40.zip`. À ouvrir dans **Chrome**. Elle contient la v2-38 (accueil) et la v2-39 (visages).

En bas à droite de l'écran d'accueil : **« V2 v2-40 Accueil peint, visages et bateaux – 10.12.2026 »**.

## Tes demandes → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Un logo pour la page d'entrée, inspiré du foiler qui saute (photo) | Fait : logo rond dessiné par le code (foiler accroupi, bras tendu, main sur la planche, foil hors de l'eau, gerbe). Il est l'icône de l'onglet et le titre des écrans Options, Touches et « Tout effacer » |
| Utiliser ton image et ce logo pour la page d'accueil avec le menu (« toutes tes recos ») | Fait : ton image en fond (rangée dans le fichier, marche sans Internet), titre peint « FOIL RACER », boutons Jouer, Carrière, Garage, Mon personnage, Options. « Effacer la sauvegarde » est dans Options |
| Textes en français | Fait : « Championnat de pump foil ». Le « meilleur score 12 480 pts » est remplacé par « Salut (pseudo) ! » et tes étoiles. L'anglais et le faux score ont été effacés de l'image |
| Visages plus jolis | Fait : sourcils en poils, cils, pli de la paupière, lèvres plus roses, peau moins brillante, plus de taches bleues sous les yeux, traits un peu plus fins |
| Bateaux plus jolis | Fait : banquettes, coussins, consoles et toits arrondis ; passagers avec épaules, bras et tête ovale (navette, bateau de ski, canot, bateau de promenade) |

**Le jeu ne change pas** : le robot fait exactement les mêmes temps qu'en v2-37 sur 6 courses. Le coût pour la carte graphique ne change pas (même nombre de dessins).

À savoir : avec la caméra du jeu, les visages sont petits. La différence se voit surtout de près (écran « Mon personnage », podium).

## Images

– `comparaison-accueil.png` : l'accueil avant et après.
– `comparaison-visages.png` : 4 visages de près, avant (en haut) et après (en bas).
– `visages-camera-du-jeu.png` : les mêmes, vus avec la caméra du jeu.
– `comparaison-bateaux.png` : navette et bateau de ski, avant et après.

## Le test (2 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre le jeu | L'image en fond, « FOIL RACER », « Championnat de pump foil », les 5 boutons, l'icône ronde dans l'onglet de Chrome |
| 2 | Flèches ↑ ↓ | Le bouton choisi devient turquoise clair |
| 3 | Entrée sur « Jouer » | Le choix de la course (ou « Mon personnage » si pas encore de pseudo) |
| 4 | Échap, puis clique sur « Garage » à la souris | Le garage s'ouvre ; Échap revient à l'accueil |
| 5 | Options → descends | « Effacer la sauvegarde » est là ; Échap sur « Tout effacer ? » revient aux Options |
| 6 | Mon personnage | Ton visage : sourcils, cils, lèvres |
| 7 | Course 1 de Bora Bora | La navette passe : passagers avec des bras, banquettes arrondies |

Retour possible : `CONFIG.accueilPeint.actif = false` remet l'ancien accueil ; `CONFIG.visagesJolis.actif = false` et `CONFIG.bateauxRealistes.formes / passagers = false` remettent les anciens dessins.
