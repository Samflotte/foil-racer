# Foil Racer sur téléphone et tablette – plan et questions

Demande de Sam (15.12.2026) : « peux-tu rendre compatible avec téléphone iPhone et Android ? et tablette tactile ? »
Point de départ : v2-41c. **Réponses de Sam (15.12.2026) : « ok pour tes recos » (M1-M9) ; M10 : Galaxy Tab S10 Lite et Galaxy A15. Livré : v2-42a, v2-42b, v2-42c.**

## Ce qui bloque aujourd'hui

| Sujet | Sur PC | Sur téléphone ou tablette |
|---|---|---|
| Glisse | Espace, flèches, Ctrl, Entrée | Pas de clavier : impossible de jouer |
| Menus | Clic ou clavier | Le toucher marche déjà (les menus réagissent au clic) |
| Pseudo | Tapé au clavier | Le clavier du téléphone ne s'ouvre pas |
| Pause, passer le drone, le ralenti, le podium | Échap, Entrée | Aucun bouton |
| Rendu | « Beau » réglé pour le PC de référence (≈ 11 ms par image) | Trop lourd pour la plupart des téléphones Android, limite sur iPhone |
| Écran | 1920 × 1080 | Petit écran, en hauteur ou en largeur, barres du navigateur |

## Plan proposé : 3 versions, un sujet chacune

1. **v2-42a – Commandes tactiles.** Boutons à l'écran, qui « appuient » sur les mêmes touches que le clavier : le vol ne change pas d'un millimètre.
   – à gauche, une croix sous le pouce : ← → pour tourner, ↑ pied arrière, ↓ pied avant ; en glissant le pouce en diagonale, ← + ↑ ensemble = virage serré ;
   – à droite, un gros bouton POMPE (on le tape en salves, comme Espace) et un bouton SAUT au-dessus ;
   – au ponton, le gros bouton devient « Saute ! » (= Entrée, faux départ compris) ;
   – un bouton pause en haut à droite (= Échap) ; « Passer » pendant le drone et le ralenti ; « Continuer » au podium ;
   – le pseudo ouvre le clavier du téléphone ;
   – la Démo montre les boutons au lieu des touches.
2. **v2-42b – Écran.** Jeu en largeur (paysage) ; en hauteur, un message « Tourne ton téléphone ». Plein écran au premier toucher sur Android et tablette (l'iPhone ne le permet pas dans Safari : « Ajouter à l'écran d'accueil » donne le plein écran). Jauges, textes et menus lisibles sur un petit écran, sans passer sous les pouces.
3. **v2-42c – Mode allégé.** Un niveau « Léger » (moins de pixels, eau plus simple, reflets réduits, moins de spectateurs et de détails lointains), choisi tout seul sur téléphone et tablette ; s'il reste trop lent, « Très léger ». Mesure de fluidité possible sur le téléphone (bouton dans Options, à la place de la touche I).

Ce qui ne change pas : le PC (vol, réglages, qualité « Beau » et « Ultra », touches), la sauvegarde, les règles de course.
Contrôle à chaque version : rejeu des touches (vol identique), captures avec la caméra du jeu sur un téléphone simulé (iPhone et Android, en largeur), PC avant/après.
Limite : je n'ai pas de vrai téléphone. Je teste sur des téléphones simulés ; la vitesse réelle (images par seconde) ne se mesure que sur tes appareils.

## Questions (avec mes recos)

| N° | Question | Choix | Ma reco |
|---|---|---|---|
| M1 | Commandes de la glisse | A croix à gauche + POMPE et SAUT à droite · B joystick glissant à gauche · C pencher le téléphone pour tourner | **A** : le jeu est fait de touches tout ou rien, une croix les reproduit exactement ; pencher le téléphone est imprécis et fatigue |
| M2 | Départ au ponton | A le gros bouton devient « Saute ! » · B un bouton à part au milieu de l'écran | **A** : un seul pouce, rien de nouveau à apprendre |
| M3 | Quand montrer les boutons | A dès qu'on touche l'écran (aussi sur un PC tactile), cachés dès qu'on tape au clavier · B seulement sur téléphone et tablette | **A** : marche aussi sur une tablette avec clavier ; un PC qu'on ne touche pas ne change pas |
| M4 | Sens de l'écran | A largeur obligatoire, message en hauteur · B aussi jouable en hauteur | **A** : en hauteur, on ne voit presque rien devant ; refaire caméra et affichage pour la hauteur = gros travail |
| M5 | Allègement | A « Léger » seul · B « Léger » puis « Très léger » automatique si trop lent · C choix à la main dans Options | **B**, avec en plus une ligne « Qualité » dans Options pour forcer un niveau |
| M6 | Cible de fluidité sur téléphone | A 60 images/s · B 30 images/s au minimum, 60 si possible | **B** : la glisse se calcule selon le temps, elle reste la même à 30 images/s |
| M7 | Vibration au coup de pompe | Oui · Non | **Non** pour l'instant : l'iPhone ne la permet pas dans le navigateur, les joueurs seraient inégaux |
| M8 | Ordre et livraison | A enchaîner 42a, 42b, 42c sans attendre ton OK, puis tu testes · B attendre ton test après chaque version | **A** (comme pour la V2) : je m'arrête si un souci surgit |
| M9 | Mise en ligne | A chaque version va sur `main`, donc sur foil-racer.vercel.app · B une version d'essai à part, en ligne seulement après ton test | **A** : le PC ne change pas (vérifié par rejeu) et aujourd'hui le téléphone ne marche pas du tout, rien à casser |
| M10 | Appareils de test | Quels modèles as-tu (iPhone, Android, tablette) ? | Me les dire si tu les connais, sinon « je ne sais pas » ; je vise un iPhone et un Android de moins de 4 ans |
