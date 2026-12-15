# Fiche – Foil Racer, version v2-42a

Version du 15.12.2026. En bas à droite de l'accueil : **« V2-42a Écran tactile – 15.12.2026 »**. Première des 3 versions « téléphone et tablette » (plan : `plan/PLAN-MOBILE.md`, recos M1-M9 acceptées le 15.12.2026).

## Tes demandes → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Jouer sur téléphone (iPhone, Android) et tablette tactile | Commandes : fait dans cette version. Écran (largeur, plein écran) : v2-42b. Mode allégé : v2-42c |
| M1 croix à gauche, POMPE et SAUT à droite | Fait. En diagonale haut-gauche ou haut-droite : virage serré |
| M2 au ponton, le gros bouton devient GO | Fait (faux départ compris), puis il redevient POMPE |
| M3 boutons dès qu'on touche l'écran, cachés au clavier | Fait. Sur un téléphone ou une tablette, ils sont là dès l'ouverture |
| PC inchangé | Fait : images du PC identiques avant/après (sauf le numéro de version), robot : mêmes temps au lac et à Bora Bora |

Aussi : bouton pause ❚❚ en haut à gauche, bouton PASSER ▶ pendant le drone et le ralenti, le pseudo s'écrit avec le clavier du téléphone, la Démo montre les boutons (toucher l'écran = retour au menu), menus et tableau de bord réduits sur un petit écran, ligne « Touches » cachée sur l'écran tactile.

## Le test (sur la tablette ou le téléphone)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre foil-racer.vercel.app, tiens l'appareil en largeur | L'accueil |
| 2 | Démo | Les boutons s'allument au fil des 5 étapes |
| 3 | Mon personnage, touche la ligne Pseudo | Une barre « Ton pseudo » en haut et le clavier du téléphone |
| 4 | Jouer, Partir ! | PASSER ▶ pendant le drone ; au ponton, GO au signal, puis GO pour sauter |
| 5 | Pompe (POMPE), tourne (croix), saute (SAUT) | La planche répond comme au clavier |

Retour en arrière : `CONFIG.tactile.actif = false` enlève la réduction de l'affichage ; les boutons restent liés au toucher.
