# Fiche – Foil Racer, version v2-42c (téléphone et tablette)

Version du 15.12.2026. En bas à droite de l'accueil : **« V2-42c Mode allégé – 15.12.2026 »**. Elle contient les 3 versions du plan `plan/PLAN-MOBILE.md` : v2-42a (boutons tactiles), v2-42b (écran), v2-42c (mode allégé). En ligne sur **foil-racer.vercel.app**.

## Ta demande → ce qui est fait

| Ta demande ou ta réponse | Fait ? |
|---|---|
| Jouer sur iPhone, Android et tablette tactile | Fait (v2-42a à c). Vérifié sur des appareils simulés ; la fluidité réelle reste à mesurer sur ta tablette et ton Galaxy A15 |
| M1 croix à gauche, POMPE et SAUT à droite | Fait. Diagonale haut-gauche ou haut-droite = virage serré |
| M2 au ponton, le gros bouton devient GO | Fait (faux départ compris) |
| M3 boutons dès qu'on touche l'écran, cachés au clavier | Fait |
| M4 en largeur, message en hauteur | Fait, avec plein écran au premier toucher (Android, tablette) |
| M5 Léger, puis Très léger tout seul, ligne Qualité dans Options | Fait |
| M6 au moins 30 images/s, 60 si possible | Réglage automatique fait (sous 40 images/s l'image devient moins fine, puis Très léger si on reste sous 28). À vérifier sur ton A15 |
| M7 pas de vibration | Rien ajouté |
| M8, M9 enchaîner les 3 versions, en ligne sur Vercel | Fait |
| PC inchangé | Fait : images du PC identiques (sauf le numéro de version), robot : exactement les mêmes temps au lac et à Bora Bora |

## Le test

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Sur le Galaxy A15, ouvre foil-racer.vercel.app (tire l'écran vers le bas pour recharger si l'ancienne version s'affiche) | En bas à droite : « V2-42c Mode allégé » |
| 2 | Tiens-le en hauteur, puis en largeur, touche l'écran | « Tourne l'écran », puis le jeu en plein écran |
| 3 | Démo | Les boutons s'allument au fil des 5 étapes |
| 4 | Options → « Fluidité (test) » : affichée | Le panneau des images par seconde en haut à droite |
| 5 | Joue l'entraînement | La croix tourne, POMPE accélère, SAUT saute, ❚❚ met en pause |
| 6 | Regarde le panneau pendant la course | Au moins 30 images par seconde. Envoie-moi une photo de l'écran |
| 7 | Même chose sur la Galaxy Tab S10 Lite | Pareil |

À savoir : sur iPhone, Safari ne permet pas le plein écran ; « Partager → Sur l'écran d'accueil » ouvre le jeu sans les barres. Si le son ne sort pas sur iPhone, vérifie le bouton du silencieux.

## Retour en arrière possible

`CONFIG.tactile.actif = false` (affichage non réduit), `pleinEcran = false`, `tourneEcran = false`, `textesPlusGros = 1` ; `CONFIG.qualiteTactile.niveau = 'beau'` (qualité du PC sur téléphone). Les versions v2-42a et v2-42b sont dans `versions/archives/`.
