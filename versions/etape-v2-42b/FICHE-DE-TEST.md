# Fiche – Foil Racer, version v2-42b

Version du 15.12.2026. En bas à droite de l'accueil : **« V2-42b Écran du téléphone – 15.12.2026 »**. Deuxième des 3 versions « téléphone et tablette » (`plan/PLAN-MOBILE.md`). Contient la v2-42a (boutons tactiles).

## Tes demandes → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| M4 jeu en largeur, message si on tient l'appareil en hauteur | Fait : « Tourne l'écran en largeur », et la course se met en pause |
| Plein écran | Fait sur Android et tablette : au premier toucher, le jeu passe en plein écran et reste en largeur. iPhone : Safari ne le permet pas ; « Partager → Sur l'écran d'accueil » ouvre le jeu sans les barres |
| Textes lisibles sur un petit écran | Fait : petits textes des menus et du tableau de bord agrandis (× 1,3) sur téléphone ; l'accueil ne déborde plus en bas sur un écran très large (bouton Options visible) |
| PC inchangé | Fait : images du PC identiques (sauf le numéro de version) |

## Le test (sur le Galaxy A15)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre foil-racer.vercel.app en hauteur | « Tourne l'écran en largeur » |
| 2 | Tourne le téléphone, touche l'écran | Le jeu passe en plein écran, sans la barre d'adresse |
| 3 | Pendant une course, remets le téléphone en hauteur | Le message, et la course en pause quand tu reviens en largeur |

Retour en arrière : `CONFIG.tactile.pleinEcran = false`, `tourneEcran = false`, `textesPlusGros = 1`.
