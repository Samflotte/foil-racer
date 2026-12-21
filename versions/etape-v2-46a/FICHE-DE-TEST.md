# Fiche – Foil Racer, version v2-46a

Version du 21.12.2026. En bas à droite de l'accueil : **« V2-46a Menus peints – 21.12.2026 »**. Contient la v2-44d et toutes les versions d'avant. Fichiers : `index.html` (le jeu), `index-test-lac-ouvert.html` (tout ouvert + banc d'essai, touche B), ou `foil-racer-v2-46a.zip`. À ouvrir dans **Chrome**.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « ok » aux recos de la critique des menus (plan/CRITIQUE-MENUS.md), Q1 : style de l'accueil dans les menus | Fait dans cette version |
| Q2 : enlever le logo rond orange | Fait (Options, Touches, Tout effacer : titre seul) |
| Q5 : icônes blanches de l'accueil à la place des émojis | Fait |
| Q3, Q4 : fiches courtes, une ligne d'aide en bas | Prévu en v2-46b |
| Q6 : podium sans mini-podium 2D | Prévu en v2-46c |
| « Installe l'outil dans cette session » | Fait : le détecteur d'Impeccable tourne ; son paquet de règles se télécharge depuis impeccable.style, bloqué ici, donc les règles ont été copiées depuis son dépôt GitHub |

## Ce qui change (image : `avant-apres-menus.jpg`, caméra du jeu)

– Tous les menus (Mon personnage, Course libre, Ailes, Carrière, Garage, Classements, Options, Touches, Pause, Podium) ont le style de l'accueil : titres en majuscules penchées, lignes biseautées bleu nuit, ligne choisie en **cyan plein** comme « JOUER », bord cyan.
– L'action principale a un **▶** et une ligne plus grande (▶ PARTIR !, ▶ C'EST PARTI !, ▶ VALIDER, ▶ REJOUER, ▶ REPRENDRE).
– **‹ Retour** et **‹ Accueil** sont petits et discrets.
– Options : « Volume » au lieu de « Volume général » (la ligne ne se coupe plus en deux).
– L'accueil peint, la course, le vol et le téléphone ne changent pas (le robot fait exactement les mêmes temps).
– Réglage : `CONFIG.menus` (`peints: false` = le style d'avant).

## Ce que tu fais (2 minutes)

1. Ouvre le jeu dans Chrome, F11.
2. Passe dans chaque menu (Jouer, Garage, Mon personnage, Options, Classements), avec les flèches puis à la souris.
3. Dis-moi si un menu est moins lisible qu'avant.
