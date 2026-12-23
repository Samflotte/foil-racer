# Plan de réalisation – Foil Racer

Version 1 du plan, 25.11.2026, mise à jour le 29.11.2026. Statut : **validé par Sam le 25.11.2026**, avec toutes les recommandations du § 4, puis complété par ses décisions du 29.11.2026 (ci-dessous). Chaque étape démarre quand même sur son OK (§ 3).

### Décisions de Sam du 25.11.2026

| Point | Décision |
|---|---|
| PC de jeu | Pas le PC pro de Sam (`porto-lpt01`, PC de la SNG). Rapport `chrome://gpu` à refaire sur le vrai PC de Maël (§ 4.1 encore ouvert). **Complété le 29.11.2026** : le PC pro de Sam devient la machine de référence (voir ci-dessous) |
| Âge de Maël | 12 ans : textes normaux, vraie difficulté possible |
| Transfert des versions | Par mail. Si la pièce jointe `.html` est bloquée, envoi en `.zip` (vu à l'étape 0) |
| D1 | Bouée laissée à gauche, on tourne autour vers la gauche. **Ajout de Sam** : flèche et chevrons courbes autour de la bouée qui montrent le bon côté, « comme les jeux de voiture » (étape 3.5) |
| D2 à D10 | Toutes les recommandations validées |
| A1 à A9 | Oui (A9 réglé avec D7) |
| A10 | Non |
| O1 | Dépôt GitHub privé `foil-racer`, à créer par Sam |
| O2 | Deux fichiers de travail assemblés en un seul `index.html` |
| O3 | Choix techniques du CLAUDE.md § 8 validés |

### Décisions de Sam du 29.11.2026

| Point | Décision | Ce qui change dans ce plan |
|---|---|---|
| Rendu | Le plus beau et le plus réaliste possible. 2 niveaux de qualité choisis automatiquement : « Beau », réglé pour la machine de référence, et « Ultra », pour un PC plus puissant | Étapes 0.7, 2 et 11.3 |
| Machine de référence | Rapport `chrome://gpu` du 29.11.2026 : AMD Radeon intégrée (puce Renoir, 0x1636), Chrome 158, Windows 10 (19045), WebGL2 et WebGPU accélérés, 6 cœurs, 15 Go de mémoire, écran 1920 × 1080 à 60 Hz, pas de carte graphique dédiée. C'est très probablement le PC pro de Sam (HP ProBook 445 G7). Objectif : 60 images par seconde fluides dessus. Le PC de Maël reste à tester avec la première version | Étape 0 (test), § 7, § 8 |
| Départ | Les pumpers sont debout sur le ponton, planche dans les mains. Entrée : le coureur lance sa planche à l'eau et saute dessus. Ensuite Espace et flèches. Entrée avant « partez » = faux départ : 2 s bloqué (valeur dans `CONFIG`, à baisser à 1 s si c'est frustrant) | Étapes 0.5, 3.2, 5.6 |
| Réalisme V1 | Jauge de hauteur du foil : trop haut, l'aile sort de l'eau et on tombe ; trop bas, la planche touche l'eau et freine. Jauge d'énergie (fatigue des jambes), qui se recharge en glissant sur une vague. Petites vagues de houle visibles qui donnent de la vitesse gratuite. Les jauges sont présentées une par une à l'entraînement | Étapes 1, 2.1, 3.7, 4.7 |
| Plus tard (pas en V1) | Sillage des adversaires, vent et clapot (course 2) | § 9, § 10 |
| Refusé | Nager jusqu'au ponton après une chute | – |
| Hauteur du foil au clavier | La vitesse fait monter la planche, ↓ = appuyer sur le pied avant pour la faire redescendre, comme en vrai. À vérifier au rendez-vous Maël 1 : 3 touches à la fois (Espace, flèche, ↓) | Étape 1.3, test de l'étape 1 |
| Cahier des charges F1–F18 (`cahier/CAHIER-DES-CHARGES-ANALYSE.md`) | Sensations dans la V1 (fin de l'étape 1 : F2-F5, F12, F18), bateau et sillage à l'étape 4 (F9), vent, parawing et straps juste après la V1 (F10, F11, F13), options F14-F17 après un test avec des pratiquants | Étapes 1, 2, 4, § 9 (Q2 : Espace tapé gardé, F4 = chercher le bon rythme ; Q3 : après une chute, remonter sur la planche (≈ 3 s) puis départ en eau profonde (coups d'Espace rapides pour décoller, plus facile en Découverte), remplace D3 ; cible fixée le 29.11.2026 : plaire aux connaisseurs ; Q4-Q9 validées, détail dans le fichier du cahier) |
| Marge de la carte graphique | Au test de l'étape 0, le banc d'essai n'utilise que la moitié de la puce graphique (8,1 ms par image sur 16,7). Cette marge est gardée pour le décor (île, hôtel, 5 coureurs, bouées, écume). La qualité de « Beau » n'est montée qu'en fin de projet, s'il reste de la marge | Étape 11.3 |

Sources : fiche de conception de novembre 2026 (Maël et Sam) et `CLAUDE.md` du jeu, avec les décisions de Sam du 25.11.2026 et du 29.11.2026.

## 1. En bref

– La V1 se fait en 13 étapes (0 à 12), regroupées en 4 phases. Les courses 2 à 5 forment une phase suivante de 6 étapes (§ 9).

– Chaque étape livre un `index.html` jouable dans Chrome et une fiche de test. On ne passe à la suivante qu'après ton « validé ».

– L'ordre lève les gros risques d'abord : le PC de Maël tient-il la 3D (étape 0) ? Le pompage au rythme est-il amusant (étape 1) ? Si l'un des deux échoue, mieux vaut le savoir avant d'avoir construit le reste.

– Trois rendez-vous avec Maël : après l'étape 1 (le pilotage), après l'étape 6 (première vraie course), à l'étape 12 (test final avec un copain).

– Avant de démarrer, il me faut 4 infos et tes réponses à 23 points (10 décisions de jeu, 10 petits ajouts hors fiche, 3 choix d'organisation). Chacun a ma recommandation (§ 4). Tu peux répondre « OK sur toutes tes recos » et ne détailler que tes désaccords.

Ce qui change par rapport au premier plan en 5 étapes :

| Changement | Pourquoi |
|---|---|
| Étape 0 ajoutée (socle technique et test du PC de Maël) | Découvrir à la fin que le PC rame serait le pire scénario |
| Le lagon séparé de la glisse (étapes 1 et 2) | Valider d'abord le plaisir de pilotage, puis la beauté du décor |
| Le podium séparé des adversaires (étapes 5 et 6) | L'intelligence des adversaires est le gros morceau, le podium mérite son propre test |
| « Finitions » découpé en 6 étapes (7 à 12) | Menus, personnage, son, sauvegarde, équilibrage et test final se testent chacun à part |

## 2. Vue d'ensemble

| Phase | Étape | Ce que tu obtiens | Test clé | Avec Maël |
|---|---|---|---|---|
| A. Fondations | 0. Socle technique | Banc d'essai qui s'ouvre d'un double-clic, sans internet | 60 images par seconde sur la machine de référence, sauvegarde qui tient | – |
| | 1. Sensation de glisse | Planche pilotable : pompage au rythme, hauteur du foil, énergie, houle, virages, saut, chute | Trouver le rythme en moins de 30 s, tomber si on arrête | **Rendez-vous 1** : est-ce amusant ? |
| | 2. Lagon de Bora Bora | Le décor : eau turquoise, sable, île, hôtel, ponton, poissons | Captures validées, toujours fluide | Son avis sur le décor |
| B. La course | 3. Parcours et entraînement | Course seul chronométrée : départ du ponton, 6 bouées, arrivée | Tour propre en 2 min environ, couper ne paie pas | Dessine le tracé (option) |
| | 4. Obstacles et vies | Noix de coco, tortues, raies, 3 vies, course perdue | Chaque obstacle s'évite, 3 chutes = fin | – |
| | 5. Adversaires et course 1 | 4 adversaires, collisions, position en direct, course 1 | Ils finissent toujours, position juste | Choisit leurs caractères |
| | 6. Arrivée et podium | Podium des 3 premiers avec temps, classement complet | Podium juste, que tu gagnes ou perdes | **Rendez-vous 2** : première vraie course |
| C. Autour de la course | 7. Menus et pause | Accueil, choix de la course, pause, enchaînement complet | Tout au clavier, aucun cul-de-sac | – |
| | 8. Personnage | Pseudo, garçon ou fille, tenue, planche, casque et cheveux au hasard | Personnages bien distincts | Choisit couleurs et modèles |
| | 9. Son | Musique, vagues, départ, plouf, applaudissements | Chaque son au bon moment | – |
| | 10. Sauvegarde | Courses débloquées gardées après fermeture | Fermer puis rouvrir Chrome | – |
| D. Finition | 11. Équilibrage et finitions | Difficulté réglée, textes, performance, nettoyage | Critères chiffrés atteints | – |
| | 12. Test final et V1 | V1 figée après le test | Le copain joue sans aide | **Rendez-vous 3** : test final |

Ordre et souplesse :

– Étapes 0 à 6 : dans l'ordre, chacune s'appuie sur la précédente.

– Étapes 7 à 10 : indépendantes entre elles. Si Maël s'impatiente, on peut avancer le personnage (8) juste après le lagon (2).

## 3. Comment se déroule chaque étape

| N° | Qui | Quoi |
|---|---|---|
| 1 | Moi | Je te rappelle en quelques lignes ce que je vais faire et les éventuels choix techniques. J'attends ton OK |
| 2 | Moi | Je code, puis je vérifie moi-même dans un navigateur : aucune erreur, captures d'écran, fluidité |
| 3 | Moi | Je dépose le fichier dans `foil-racer/versions/etape-N/index.html` et je te le joins dans la discussion. La version précédente part aussitôt dans `versions/archives/` (demande de Sam du 29.11.2026) |
| 4 | Toi | Tu l'envoies par mail sur le PC de Maël et tu fais le test de l'étape (15 à 30 min, estimation) |
| 5 | Toi | Tu me renvoies tes remarques : ce que tu as fait, ce que tu attendais, ce qui s'est passé, avec une capture si possible |
| 6 | Moi | Je corrige. Quand tu écris « validé », la version est archivée et on passe à l'étape suivante |

## 4. À trancher avant de démarrer

### 4.1 Infos à me donner

| Info | Pourquoi | Comment la trouver |
|---|---|---|
| Modèle du PC de Maël, ou sa carte graphique | Savoir jusqu'où pousser le rendu de l'eau | Windows : Paramètres > Système > Informations. Ou taper `chrome://gpu` dans Chrome et m'envoyer une capture |
| Taille de l'écran | Taille des textes et de l'affichage | Paramètres > Système > Écran |
| Âge de Maël | Ton des textes, niveau de difficulté | – |
| Comment tu copies un fichier sur son PC | Organiser les tests (clé USB, dossier partagé, mail) | – |

### 4.2 Décisions de jeu (la fiche est muette ou ambiguë)

| N° | Question | Ma reco | Pourquoi |
|---|---|---|---|
| D1 | « Contourner par la gauche » : la bouée reste à ta gauche pendant que tu tournes autour (comme « laisser à bâbord » en régate), ou tu passes du côté gauche de la bouée (elle est alors à ta droite) ? | La bouée reste à ta gauche, on tourne autour vers la gauche | Règle de régate que tu connais. Les deux lectures sont possibles, il faut trancher avant l'étape 3 |
| D2 | Course d'entraînement : seul ou avec adversaires ? Avec perte de vies ? | Seul, chutes possibles mais vies illimitées, consignes à l'écran. La terminer une fois débloque la course 1 | On apprend sans pression. La fiche lie le déblocage au top 3, impossible quand on est seul |
| D3 | Comment repart-on après une chute, une bouée manquée ou au départ ? | 2 s sur place, puis relance automatique avec un élan (environ la moitié de la vitesse max) et 2 s pendant lesquelles on ne peut pas retomber | Sans élan, on retombe aussitôt faute de vitesse : boucle de chutes très frustrante |
| D4 | Bouée manquée : les 5 s de blocage doivent coûter plus que le temps gagné en coupant | Garder 5 s et dessiner les tracés pour que couper ne paie jamais. Vérifié par un test chronométré à l'étape 3. Si ça paie quand même, on en reparle | Sinon, le meilleur moyen de gagner est de rater exprès les bouées |
| D5 | Quand tu passes la ligne, que font les adversaires encore en course ? | Ils finissent en accéléré (temps calculés d'après leur avance), puis le podium s'affiche | Pas d'attente ennuyeuse, podium toujours complet |
| D6 | Où est l'arrivée ? | Devant le ponton de l'hôtel, le parcours fait une boucle | Départ et arrivée au même endroit, plus lisible et plus joli |
| D7 | Pause : Échap seul, ou aussi la touche P ? | Échap et P, plus une pause automatique si la fenêtre perd la main | En plein écran, Chrome se sert d'Échap pour quitter le plein écran : la pause risque de ne pas se déclencher (à vérifier à l'étape 0) |
| D8 | Tenue et planche ont-elles un effet sur la vitesse ? | Non, purement esthétiques | Course équitable, moins de réglages |
| D9 | Adversaires : un « élastique » léger (ils ralentissent un peu si tu es loin derrière, accélèrent un peu si tu es loin devant) ? | Oui, léger, réglable et désactivable | Garde la course serrée. Trop fort, ça paraît injuste |
| D10 | Un virage serré fait-il perdre un peu de vitesse ? | Oui, légèrement | Rend le contournement des bouées technique. Sinon on tourne sur place sans conséquence |

### 4.3 Petits ajouts hors fiche, à accepter ou refuser

| N° | Ajout | Étape | Ma reco | Pourquoi |
|---|---|---|---|---|
| A1 | Mode test : images par seconde, valeurs de pompage, raccourcis pour aller directement au podium. Désactivé dans la version de Maël | 0 | Oui | Tes tests vont beaucoup plus vite |
| A2 | Indicateur qui bat au bon rythme, avec un petit tic sonore, à l'entraînement seulement | 1 | Oui | La cadence idéale s'apprend mieux en la voyant |
| A3 | Compteur « Bouée 3/6 » à l'écran | 3 | Oui | On sait où on en est |
| A4 | Petits caractères des adversaires (ex. Tom Tornade très rapide mais tombe souvent, Nina Turbo régulière), choisis par Maël | 5 | Oui | Course plus vivante, Maël s'implique |
| A5 | Sons « bouée validée » et « bouée manquée » | 9 | Oui | Le joueur comprend tout de suite |
| A6 | Touche M pour couper le son | 9 | Oui | Jouer sans déranger la maison |
| A7 | Meilleur temps gardé pour chaque course | 10 | Oui | Donne envie de rejouer, coût faible |
| A8 | « Effacer la sauvegarde » dans le menu, avec confirmation | 10 | Oui | Indispensable pour que le copain parte de zéro à l'étape 12 |
| A9 | Pause automatique si on change de fenêtre | 7 | Oui | Le chrono ne tourne pas pendant qu'on est ailleurs |
| A10 | Bouton « autre tirage » pour le casque et les cheveux | 8 | Non | La fiche dit « au hasard ». À garder pour plus tard |

### 4.4 Organisation

| N° | Question | Ma reco | Pourquoi |
|---|---|---|---|
| O1 | Historique des versions : dépôt GitHub privé dès maintenant, ou simples copies dans le dossier du projet ? | Dépôt privé `foil-racer` sur ton compte : tu le crées (10 min), je gère le reste | On peut revenir en arrière si une étape casse quelque chose. La mise en ligne publique reste hors V1 |
| O2 | Je travaille sur 2 fichiers (le jeu et Three.js), assemblés automatiquement en un seul `index.html` pour Maël ? | Oui | Three.js pèse plusieurs centaines de Ko (à vérifier à l'étape 0) : tout mélanger rend chaque modification lente et risquée. Pour toi et Maël, rien ne change, il y a toujours un seul fichier. C'est une petite entorse au « pas d'étape de compilation » du CLAUDE.md : un simple script d'assemblage, sans npm |
| O3 | Valider les choix techniques du CLAUDE.md § 8 : fichier unique hors ligne, Three.js, sauvegarde dans Chrome, sons générés | Oui, avec O2 | Ils restent marqués « non validés » tant que tu n'as pas dit oui |

Si tu valides ce plan, je remplace le § 10 du CLAUDE.md par un renvoi vers ce fichier et j'y reporte tes décisions.

## 5. Détail des étapes

### Étape 0 – Socle technique et test du PC de Maël

Objectif : vérifier que la base technique marche sur la machine de référence (décision du 29.11.2026), puis sur le PC où Maël jouera, avant d'investir dans le jeu.

| N° | Sous-tâche | Détail |
|---|---|---|
| 0.1 | Squelette du fichier | Page plein écran, sections commentées dans l'ordre du CLAUDE.md, objet `CONFIG` en tête |
| 0.2 | Three.js hors ligne | Version figée, intégrée au fichier avec sa licence. Aucun appel à internet |
| 0.3 | Assemblage (si O2) | Script qui produit l'`index.html` unique à partir du jeu et de Three.js |
| 0.4 | Boucle de jeu | Mouvements calculés selon le temps écoulé, pour la même vitesse sur tous les PC |
| 0.5 | Clavier | Espace, flèches, Entrée (départ, décision du 29.11.2026), Échap, P. Appui maintenu ignoré (sinon, garder Espace enfoncé pomperait tout seul). La page ne défile plus |
| 0.6 | Scène d'essai | Eau du lagon avec houle, ciel, soleil, une planche posée. Assez chargée pour donner une idée honnête de la fluidité, sans être encore le vrai décor (étape 2) |
| 0.7 | Fluidité | Compteur d'images par seconde. Qualité « Beau » (réglée pour la machine de référence) ou « Ultra » (PC plus puissant), choisie automatiquement au lancement (décision du 29.11.2026) |
| 0.8 | Test de sauvegarde | Le fichier écrit une valeur, la relit à la réouverture et affiche « Sauvegarde OK » |
| 0.9 | Mode test (A1) | Panneau d'infos activable dans `CONFIG` |
| 0.10 | Versions | Dossier `versions/` dans le projet, dépôt GitHub si O1 |

Réglages ajoutés : qualité graphique, mode test.

Test de Sam, sur la machine de référence (son PC), wifi coupé, puis si possible sur le PC de Maël :

– Double-clic sur `index.html` : la scène s'ouvre dans Chrome.

– Noter le nombre d'images par seconde affiché.

– Appuyer sur Espace, les flèches, Entrée, Échap et P : chaque touche s'affiche, la page ne bouge pas.

– Fermer Chrome et rouvrir le fichier : « Sauvegarde OK » s'affiche.

– M'envoyer une capture d'écran.

Validé quand : tout fonctionne et la scène tourne à 60 images par seconde en qualité « Beau » sur la machine de référence.

**Étape 0 validée par Sam le 29.11.2026** (version d, `versions/archives/etape-0/`). Résultats sur la machine de référence, dans Chrome : 59,1 images par seconde en moyenne, carte graphique 8,1 ms par image, processeur 1,0 ms, touches, pause, plein écran et sauvegarde OK. Environ 1 image ratée par seconde, attribuée à Windows et Chrome (le jeu n'utilise que la moitié de la limite).

**Critère de fluidité retenu pour toutes les étapes (décision du 29.11.2026)** : mesure de 30 s du mode test, sans toucher à rien, dans Chrome. Moyenne d'au moins 58 images par seconde et temps de la carte graphique d'au plus 12 ms par image (marge pour le décor).

### Étape 1 – Sensation de glisse

Objectif : piloter la planche doit être agréable. Tout le reste du jeu repose là-dessus.

| N° | Sous-tâche | Détail |
|---|---|---|
| 1.1 | Planche, foil et personnage | Formes simples. Le personnage plie les jambes à chaque coup de pompe |
| 1.2 | Pompage ~~à cadence idéale~~ **en salves (décision de Sam du 29.11.2026, version 1d)** | 2 ou 3 coups rapides, puis on laisse glisser. Pomper fait accélérer, pas monter ; plus on va vite, plus on glisse longtemps. Au-delà de 4 coups d'affilée ou en tapant trop vite : coups peu efficaces |
| 1.3 | Hauteur de vol | La planche monte avec la vitesse, redescend quand on ralentit et touche l'eau sous un seuil : chute. **Jauge de hauteur du foil (décision du 29.11.2026)** : trop haut, l'aile sort de l'eau et on tombe ; trop bas, la planche touche l'eau et freine. **Réglage de la hauteur (décidé par Sam le 29.11.2026, au plus proche des sensations réelles)** : la vitesse fait monter la planche, ↓ « appuie sur le pied avant » et la fait redescendre |
| 1.4 | Jauge et vitesse | Vitesse en km/h et texte du rythme (Salve, Glisse…, Pompe !, Laisse glisser, Trop vite). La jauge en 3 zones est supprimée (version 1d) |
| 1.5 | Aide au rythme (A2) | Très discrète (version 1d) : 3 petits points pour les coups de la salve, barre de réserve de glisse, points qui clignotent avec un petit « toc » quand il faut relancer |
| 1.6 | Virages | ← → avec inclinaison du personnage, petite perte de vitesse en virage serré (D10) |
| 1.7 | Saut | **Ctrl** (décision de Sam du 29.11.2026, au lieu de ↑) : saut simple d'environ 1 m, perte de vitesse, délai minimum entre deux sauts, pas de pompage en l'air. **↑ = pied arrière : la planche monte** (symétrique de ↓) |
| 1.8 | Chute et relance | Gerbe d'eau, personnage à l'eau, relance selon D3 |
| 1.9 | Caméra | Derrière et un peu au-dessus, suit en douceur, recule légèrement avec la vitesse |
| 1.10 | Sensation de vitesse | Sillage et gerbe au niveau du mât, quelques repères flottants pour voir qu'on avance |
| 1.11 | Énergie (décision du 29.11.2026) | Jauge de fatigue des jambes : chaque coup de pompe en consomme un peu, elle se recharge quand on glisse sur une vague. **Énergie vide (décidé par Sam le 29.11.2026) : « jambes lourdes »**, les coups de pompe rapportent beaucoup moins jusqu'à la recharge sur une vague |
| 1.12 | Houle (décision du 29.11.2026) | Petites vagues de houle visibles. Glisser dessus donne de la vitesse gratuite et recharge l'énergie |

Réglages ajoutés : cadence idéale (départ proposé : 2 appuis par seconde, **ramené à 1 coup par seconde le 29.11.2026, voir plus bas**), marge tolérée, poussée par coup, vitesse max (départ proposé : 20 km/h), vitesse minimale de vol, hauteur trop haute et trop basse, freinage quand la planche touche, énergie par coup de pompe et recharge sur la vague, taille, espacement et vitesse de la houle, gain de vitesse sur la vague, perte au saut, délai entre deux sauts, vitesse de rotation, perte en virage, durée à l'eau, élan de relance, durée de protection. Toutes ces valeurs de départ sont à régler au test.

Test de Sam :

– Sans aide, trouver le bon rythme en moins de 30 s grâce à la jauge.

– Tenir 1 minute sur le foil.

– Arrêter de pomper : la planche ralentit, touche l'eau, et on tombe en quelques secondes, pas d'un coup.

– Monter trop haut : l'aile sort, on tombe. Voler trop bas : la planche touche et freine. La jauge de hauteur prévient avant.

– Pomper longtemps sans vague : l'énergie baisse. Glisser sur une vague : elle remonte et on gagne de la vitesse sans pomper.

– Pomper le plus vite possible : la jauge passe en « trop vite » et on ne va pas plus vite qu'au bon rythme.

– Tourner : virages ronds, pas de demi-tour sur place.

– Sauter : la perte de vitesse se voit, impossible d'enchaîner les sauts.

– Après une chute, on repart sans retomber aussitôt.

– Espace, une flèche et ↑ en même temps : les 3 touches répondent sur le clavier de Maël.

**Livrée le 29.11.2026** (`versions/archives/etape-1/`, fiche de test jointe). Réglages ajustés par simulation avant envoi : élan de relance porté à 0,7 × la vitesse max (D3 proposait 0,5 : on retombait aussitôt), recharge de l'énergie seulement quand on se laisse porter par la vague sans pomper (sinon la jauge ne baissait jamais). Planche, foil et personnage dessinés avec des formes arrondies et fines (demande de Sam du 29.11.2026).

**Version 1b du 29.11.2026 : pompage rapproché du réel** (`versions/archives/etape-1b/`, analyse et sources dans `recherche/ANALYSE-POMPAGE.md`, 2 vidéos YouTube + 5 articles demandés par Sam). Sam a validé le 29.11.2026 toutes les propositions P1 à P6 :

| N° | Changement | Source |
|---|---|---|
| P1 | Bon rythme en croisière : 1 coup par seconde (au lieu de 2), marge ± 25 % | Cadence mesurée image par image dans la vidéo d'Hadou Brunner (cycle de 1,05 à 1,13 s) ; MACkite |
| P2 | Bon rythme plus rapide quand on va lentement : 1,4 coup/s sous 14 km/h, 1,0 au-dessus de 18 km/h | MACkite (le 1,4 est une estimation, à vérifier au test) |
| P2b | Poussée et énergie par coup ×2 (mêmes vitesses, ~40 s d'énergie) ; repos sur la vague après 1,5 s sans pomper ; poussée « trop vite » 0,12 | Calcul, simulation |
| P3 | Rester haut sur le mât (≥ 0,30 m) : −15 % de frein | Oskar Johansson |
| P4 | Planche à plat (tangage 0,02) ; « dauphin » visible quand on pompe trop vite | Vidéo Sup Passion 4:09, Hadou 13:35, Oskar Johansson |
| P5 | Coups à 50 % pendant 1 s après le départ, message « Glisse d'abord » | Hadou 9:51 |
| P6 | Gestes : cycle continu flexion → extension, pieds à 38 cm, genoux toujours fléchis, dos droit, tronc qui suit, bras en balancier, talon arrière levé à l'extension, tête vers l'avant | Sup Passion 2:09–5:16 et 5:46, Hadou 7:46, Oskar Johansson, MACkite |

**Version 1c du 29.11.2026** (`versions/archives/etape-1c/`), retours de Sam sur la 1b :
– ↑ ne fait plus sauter : c'est le pied arrière, la planche monte (et freine un peu). Le saut est gardé sur **Ctrl** (choix de Sam ; pas Maj, qui ouvre les « touches rémanentes » de Windows après 5 appuis), hauteur portée à 1 m.
– Rythme plus facile : tolérance ± 40 % (au lieu de 25 %), cadence lente 1,25 (au lieu de 1,4), grande cible « Appuie au vert » qui repart à chaque coup, tic plus fort. Simulation : un rythme irrégulier autour d'1 coup/s reste « bon » 50 fois sur 58.
– Gestes revus d'après les images (Arthur, vidéo Sup Passion 4:12 ; Hadou 9:25 et 13:44) : genoux qui plient jusqu'à ~55° puis jambes presque tendues, buste penché en avant depuis les hanches (dos droit), bras presque tendus, mains basses, qui partent vers les genoux à la flexion. Cadence d'Arthur : entre 1 et 1,5 coup/s (mesure moins nette, la caméra bouge).

**Version 1d du 29.11.2026** (`versions/archives/etape-1d/`), demande de Sam : « deux ou trois fois rapide, je laisse glisser », la gestion haut-bas plus facile.
– Pompage en salves (remplace la cadence idéale continue du 25.11.2026 et la cible « Appuie au vert » de la 1c) : coups d'une même salve espacés de moins de 0,8 s, 1er coup à 70 %, coups 2 à 4 à 100 % (0,6 m/s), au-delà 35 %, trop rapprochés (< 0,22 s) 0,12 m/s et « dauphin ».
– Freinage presque constant (0,30 + 0,008 v²) : plus on va vite, plus on glisse longtemps.
– Hauteur : la planche revient d'elle-même à 0,32 m quand la vitesse dépasse 13 km/h, descend en dessous ; pomper ne la fait plus monter ; aile qui sort à 0,72 m (au lieu de 0,62), 1,5 s collé à l'eau avant de tomber (au lieu de 1 s).
– Simulation : salves de 2 ou 3 coups relancées sous 15-16 km/h = aucune chute en 90 s, hauteur entre 0,26 et 0,40 m, énergie qui tient (repos sur les vagues) ; 1 coup/s continu = jambes lourdes à 36 s ; pompage sans arrêt à 2 coups/s = jambes lourdes à 12 s ; rien = chute en 5 s.

**Version 1e du 29.11.2026** (`versions/archives/etape-1e/`), demande de Sam : virages plus secs, plus courts, plus joueurs ; chaque coup accélère plus, pour mieux sentir salves et plages de glisse. Rotation 1,25 → 2,1 rad/s (tour complet en 3 s, rayon ~2,4 m à 18 km/h), réponse du virage 2 fois plus vive, perte en virage 6 → 7 %/s, inclinaison 0,38 → 0,5 ; poussée par coup 0,60 → 0,85 m/s (~+3 km/h) ; vitesse max 20 → 24 km/h (27 sur une vague) ; caméra un peu plus vive. Simulation : salves = aucune chute en 90 s, même en virage permanent ; pompage continu = chute quand les jambes sont vides (22 à 48 s) ; rien = chute en 7 s.

**Version 1f du 29.11.2026** (`versions/archives/etape-1f/`), décision de Sam « vitesses réelles proposées » (sources : `recherche/VITESSES-PUMPFOIL.md` ; pas de « Fireball 1301 » chez Axis, référence prise : Fireball 1350 et record PNG 1310 à 15,9 km/h) : vitesse max 24 → 19 km/h (22 sur une vague), poussée par coup 0,85 → 0,36 m/s (≈ +1,3 km/h, salve de 3 ≈ +3,5 km/h), freinage 0,22 + 0,003 v² (glisse ≈ −1 km/h/s), chute sous 11 km/h, « Pompe ! » sous 14 km/h, départ ≈ 15 km/h. Réglages ajoutés en simulation pour qu'arrêter de pomper fasse toujours tomber : gain de vague 0,6 → 0,25, perte en remontant 0,25 → 0,7, coup trop rapide 0,02 m/s, perte en virage 7 → 3 %/s. Simulation : salves = aucune chute en 90 s ; virage permanent avec salves = chute vers 53 s ; rien = chute en ~11 s ; Espace à toute vitesse = chute en ~10 s ; 1 coup/s continu = jambes lourdes à 36 s.

**Version 1n du 29.11.2026** (`versions/archives/etape-1n/`), retours de Sam sur la 1m (« la planche reste toujours horizontale », bras d'après les vidéos, « un tout petit peu plus de houle ») : tangage 0,08 → 0,14 rad (plan réel V1 5:13), roulis 0,04 → 0,09, pilonnement 5 cm, corrections permanentes en glisse (`correctionTangage` 0,025, `correctionRoulis` 0,05), planche qui suit la pente de la houle (`suiviHoule` 0,8), corps qui reste droit (chevilles absorbent 70 %) ; bras : coudes pliés en glisse, `avanceBras` 0,1 s, `brasEquilibre` ; houle qui porte 0,15 → 0,20 m (simulation 90 s : ≈ 40 % de coups en moins quand on tient la vague, vague portée jusqu'à 15-22 s) ; touche C = caméra de côté. **Le vol hors vague est inchangé, mais la houle plus haute change le surf de vague (demande de Sam).**

**Version 1m du 29.11.2026** (`versions/archives/etape-1m/`), demande de Sam (« la planche suit les pieds et oscille légèrement ; gestes et bras au plus près de la réalité ») : mesures image par image dans les 2 vidéos (`recherche/ANALYSE-POMPAGE.md` § 1m). Planche : tangage ± 4,6° (`tangagePompe` 0,02 → 0,08 ; nez en haut en pliant, nez en bas en se redressant), pilonnement 3 cm, roulis 2,3°, lissés ; dauphin 0,09 → 0,20 rad. Geste : coup isolé 0,5 → 0,9 s (`dureeCoupSeul`), `partFlexion` 0,4 → 0,55, `flexionPompe` 0,5 → 0,6 ; bras à angles mesurés (`brasGlisse`, `brasFlexion`, `brasExtension`, `ecartBras`). Vol inchangé (rejeu des touches identique à la 1l). Comparaison : `versions/etape-1m/comparaison-video-jeu.png`.

**Version 1l du 29.11.2026** (`versions/archives/etape-1l/`), retour de Sam sur la 1k (« les sensations de la version précédente étaient mieux… il ne vole plus ») : vol par défaut remis comme en 1g-1i (aile Course : rappel 0,8, plus de montée en virage ; niveau Normal : fatigue ×1, « toc » ; à-coup de caméra coupé, gerbe plus discrète) ; saut automatique au bord du ponton en Découverte et Normal (un seul Entrée suffit) ; départ en eau profonde plus tolérant en Normal (± 0,3 s). Cause probable du « ne vole plus » : un seul appui sur Entrée → chute au bout du ponton → départ en eau profonde trop exigeant (en attente de confirmation de Sam).

**Version 1k du 29.11.2026** (`versions/archives/etape-1k/`), F18 et F5 (Q7) : 3 niveaux choisis au ponton avec N (`CONFIG.difficultes`) : Découverte (aide + « toc », fatigue ×0,5, décrochage −1,5 km/h, 3 s avant la chute, eau profonde tolérante, saut jusqu'à 0,9 m après le bout), Normal (défaut : aide sans « toc », fatigue ×0,8), Pratiquant (sans aide, fatigue ×1, chute en 0,8 s, rythme d'eau profonde exigeant). F5 : petite gerbe et à-coup de caméra à chaque coup, calme en glisse. Fin du bloc « sensations » : prochaine étape = test par 2 pratiquants, puis rendez-vous Maël n° 1.

**Version 1j du 29.11.2026** (`versions/archives/etape-1j/`), F12 (Q8) : deux ailes aux noms inventés, caractéristiques réelles (`recherche/AILES.md`) : « Aile Découverte 2100 » (Axis PNG 1310 : 2 080 cm², allongement 8,5 ; décrochage calculé ≈ 9 km/h, poussée 0,42, freinage 0,28, max 17 km/h, hauteur stable) et « Aile Course 1350 » (Axis Fireball 1350 : 1 309 cm², allongement 13,9 ; décrochage 11, glisse meilleure, hauteur moins stable, monte en virage serré). Touche A au ponton. Change D8 (le matériel influe maintenant sur la glisse).

**Version 1i du 29.11.2026** (`versions/archives/etape-1i/`), F1 complet (Q6) d'après Mackite et Surf-Magazin (`recherche/DEPARTS.md`) : accroupi, mains sur les bords, foil dans l'eau ; ponton abaissé à 48 cm (≈ 2/3 du mât) ; Entrée = course de 2,8 m (accélération 2,7 m/s², estimation), Entrée ou Ctrl = saut ; vitesse de départ = vitesse de course (≈ 14 km/h au bord) ; trop tôt = départ lent, trop tard = chute du bout du ponton.

**Version 1h du 29.11.2026** (`versions/archives/etape-1h/`), bloc « sensations » du cahier des charges (F3, F2) : après une chute, 2 s dans l'eau, remontée sur la planche (3 s), puis départ en eau profonde (planche dans l'eau, Espace au bon rythme ≈ 2,2 coups/s, poussée qui baisse quand on s'écarte du rythme, décollage à 12 km/h, ≈ 14 coups et 6 s au bon rythme). Les jambes récupèrent dans l'eau. Remplace la relance automatique (D3). Technique non trouvée dans les sources (`recherche/DEPARTS.md`) : chiffres estimés, à faire juger par les testeurs.

**Version 1g du 29.11.2026** (`versions/archives/etape-1g/`), retours de Sam sur la 1f :
– Glisse un peu moins facile : en 1f, la houle donnait de la vitesse gratuite en cachette (on gagnait 100 % en descendant une vague et ne perdait que 70 % en remontant, sur les 5 vagues). Maintenant vraie formule de la pente (on perd autant qu'on gagne) et freinage 0,22 → 0,25 : glisse ≈ −1 km/h par seconde.
– Attraper une vague (demande de Sam) : seule la grande houle pousse (12 m entre crêtes, 30 cm de haut, ≈ 15,6 km/h, venant de 12°). En restant dans sa face à sa vitesse, on la surfe sans pomper et les jambes se reposent. Houle en séries (4 vagues par série, la série avance 2 fois moins vite que les vagues) : une vague porte 10 à 20 s puis s'essouffle. gainVague 0,6 (réglage de jeu : à 1, la physique pure, on surfait sans fin).
– Départ du ponton avancé depuis l'étape 3.2, en version simple : ponton en bois de 14 m, « 3, 2, 1, Partez ! », Entrée = lancer la planche et sauter (0,75 s), atterrissage à 14 km/h (estimation, au-dessus du décrochage), faux départ = 2 s bloqué après « Partez ! ». Entrée en glisse = retour au ponton. Restent pour les étapes 2-3 : beau ponton de l'hôtel, adversaires, chrono. Après une chute, on repart toujours dans l'eau.
– Simulation (2 essais) : salves dans le sens de la houle = 27 coups en 90 s, 0 chute, jusqu'à 19 s de surf d'affilée ; en travers ou contre la houle = 95 à 110 coups, jambes lourdes vers 40-60 s, 1 à 2 chutes ; rien = chute en 9 à 11 s ; Espace à toute vitesse = chute en 11 s.

Simulation de la 1b : en suivant le bon rythme, pas de chute avant que l'énergie soit vide (~53 s en ligne droite, aucune chute en se reposant sur les vagues) ; 2 coups/s (« trop vite ») : chute vers 16 s ; 0,6 coup/s : chute en ~6 s ; arrêt du pompage : chute en ~6 s.

**Rendez-vous Maël 1** : 10 minutes de jeu, en lui donnant seulement les touches. Noter : trouve-t-il le rythme ? S'amuse-t-il ? A-t-il mal au doigt ? Veut-il continuer ?

Validé quand : toi et Maël trouvez le pilotage agréable. Sinon, on règle et on reteste avant d'aller plus loin.

### Étape 2 – Lagon de Bora Bora

Plan détaillé proposé le 29.11.2026 (versions 2a à 2f, budget de fluidité, questions E1-E6) : `plan/ETAPE-2-PLAN.md`, **validé par Sam le 29.11.2026** avec toutes les recommandations (E1 inspiré, E2 fin de matinée, E3 ≈ 600 × 400 m, E4 fonds peu profonds en décor seulement, E5 eau d'abord, E6 avis de Maël après 2b).

**Version 2a du 29.11.2026** (`versions/archives/etape-2a/`, commencée avant la validation de l'étape 1 sur accord de Sam) : eau du lagon par zones, `CONFIG.lagon` (carte inspirée de Bora Bora : plan d'eau ≈ 600 × 400 m, plateaux de sable 1,1-1,3 m et trous 5-7 m dans le plan d'eau, patates de corail, bancs de sable autour des îlots, lagon qui descend vers le large, chenal de 16 m autour de la future île (900, 620), barrière de corail en ellipse avec écume, océan 80 m). Profondeur calculée dans le shader de l'eau ; calculs coûteux limités par la distance. Rendu logiciel : ≈ 14 % plus lent que la 1n (mesure réelle à faire par Sam). Fonds peu profonds = décor seulement (E4).

**Version 2a2 du 29.11.2026** (`versions/archives/etape-2a2/`, **pump validé par Sam** le 29.11.2026 : « garde ce pump ») : correction du geste de pompage demandée par Sam (« le geste s'est inversé ») et revue sur la vidéo V1 4:46-4:48 (Arthur de face, 286,0-288,2 s). Nouveau cycle : l'appui sur Espace lance la **montée** (jambes qui se tendent, bras qui montent en s'écartant le long de la planche jusqu'à ≈ 35° sous l'horizontale, hanches 7 cm vers l'avant, buste qui se redresse, nez de la planche qui monte), puis **repli souple** (bras qui redescendent devant les genoux, flexion 0,32 au lieu de 0,60 : on ne s'assoit plus), puis glisse. Réglages dans `CONFIG.gestes` (brasExtension, avanceCorps, redressBuste, partFlexion). Vol inchangé (rejeu des touches identique à la 2a). Comparaison : `versions/archives/etape-2a2/comparaison-geste-video-jeu.png`.

**Version 2a3 du 29.11.2026** (`versions/archives/etape-2a3/`, demandes de Sam) : virages = flexion en plus (`gestes.flexionVirage` 0,30 × virage) ; virage serré (flèche maintenue > 0,5 s, `grabApres`) = la main arrière attrape le bord côté orteils (comme le rail grab du surf ; pas de source pump foil, choix à confirmer par Sam). Coup plus sec (`attaqueMontee` 0,35, `lissageGeste` 20). Sensation d'accélération et de ralentissement par la caméra (champ de vision +0,55°/km/h au-dessus de 11 km/h, +2°/(m/s²), recul 0,30 m/(m/s²)) et un son de glisse (`sonGlisse`). Vitesses et physique inchangées (rejeu identique à la 2a2).

**Version 2a4 du 29.11.2026** (`versions/archives/etape-2a4/`, demandes de Sam) : pump plus fort, **changement de physique demandé par Sam** (`glisse.pousseeCoup` et aile Course 0,36 → 0,44 m/s, aile Découverte 0,42 → 0,50 ; vitesses max inchangées 19/22 km/h) ; virages plus bas (`flexionVirage` 0,50, `grabFlexion` 0,95) ; départ du ponton revu : course tournée vers l'avant (`ponton.rotationCourse` 0,9 rad), vraies foulées, les deux mains sur le bord de la planche (`mainAvant`/`mainArriere`), saut sur la planche en gardant les mains dessus (`hauteurSaut` 0,30 m), mains lâchées dans le dernier quart du saut. Dessin du départ seulement : distances et vitesses de course inchangées (rejeu : même vitesse au bord, 13,1 km/h).

**Version 2a5 du 29.11.2026** (`versions/archives/etape-2a5/`) **validée par Sam le 29.11.2026 (« TOUT BON »)** ; **étape 1 et eau 2a considérées validées le 30.11.2026** (« lance la suite » de Sam, lu comme le choix « Oui, lance la 2b ») : Sam ne voyait pas de différence sur le départ de la 2a4. Vérifié avec la caméra du jeu : le coureur était trop petit et le saut restait groupé, pieds joints. Corrections : caméra de côté au ponton (`ponton.cameraCote`), qui repasse derrière pendant le saut ; saut en foulée, pied arrière posé d'abord (`posePiedArriere` 0,55) puis pied avant (`posePiedAvant` 0,80), mains sur la planche jusqu'au deuxième pied (Mackite : pied arrière d'abord). Physique identique à la 2a4. LEÇON : vérifier chaque changement visuel avec la caméra du jeu, avant/après côte à côte.

**Version 2b du 30.11.2026** (`versions/archives/etape-2b/`) : `CONFIG.decor` : montagne centrale en (900, 620) (deux sommets, 215 et 170 m, roche à falaises, collines et ravines, plage), 7 motus sur la barrière couverts de cocotiers, 3 petits îlots près du plan d'eau (sur les bancs de la 2a), cocotiers en « instances » qui se balancent (calcul dans la carte graphique), rouleaux blancs sur la barrière (discrets depuis l'eau), brume légère (FogExp2 0,0003). Contrôle : vol identique (rejeu avec horloge remise à 0), rendu logiciel ≈ 17 % plus lent que la 2a5. Mesure de Sam le 30.11.2026 (Chrome, machine de référence, montagne en partie à l'écran) : **60,0 i/s en moyenne, 58 au pire (1 %), 0 image ratée, carte graphique 11,2 ms (max 12,9), processeur 1,3 ms → critère tenu**, marge ≈ 0,8 ms. Avis de Sam : décor « trop grossier, doit être plus joli » (précision demandée).

**Version 2b2 du 30.11.2026** (`versions/archives/etape-2b2/`), un seul sujet, la montagne (choix G1-G6 de Sam, `plan/ETAPE-2-PLAN.md` § 7, + « inspire-toi du rendu visuel de Virtual Regatta ») : massif vert en arêtes (facteur de crête), gros bloc de roche à parois presque verticales au sommet (esprit Otemanu), second sommet à gauche, même taille (≈ 300 m) ; matière : forêt sombre variée, roche en couches irrégulières et traînées verticales, creux assombris (occlusion calculée sur le maillage), couleurs franches et peu de brume. Titre « Étape 2 – le lagon ». Contrôle : photos réelles / 2b / 2b2 côte à côte avec la caméra du jeu (`comparaison-montagne.png`), vol identique (rejeu), rendu logiciel ≈ 11 % plus lent que la 2b → risque de dépasser 12 ms (marge 0,8 ms) : mesure de Sam attendue. Suite : 2b3 cocotiers et îlots, puis 2c. Mesure de Sam le 30.11.2026 (Chrome, machine de référence) : **59,6 i/s en moyenne, 58 au pire (1 %), 2 images ratées, carte graphique 11,5 ms pendant la mesure (max 13,0), processeur 1,2 ms → critère tenu**, marge ≈ 0,5 ms ; mais la montagne n'est pas à l'écran sur la photo (vue vers les motus) : 2e photo de Sam (montagne en grand à l'écran, lecture en direct) : carte graphique 10,7 ms (max 13,6), 60 i/s → **coût de la montagne jugé OK**, mesure 30 s non refaite (même ligne que la 1re photo). **2b2 validée par Sam le 30.11.2026** (« non ça va », « la suite ») : rien à changer sur la montagne. Lancement de la 2b3 (cocotiers et îlots).

**Version 2b3 du 30.11.2026** (`versions/archives/etape-2b3/`), un seul sujet, cocotiers et îlots (photos réelles : `recherche/photos-cocotiers.jpg`, Wikimedia Commons) : `CONFIG.decor.cocotiers` (palmes à folioles en texture dessinée, pliées en V : 4 jeunes, 14 adultes, 6 vieilles, 1 morte ; tronc gris annelé élargi au pied, 6 noix, courbure propre à chaque cocotier calculée dans la carte graphique, transparence des folioles) ; îlots : plage en mètres (`ilotsDetail` : 9 m motus, 5 m îlots), sable mouillé, canopée bosselée plus claire en haut. Défauts trouvés et corrigés : triangles des îlots à l'envers (bord gris-blanc depuis la 2b) et sable grisé par la forte lumière du ciel (`lumiereCiel` 0,35 et `eclatSable` 3,2, sur le sable seulement). Couleurs de la montagne inchangées. Contrôle : vol identique (rejeu), photos / 2b2 / 2b3 côte à côte (`comparaison-cocotiers.png`), rendu logiciel ≈ 9 % plus lent que la 2b2 → risque de dépasser 12 ms (marge 0,5 ms) ; secours prévu : cocotiers lointains simplifiés. Sam le 30.11.2026 : « ok avance sur le jeu » (pas de mesure ni d'avis détaillé).

**Version 2c du 30.11.2026** (`versions/archives/etape-2c/`) : la 2c du plan est découpée en trois versions (règle « un sujet par version ») : **2c hôtel**, puis ponton, puis plage. Hôtel (`CONFIG.decor.hotel`, photos réelles `recherche/photos-hotel.jpg`) : 12 bungalows en instances (pilotis, plancher et terrasse à garde-corps, murs en clins, baie vitrée, toit de pandanus à 4 pans à bord bas et épais, texture dessinée), passerelle de la plage de l'île vers le large puis 2 bras, petites passerelles vers chaque bungalow ; zone d'eau peu profonde (1,6 m, décor) autour de l'hôtel dans `lagon.zones`. Contrôle : vol identique (rejeu), photos / 2b3 / 2c côte à côte (`comparaison-hotel.png`). Rendu logiciel : 2b2 2,46 → 2b3 2,13 → 2c 2,03 i/s (≈ −17 % au total) → **mesure de Sam indispensable avant d'ajouter du décor**.

**Décision de Sam du 30.11.2026 (15:55)** : « une version prête à jouer complète comme demandé » → **V1 bêta livrée d'un coup** (choix « Tout d'un coup ») : étapes 3 à 10 en une seule version (menus, départ, 6 bouées, obstacles et vies, 4 adversaires, podium, personnage, son, sauvegarde), allégée là où c'est indiqué dans le message du 30.11, puis corrections version par version. Mis de côté : beau ponton, plage, poissons, réglages fins de qualité. Questions V1-V7 posées en une fois ; **Sam : « ok pour toutes tes reco » (30.11.2026 15:56)** : V1 tracés par Claude, V2 caractères provisoires (Tom Tornade rapide mais tombe souvent, Rocket Léo roi du départ, Nina Turbo régulière, Max Requin serre les bouées), V3 noix de coco + tortues + raies en petit nombre, V4 aile et niveau dans le menu (Normal par défaut), V5 entraînement ≈ 2 min et course 1 ≈ 2 min 30 (6 bouées), V6 musique générée, V7 personnage comme la fiche.

**V1 bêta livrée le 30.11.2026** (`versions/archives/etape-v1beta/`, zip, FICHE-DE-TEST.md, apercu-v1-beta.png ; 2c archivée). Contenu : menus (accueil, personnage, choix course/aile/niveau, pause, podium, course perdue), entraînement + course 1 (course 2 verrouillée, prochaine version), 6 bouées à gauche (validées à ≥ 110° autour de la bouée, à < 30 m ; manquée = 5 s bloqué puis eau profonde), flèche de guidage, obstacles (noix, tortues, raies ; Ctrl pour sauter), 3 vies, 4 adversaires (CONFIG.adversaires, élastique ± 5 %), podium avec temps estimés (D5), son et musique générés (M), sauvegarde complète (foilracer.v1), panneau de test sur la touche I. Tracés : entraînement ≈ 2:00-2:15, course 1 ≈ 2:25-2:45 (robot). Réglage adversaires : robot sans faute 1er de 4-8 s, une chute → 2e-3e. Vol identique à la 2c. Coût en rendu logiciel : comme la 2c seul, ≈ −9 % avec 4 adversaires proches. À faire : mesure réelle de Sam, avis Sam et Maël, puis corrections version par version.

**Demande de Sam du 01.12.2026 (08:19)** : « améliorer le design et le graphisme des personnages et des planches ; améliorer le mouvement du départ de ponton, du virage serré et du saut avec grab ; inspire-toi des photos ». Plan en 3 versions (1b dessin, 1c départ ponton, 1d virage serré + saut avec grab) et questions Q1-Q5 ; **Sam : « ok pour tout » (09:20) + 9 photos** (`recherche/photos-sam-2026-12-01/`) : style réaliste, grab automatique au saut, ordre 1b-1c-1d, mesure de la V1 d'abord.

**Version 1b livrée le 01.12.2026** (`versions/archives/etape-v1-1b/` — nom choisi pour ne pas confondre avec l’ancienne 1b de l’étape 1 —, zip, FICHE-DE-TEST.md, comparaison-1b.png ; V1 bêta archivée). Un seul sujet, le dessin : planche presque rectangulaire en carbone (bords à la couleur du joueur, flèche, nom « FOIL RACER », pad gris à losanges), mât 14 cm avec nom, aile avant dessinée d'après CONFIG.ailes (Course 1,35 m fine, Découverte plus large ; adversaires : Course), stabilisateur gris ; personnage avec visage peint (yeux, sourcils, nez, oreilles), cheveux à mèches (longs pour les filles), lycra de course à dossard (joueur 1, adversaires 2-5), short de bain évasé à bande, mains avec pouce, pieds plats, casque haut sur le front (CONFIG.gestes.teteVersNez = 1,15 : tête tournée vers le nez). Vol identique à la V1 bêta (rejeu), courses du robot normales, coût logiciel identique (150 dessins/image au lieu de 122). À faire : avis de Sam, mesure réelle, puis 1c (départ ponton) et 1d (virage serré + saut avec grab).

Objectif : un décor qui donne envie de jouer, sans perdre en fluidité.

| N° | Sous-tâche | Détail |
|---|---|---|
| 2.1 | Eau du lagon | Turquoise et transparente, fond de sable visible, plus foncée vers le large, vaguelettes animées, houle visible (1.12), reflets du soleil. Le plus beau et réaliste possible (décision du 29.11.2026) |
| 2.2 | Ciel et lumière | Ciel tropical, soleil, légère brume à l'horizon |
| 2.3 | Île et motus | Montagne centrale, îlots de sable avec cocotiers, barrière de corail plus claire |
| 2.4 | Hôtel et ponton | Bungalows sur pilotis, ponton de départ (un ponton simple existe depuis la version 1g : à remplacer par le beau) |
| 2.5 | Vie sous l'eau | Bancs de petits poissons tropicaux et quelques coraux, en décor seulement |
| 2.6 | Limite du plan d'eau | Si on s'éloigne trop, demi-tour automatique en douceur |
| 2.7 | Niveaux de qualité | « Beau » tient 60 images par seconde sur la machine de référence. « Ultra » ajoute des détails (reflets, ombres, densité) sur un PC plus puissant |

Le décor s'inspire du lieu réel, jamais d'un jeu existant.

Test de Sam :

– M'envoyer 2 captures : au ponton et en pleine glisse.

– Critère de fluidité respecté en « Beau » sur la machine de référence (au moins 58 images par seconde, carte graphique au plus 12 ms).

– Partir tout droit vers le large : on est ramené sans bug.

– Les poissons et le fond ne gênent pas la lecture de la surface.

Maël : son avis sur le décor. Ce qu'il aimerait en plus va dans la liste « Plus tard » si c'est hors fiche.

Validé quand : vous trouvez ça beau, et c'est fluide.

### Étape 3 – Parcours, bouées et course d'entraînement

Objectif : une course complète, seul, chronométrée.

| N° | Sous-tâche | Détail |
|---|---|---|
| 3.1 | Format de course | Chaque course est décrite par des données : ponton, 6 bouées dans l'ordre, arrivée, obstacles, niveau des adversaires. Ajouter une course revient à ajouter des données, ce qui prépare les courses 2 à 5 |
| 3.2 | Départ (modifié le 29.11.2026 ; essai simple avancé dans la version 1g) | Coureur debout sur le ponton, planche dans les mains. « 3, 2, 1, partez » à l'écran. À « partez », Entrée : il lance sa planche à l'eau et saute dessus, puis Espace et flèches. Entrée avant « partez » : faux départ, 2 s bloqué |
| 3.3 | Bouées | 6 bouées numérotées, la suivante mise en évidence, validée quand on l'a contournée par la gauche (D1) |
| 3.4 | Bouée manquée | Détectée dès qu'on la dépasse sans l'avoir contournée : message, 5 s bloqué sur place sans tomber, puis on continue vers la suivante |
| 3.5 | Flèche et chevrons | Flèche à l'écran vers la bouée suivante, puis l'arrivée. Chevrons courbes autour de la bouée qui montrent de quel côté tourner, comme dans un jeu de voiture (demande de Sam) |
| 3.6 | Arrivée | Ligne entre deux mâts devant le ponton (D6), le chrono s'arrête |
| 3.7 | Affichage | Chrono, vitesse, jauge de rythme, jauge de hauteur, jauge d'énergie, flèche, compteur de bouées (A3) |
| 3.8 | Tracé d'entraînement | Grands virages faciles. Longueur calculée pour 2 min environ : 500 à 600 m à 15–18 km/h de moyenne (à régler) |
| 3.9 | Écran de fin provisoire | Temps réalisé, Entrée pour recommencer |

Réglages ajoutés : durée de blocage (5 s), nombre de bouées (6), distance de validation autour d'une bouée, durée du faux départ (2 s, à baisser à 1 s si frustrant).

Test de Sam :

– Faire un tour propre : 2 min environ.

– Appuyer sur Entrée avant « partez » : faux départ, 2 s bloqué. Après « partez » : le coureur lance la planche et saute dessus.

– Contourner une bouée par le bon côté : elle est validée. Par le mauvais côté, ou en la dépassant : « Bouée manquée », 5 s bloqué, puis on continue.

– Test du raccourci : un tour propre, puis un tour en ratant exprès 2 bouées. Le tour propre doit être le plus rapide.

– La flèche pointe toujours vers la bonne bouée.

Maël, en option : dessine le tracé de l'entraînement sur papier, tu m'envoies la photo.

Validé quand : un tour propre prend 2 min environ et tricher ne paie pas.

### Étape 4 – Obstacles et vies

Objectif : des obstacles qui demandent de l'attention, des chutes qui paraissent toujours justes.

| N° | Sous-tâche | Détail |
|---|---|---|
| 4.1 | Noix de coco | Flottent et dérivent lentement |
| 4.2 | Tortues et raies | Se déplacent sur des trajets simples, les raies plus vite que les tortues |
| 4.3 | Collision | Toucher un obstacle fait tomber. En saut, on passe au-dessus |
| 4.4 | Vies | 3 cœurs à l'écran. Chute (obstacle ou arrêt du pompage) : une vie en moins, recul de 2 m, relance (D3) |
| 4.5 | Course perdue | 3 vies perdues : écran « Course perdue », recommencer ou quitter |
| 4.6 | Lisibilité | Obstacles visibles assez tôt pour réagir (environ 2 s avant), jamais placés de façon inévitable |
| 4.7 | Entraînement guidé | Quelques obstacles faciles et consignes à l'écran : « Entrée pour lancer ta planche », « Appuie en rythme sur Espace », « Flèches pour tourner », « Ctrl pour sauter la noix de coco » (touche changée le 29.11.2026). Les jauges (rythme, hauteur, énergie) et la houle sont présentées une par une (décision du 29.11.2026). Vies selon D2 |

Réglages ajoutés : nombre de vies (3), recul après chute (2 m), vitesse des tortues et des raies.

Test de Sam :

– Chaque type d'obstacle s'évite en tournant et en sautant.

– Toucher un obstacle : plouf, une vie en moins, on repart 2 m derrière.

– Arrêter de pomper : chute, une vie en moins.

– 3 chutes : écran « Course perdue ».

– Aucune chute ne paraît injuste (obstacle surgi au dernier moment, impossible à éviter).

Validé quand : chaque chute est clairement « de ta faute ».

### Étape 5 – Adversaires et course 1

Objectif : 4 adversaires crédibles et une course 1 gagnable mais pas du premier coup.

| N° | Sous-tâche | Détail |
|---|---|---|
| 5.1 | Les 4 adversaires | Tom Tornade, Rocket Léo, Nina Turbo, Max Requin : couleurs distinctes, nom au-dessus de la tête |
| 5.2 | Pilotage | Ils contournent les bouées par la gauche, avec de petites variations de trajectoire (pas de file indienne) |
| 5.3 | Erreurs | Chutes et bouées ratées de temps en temps, avec les mêmes pénalités. Jamais éliminés : ils finissent toujours |
| 5.4 | Caractères (A4) | Un caractère par adversaire, choisi avec Maël |
| 5.5 | Collisions | Les coureurs se repoussent un peu, sans tomber |
| 5.6 | Départ groupé (modifié le 29.11.2026) | 5 coureurs debout sur le ponton, planche dans les mains. Les adversaires lancent leur planche à « partez », avec un petit temps de réaction variable et parfois un faux départ |
| 5.7 | Position | Classement en direct, de 1er à 5e |
| 5.8 | Course 1 | Tracé, obstacles et niveau des adversaires |
| 5.9 | Élastique (D9) | Léger, réglable, désactivable |

Réglages ajoutés : vitesse de chaque adversaire, fréquence de leurs chutes et bouées ratées, force de la poussée entre coureurs, force de l'élastique.

Test de Sam :

– 5 courses complètes : les 4 adversaires finissent toujours.

– On les voit tomber ou rater une bouée de temps en temps.

– Heurter un adversaire : on se repousse, personne ne tombe.

– Dépasser un adversaire : la position affichée change au bon moment.

– Noter le nombre d'essais qu'il te faut pour gagner la course 1.

Maël : choisit les caractères des adversaires. En option, dessine le tracé de la course 1.

Validé quand : la course 1 est gagnable, mais pas du premier coup.

### Étape 6 – Arrivée, classement et podium

Objectif : une fin de course qui récompense.

| N° | Sous-tâche | Détail |
|---|---|---|
| 6.1 | Fin de course | Quand tu passes la ligne, les adversaires restants finissent en accéléré (D5) |
| 6.2 | Podium | Les 3 premiers sur les marches avec nom et temps, caméra qui tourne autour |
| 6.3 | Classement complet | Les 5 coureurs et leurs temps, ta place mise en évidence |
| 6.4 | Suite | Recommencer ou revenir (le vrai menu arrive à l'étape 7) |

Test de Sam :

– Gagner : tu es sur la première marche.

– Finir 4e : podium sans toi, ta place affichée en dessous.

– Les temps sont dans le bon ordre.

**Rendez-vous Maël 2** : sa première vraie course. Noter : combien d'essais pour gagner ? Veut-il rejouer ? Qu'est-ce qui l'énerve ?

Validé quand : Maël veut rejouer.

### Étape 7 – Menus et pause

Objectif : on navigue dans tout le jeu sans jamais être coincé.

| N° | Sous-tâche | Détail |
|---|---|---|
| 7.1 | Accueil | Titre « Foil Racer » sur fond de lagon animé : Jouer, Personnage |
| 7.2 | Choix de la course | Entraînement, course 1 (cadenas tant qu'elle n'est pas débloquée), courses 2 à 5 grisées « bientôt » |
| 7.3 | Pause | Échap (et P selon D7) : reprendre, recommencer, quitter. Pause automatique si on change de fenêtre (A9) |
| 7.4 | Navigation | Tout au clavier : flèches et Entrée |
| 7.5 | Enchaînement | Accueil, personnage, choix de la course, course, podium, retour au choix |

Test de Sam :

– Faire tout le parcours sans toucher la souris.

– En pause, tout s'arrête, chrono compris.

– Quitter une course en cours ramène au menu proprement.

– Enchaîner 5 courses : pas de ralentissement.

Validé quand : aucun cul-de-sac dans les menus.

### Étape 8 – Création du personnage

Objectif : Maël se reconnaît dans son coureur.

| N° | Sous-tâche | Détail |
|---|---|---|
| 8.1 | Pseudo | 12 caractères maximum, pseudo vide refusé |
| 8.2 | Choix | Garçon ou fille, tenue (combinaison ou maillot, 3 ou 4 couleurs), planche (3 ou 4 modèles) |
| 8.3 | Hasard | Casque et cheveux tirés au hasard parmi 3 ou 4 de chaque |
| 8.4 | Aperçu | Le personnage tourne sur lui-même pendant les choix |
| 8.5 | En course | Ton personnage et ton pseudo en course, au classement et sur le podium |

Test de Sam :

– Créer 3 personnages différents : on les distingue en course et sur le podium.

– Pseudo vide ou trop long : refusé proprement.

Maël : choisit les couleurs et les modèles parmi mes propositions.

Validé quand : Maël reconnaît son personnage tout de suite.

### Étape 9 – Son

Objectif : un son qui accompagne sans fatiguer.

| N° | Sous-tâche | Détail |
|---|---|---|
| 9.1 | Démarrage | Le son démarre à la première touche (règle de Chrome) |
| 9.2 | Bruitages | Vagues, glisse du foil selon la vitesse, bips du compte à rebours et signal de départ, plouf, applaudissements, sons de bouée (A5) |
| 9.3 | Musique | Générée par le jeu, ou ton morceau libre de droits avec sa licence notée dans le fichier |
| 9.4 | Mixage | Musique sous les bruitages, coupée en pause, touche M (A6) |

Test de Sam :

– Chaque son arrive au bon moment.

– Pas de grésillement, volume confortable.

– En pause, la musique s'arrête.

Validé quand : Maël ne coupe pas le son au bout de 2 minutes.

### Étape 10 – Sauvegarde et déblocage

Objectif : la progression ne se perd jamais.

| N° | Sous-tâche | Détail |
|---|---|---|
| 10.1 | Contenu | Sous la clé `foilracer.v1` : pseudo, personnage, courses débloquées, meilleurs temps (A7) |
| 10.2 | Déblocage | Finir l'entraînement débloque la course 1 (D2). Top 3 en course 1 débloque la course 2, prête pour la phase suivante |
| 10.3 | Robustesse | Sauvegarde absente ou abîmée : le jeu démarre normalement |
| 10.4 | Effacer (A8) | Dans le menu, avec confirmation |

Test de Sam :

– Finir l'entraînement : la course 1 se débloque.

– Finir 3e de la course 1 : la course 2 apparaît débloquée.

– Fermer Chrome et rouvrir : pseudo, personnage et déblocages sont là.

– Effacer la sauvegarde : on repart de zéro.

Validé quand : la progression tient après un redémarrage du PC.

### Étape 11 – Équilibrage et finitions

Objectif : un jeu réglé, propre et prêt pour le test final.

| N° | Sous-tâche | Détail |
|---|---|---|
| 11.1 | Difficulté | Cibles proposées, à ajuster avec toi : un débutant finit l'entraînement au premier essai. Maël gagne la course 1 en 3 à 5 essais. Un débutant finit dans les 3 premiers en 5 essais environ |
| 11.2 | Textes | Relecture, phrases courtes, taille lisible |
| 11.3 | Performance | 60 images par seconde en « Beau » sur la machine de référence, puis dernier contrôle sur le PC de Maël. S'il reste de la marge sur la carte graphique, monter la qualité de « Beau » (décision du 29.11.2026) |
| 11.4 | Nettoyage | Mode test désactivé, `CONFIG` commenté, licences et crédits « Conçu par Maël et Sam » |
| 11.5 | Originalité | Revue complète : rien de repris d'un jeu existant |
| 11.6 | Guide des réglages | Une page pour toi et Maël : quel réglage change quoi |

Test de Sam : 3 courses complètes sans bug, plus aucun défaut bloquant.

Validé quand : les cibles de difficulté sont atteintes.

### Étape 12 – Test final et V1

Objectif : vérifier le jeu avec de vrais joueurs, puis figer la V1.

| N° | Sous-tâche | Détail |
|---|---|---|
| 12.1 | Protocole | Le copain joue sans aide. Tu observes et notes où il bloque, ce qu'il dit, ses essais et ses temps. Maël fait la course 1 |
| 12.2 | Questions aux enfants | Le plus amusant ? Le plus dur ? Qu'est-ce qui t'a énervé ? Tu rejouerais ? Tu ajouterais quoi ? |
| 12.3 | Corrections | Défauts bloquants d'abord. Les idées vont dans la liste « Plus tard » |
| 12.4 | V1 figée | `index.html` final archivé, version v1.0 dans le dépôt si O1 |

**Rendez-vous Maël 3** : test final, avec le copain.

Validé quand : tu déclares la V1 terminée selon le § 8.

## 6. Ce que tu fais toi-même (hors code)

| Quand | Action | Temps (estimation) |
|---|---|---|
| Avant l'étape 0 | Valider ce plan et répondre aux points du § 4 | 30 min |
| Avant l'étape 0 | Me donner les infos du § 4.1 | 10 min |
| Avant l'étape 0 | Si O1 : créer le dépôt privé `foil-racer` sur GitHub, puis me le signaler pour que je le relie au projet | 10 min |
| Dès le départ | Caler les 3 rendez-vous Maël sur les semaines où il est chez toi | – |
| À chaque étape | M'envoyer le fichier par mail vers le PC de Maël, l'enregistrer toujours au même endroit en remplaçant l'ancien, faire le test, me renvoyer tes remarques | 15 à 30 min |
| Étapes 1, 6 et 12 | Rendez-vous avec Maël, en notant ses réactions | 20 à 45 min |
| Avant les étapes 3 et 5 (option) | Maël dessine les tracés sur papier, tu m'envoies la photo | 15 min |
| Avant les étapes 5 et 8 | Maël choisit les caractères des adversaires, les couleurs et modèles du personnage | 15 min |
| Avant l'étape 9 (option) | Trouver un morceau libre de droits, vérifier sa licence, me l'envoyer en MP3 | 30 min |
| Étape 12 | Organiser le test avec un copain qui ne connaît pas le jeu, observer sans aider | 1 h |
| En continu | Sur le PC de Maël : ne pas jouer en navigation privée et ne pas vider les données de Chrome, sinon la sauvegarde s'efface | – |

Musique libre de droits, où chercher :

– Pixabay Music : licence Pixabay, utilisation gratuite (conditions à relire sur la page de chaque morceau).

– Free Music Archive : licences Creative Commons variables, préférer CC0 ou CC BY.

– Freesound pour des bruitages : filtrer sur la licence CC0.

## 7. Risques

| Risque | Gravité | Parade | Vérifié à l'étape |
|---|---|---|---|
| Le PC de Maël n'est pas assez puissant pour une belle eau | Élevée | Machine de référence fixée (décision du 29.11.2026), qualité « Beau » réglée pour elle. Si le PC de Maël est moins puissant, on en reparle | 0, 2, 11 |
| HP Sure Click sur le PC pro de Sam : un fichier ouvert depuis un mail peut s'ouvrir dans un navigateur isolé, plus lent et sans sauvegarde durable (à vérifier) | Moyenne | Enregistrer le fichier sur le disque avant de l'ouvrir. Comparer les images par seconde avec et sans isolement | 0 |
| Trop de jauges à lire en même temps (rythme, hauteur, énergie) pour un joueur de 12 ans | Moyenne | Jauges présentées une par une à l'entraînement, affichage simple, test avec Maël | 1, 4, 12 |
| Le pompage au rythme n'est pas amusant, trop dur, ou fatigue le doigt (environ 240 appuis par course à 2 par seconde) | Élevée | Rendez-vous Maël à l'étape 1, tout dans `CONFIG`, on règle avant de construire la suite | 1 |
| Rendu décevant face à Hydrofoil Generation, jeu commercial fait avec un moteur professionnel | Moyenne | Soigner l'eau et la lumière, personnages simples comme prévu dans la fiche (§ 12). Captures validées à l'étape 2 | 2 |
| Three.js difficile à faire tenir dans un seul fichier hors ligne : les versions récentes ne sont plus livrées en un seul script classique (à vérifier) | Moyenne | Réglé à l'étape 0. Solution de repli : un dossier avec 2 fichiers | 0 |
| Couper les bouées rapporte plus que les 5 s de pénalité | Moyenne | Tracés adaptés, test chronométré dédié (D4) | 3 |
| Échap ne met pas en pause en plein écran | Faible | Touche P en plus (D7) | 0, 7 |
| Sauvegarde perdue : navigation privée, nettoyage de Chrome, autre navigateur. Le comportement de Chrome pour un fichier ouvert en local est à vérifier | Moyenne | Test aux étapes 0 et 10, consigne du § 6 | 0, 10 |
| Certains claviers gèrent mal 3 touches enfoncées à la fois (Espace, flèche, ↑ ou Ctrl) | Faible | Test sur le clavier de Maël | 1 |
| Difficulté mal réglée : trop dur pour le copain, trop facile pour Maël | Moyenne | Cibles chiffrées (étape 11), élastique réglable | 6, 11, 12 |
| Dérive du périmètre : nouvelles idées en route (figures, multijoueur, manette) | Élevée | Liste « Plus tard » (§ 10), rien codé hors V1 sans ton accord | Toujours |
| Tes tests deviennent le goulot d'étranglement | Moyenne | Je vérifie tout ce que je peux avant de t'envoyer une version, mode test (A1), rendez-vous Maël planifiés | Toujours |
| Reprise involontaire d'un élément d'un jeu existant | Faible | Tout est fait de zéro, revue à l'étape 11 | 11 |

## 8. La V1 est terminée quand

– Le fichier s'ouvre d'un double-clic sur le PC de Maël, sans internet.

– Le jeu respecte le critère de fluidité en qualité « Beau » sur la machine de référence (au moins 58 images par seconde, carte graphique au plus 12 ms), et reste fluide sur le PC de Maël.

– L'entraînement et la course 1 se jouent de bout en bout, au clavier seul, sans blocage.

– Le copain termine l'entraînement sans aide.

– Maël gagne la course 1 en quelques essais (cible fixée à l'étape 11).

– La sauvegarde survit à la fermeture de Chrome et au redémarrage du PC.

– Tous les réglages sont dans `CONFIG`, commentés en français.

– Rien n'est repris d'un jeu existant, les licences sont notées (Three.js, musique éventuelle).

## 9. Phase suivante : courses 2 à 5

Principe : grâce au format de course de l'étape 3.1, une nouvelle course, c'est surtout des données (tracé, obstacles, niveau des adversaires). Une course à la fois, chacune testée. On ne démarre qu'après les tests de la V1.

| Course | Tracé | Obstacles | Adversaires | Idée en plus (à valider) |
|---|---|---|---|---|
| 2 | Plus long, virages plus serrés | Plus de noix de coco | Un peu plus rapides | Passage entre deux motus. Vent et clapot (décision du 29.11.2026) |
| 3 | Zigzag près des bungalows | Plus de tortues | Plus rapides | – |
| 4 | Passages étroits le long de la barrière de corail | Raies plus nombreuses et plus rapides | Plus rapides, tombent moins | – |
| 5 | Le plus tordu | Tous les obstacles | Les plus rapides, tombent rarement | Ambiance coucher de soleil |

Les écarts de vitesse entre courses sont réglés aux tests.

| Étape | Contenu | Test |
|---|---|---|
| 13. Bilan de la V1 | Trier les retours des tests : corrections, idées retenues, idées écartées | Liste validée par toi |
| 14. Tracés | Maël dessine les 4 tracés sur papier, je les transforme en données. Vue de dessus du tracé en mode test | Le tracé à l'écran ressemble au dessin |
| 15 à 18. Courses 2 à 5 | Une course par étape : tracé, obstacles, niveau des adversaires | Chaque course est plus dure que la précédente et reste gagnable |
| 19. Progression complète | Chaîne de déblocage de la course 1 à la 5, écran de choix à 6 courses. Écran de fin du jeu après la course 5 (hors fiche, à valider) | Débloquer toutes les courses d'affilée |
| 20. Équilibrage et test | Courbe de difficulté, nouveau test avec Maël et un copain | Le copain progresse jusqu'à la course 3 au moins (cible à ajuster) |

## 10. Plus tard (hors V1, décidé après les tests)

– Mise en ligne sur GitHub Pages. Gratuite seulement avec un dépôt public, selon la documentation GitHub : le code et les crédits deviennent publics, donc n'y mettre que des prénoms ou des pseudos. La sauvegarde de la version en ligne est séparée de celle du fichier local.

– Manette et écran tactile (exclus de la V1 par le CLAUDE.md).

– Bouton « autre tirage » pour le casque et les cheveux (A10).

– Sillage des adversaires (décision du 29.11.2026).

– Vent et clapot, prévus pour la course 2 (décision du 29.11.2026).

– Refusé par Sam le 29.11.2026 : nager jusqu'au ponton après une chute.

– Toutes les idées de Maël et des testeurs qui sortent de la fiche, notées ici au fil de l'eau.

## 11. Sources

– Fiche de conception Foil Racer, novembre 2026, fournie par Sam.

– `CLAUDE.md` du jeu, décisions de Sam du 25.11.2026 et du 29.11.2026.

– Rapport `chrome://gpu` de la machine de référence, 29.11.2026, fourni par Sam.

– Licence MIT de Three.js : https://github.com/mrdoob/three.js/blob/dev/LICENSE

– Règle de Chrome sur le démarrage du son : https://developer.chrome.com/blog/autoplay

– GitHub Pages, disponibilité selon l'offre : https://docs.github.com/fr/pages/getting-started-with-github-pages/about-github-pages

– Licence Pixabay : https://pixabay.com/fr/service/license-summary/

– Freesound : https://freesound.org

– Les points marqués « à vérifier » le sont à l'étape indiquée, sur le PC de Maël.


**Décisions de Sam du 01.12.2026 (14:36, « ok pour tes recos »)** après ses 2 vidéos de Coupe du monde (`recherche/videos-sam-2026-12-01/`) : Q1 tour plus court (robot sans faute : entraînement ≈ 1 min, course 1 ≈ 1 min 30, 6 bouées plus proches) ; Q2 bouées = pyramides gonflables blanches numérotées, anneau jaune sur la prochaine ; Q3 départ en ligne des 5 coureurs depuis le bord d'un ponton de compétition (piste orange, places de côté), élan court, plongeon mains sur la planche ; Q4 d'abord seulement le geste de pompe plus vif et bras ouverts (vol inchangé), puis décision sur un rythme continu ≈ 2 coups/s ; Q5 garder les couleurs de tenue ; Q6 ordre des versions : 1c parcours, 1d départ, 1e style et rythme, 1f virages serrés + saut avec grab. Records remis à zéro avec le nouveau tour.

**Version 1c livrée le 01.12.2026** (`versions/archives/etape-v1-1c/`, zip, FICHE, comparaison-1c.png ; 1b archivée). Un seul sujet, le parcours : entraînement réduit × 0,42 (robot sans faute 1:00), course 1 × 0,58 (robot 1:28-1:31), bouées = pyramides gonflables blanches numérotées (≈ 1,9 m, bande rose, anneau jaune plus grand), rayonPassage 45 → 26 m, distanceMaxBouee 30 → 17 m, largeurArrivee 24 → 14 m (arrivée de l'entraînement déplacée en [12, -14]), adversaires + 4 % (robot 1er de 3-4 s ou 2e), records remis à zéro (save.tour = 2). Vol identique. Suite : 1d départ Coupe du monde.

**Version 1d livrée le 01.12.2026** (`versions/archives/etape-v1-1d/`, zip, FICHE, comparaison-1d.png ; 1c archivée). Un seul sujet, le départ (capture et vidéo 1 de Coupe du monde, photo 1) : createPonton refait = quai à piste orange (CONFIG.ponton.quai, couleurPiste) + 5 doigts de départ (CONFIG.ponton.couloirs : écart 3,2 m, largeur 1 m, longueur 2,6 m), numéro du coureur au bout, pieds métal, portique DÉPART ; départ en ligne (joueur au couloir 4, côté caméra, sa planche reste en z = 1,46 m ; adversaires couloirs 0-3, tous au signal) ; élan 2,8 → 1,6 m et accelCourse 2,7 → 4,93 m/s² (même vitesse au bord, atterrissage et vol ensuite identiques, vérifié) ; plongeon : buste + 0,35 rad au milieu du saut (CONFIG.ponton.plongeon). Robot : entraînement 0:59,7, course 1 1:27,6-1:29,5. Suite : 1e style et rythme, 1f virages serrés + saut avec grab.

**Version 1e livrée le 01.12.2026** (`versions/etape-v1-1e/`, zip, FICHE, comparaison-1e.png ; 1d archivée). Un seul sujet, le geste de pompe (vidéo 2, ≈ 2 coups/s, bras ouverts) — dessin seulement, vol identique (rejeu) : dureeCoupSeul 0,9 → 0,55 s, attaqueMontee 0,35 → 0,25, penchBuste 0,42 → 0,30, bras glisse 0,95/0,90/0,30, repli 0,75/0,70/0,35, montée 1,30/1,00/0,20 (élévation/ouverture/coude), ecartBras 0,22 → 0,30. Q4 en attente : rythme de jeu continu ≈ 2 coups/s (changerait le vol). Suite : 1f virages serrés + saut avec grab.

**Version 1f livrée le 01.12.2026** (`versions/etape-v1-1f/`, zip, FICHE, comparaison-1f.png ; 1e archivée). Un seul sujet, le dessin du virage serré et du saut (vidéo 2, photos 3 et 5) — dessin seulement, vol identique (rejeu 32 s entraînement et course 1, joueur et 4 adversaires, son coupé pour un hasard reproductible) : glisse.inclinaison 0,5 → 0,65 ; gestes.corpsVirage 0,14 (corps penché vers l'intérieur en plus de la planche) ; gestes.brasVirage (bras grands ouverts en virage) ; gestes.grabVirage false (la main arrière sur la planche en virage serré de la 2a3 est coupée, réactivable) ; saut Ctrl avec grab automatique (gestes.sautGrab, sautFlexion 1,0, sautBuste 0,95, sautRoulis 0,30, sautTangage 0,18, sautMainPos 0,28, sautDebut 0,12, sautFin 0,80) : main avant sur le bord côté orteils devant le pied avant, bras arrière en l'air derrière, planche qui penche vers la main et lève le nez, lâchée avant l'eau. Adversaires : même dessin. Non fait (changerait la difficulté) : adversaires qui serrent davantage les bouées. Question toujours ouverte : rythme de pompe continu ≈ 2 coups/s.

**Retours de Sam sur la 1f (01.12.2026 15:57) et recos validées (16:00, « OK pour tes reco. La houle ne doit faire qu'accélérer, pas freiner »)** : Q1 jeu 10 % plus rapide pour le joueur ET les adversaires ; Q2 adversaires rééquilibrés ; Q3 obstacles = les 3 de la fiche (noix, tortues, raies) partout, 2 fois plus nombreux, plus visibles ; bateau du cahier (F9) dans une version à part.

**Version 1g livrée le 01.12.2026** (`versions/etape-v1-1g/`, zip, FICHE, comparaison-1g.png ; 1f archivée). Arrivée : bug corrigé (à l'entraînement, tronçon bouée 6 → arrivée de 20 m < rayonPassage 26 m : une bouée 6 mal contournée n'était jamais comptée « ratée », la ligne jamais vue, le chrono continuait) : crossFinish() ; ligne franchie avec seulement la bouée 6 restante = arrivée (bouée comptée si minDist ≤ 17 m et ≥ 55° parcourus, sinon + 5 s) ; tronçon court : bouée ratée à mi-chemin ; course.margeArrivee 1,5 m ; message si l'on passe hors des mâts. Houle : glisse.perteMonteeHoule 0 (plus de freinage en remontant). facteurVitesse 1,10 (vitesseMax, vitesseMaxVague, pousseeCoup, vitesseRelance du joueur ; vitesse des adversaires). Adversaires × 1,10 en plus (20,0 / 18,7 / 18,9 / 18,3). Obstacles : entraînement 6 noix, 2 tortues, 2 raies ; course 1 12 noix, 6 tortues, 4 raies ; placés sur la trajectoire de la flèche (points à 7 m des bouées) ; obstacles.tailleVisible 1,4. Robot (bot.cjs, 8 graines) : course 1 sans faute 1:10,4, meilleur adversaire 1:12-1:16 ; entraînement 0:47,6 ; coupe de la bouée 6 : arrivée comptée.

**Version 1h livrée le 02.12.2026** (`versions/etape-v1-1h/`, zip, FICHE, comparaison-1h.png ; 1g archivée). Demande de Sam (02.12) : personnages et planches plus réalistes ; plan en 2 versions validé (« le corps : ok » ; planche Takoon carbone noir 80 × 40 × 3 cm avec pad pour la 1i). Corps d'un seul morceau : volumes (ellipsoïdes, cônes arrondis) fondus (`bodyPrims`, `headPrims`), transformés en peau au démarrage (`meshFromPrims`, surface nets, pas 13,5 mm corps / 5 mm tête), SkinnedMesh à 15 os qui recopient les repères de `poseRider` (`syncBody`) : gestes et vol inchangés (rejeu joueur + adversaires identique, 480 relevés). Tête sculptée (nez, arcades, pommettes, mâchoire, lèvres, fente des paupières) + yeux texturés ; calotte de cheveux et casque de la 1b. Couleurs des tenues calculées par la carte graphique d'après la position au repos (`zoneColor`, 4 échantillons par pixel). Nouvelle tenue « Combinaison » (`combi: true`, néoprène noir, liseré de la couleur haut). Dossard collé sur le dos et la poitrine. Ombre sous les pieds proposée puis retirée (invisible sur le tapis sombre). Coût logiciel ≈ 1g ; 84 dessins au lieu de 107, 572 k triangles au lieu de 459 k ; démarrage + 0,7 s. Attend : avis de Sam + mesure 30 s.

**Version 1i livrée le 02.12.2026** (`versions/etape-v1-1i/`, zip, FICHE, comparaison-1i.png ; 1h archivée). Planche demandée par Sam : « forme Takoon en carbone noir, aux vraies mesures 80 × 40 × 3 cm avec pad » (réf. Takoon Pump Carbon 80 : 80 × 39 × 3 cm, https://int.takoon.com/products/pump-carbon-80). CONFIG.planche longueur 0,80, largeur 0,40, epaisseur 0,03 ; bords fins (arrondi 8 mm), coins rt 0,06 / rn 0,10 ; dessus, dessous et bords carbone noir ; couleur de planche = 2 fines bandes près du nez (reco Q5) ; tapis gris neutre de -0,375 à +0,25 m ; foil au même endroit (mât allongé de 12,5 mm). Vol identique (rejeu avec hasard re-semé à chaque course). Coût logiciel ≈ 1h. Attend : avis de Sam + mesure 30 s.

**Décisions de Sam du 02.12.2026 (18:31, « ok pour tes recos »)** : jeu + 10 % pour lui ET les adversaires, course aussi serrée qu'en 1g ; ordre 1j vitesse, 1k bateau (navette de l'hôtel, sillage de 3-5 vagues surfables, 1 passage à l'entraînement, 2 en course 1, toujours à plus de 25 m du parcours), 1l vagues à mousse (séries de 2-3 vagues à crête blanche venant du récif, toutes les ≈ 25 s ; vague prise = portée jusqu'à 26,5 km/h pendant 5-8 s sans pomper, jambes qui se reposent ; ratée = sans pénalité ; adversaires aussi ; la petite houle reste). Salves gardées ; rythme continu ≈ 2 coups/s décidé après le test de Maël.

**Version 1j livrée le 02.12.2026** (`versions/etape-v1-1j/`, zip, FICHE ; 1i archivée). CONFIG.facteurVitesse 1,10 → 1,21 (aile Course : 23,0 km/h en pompant, 26,6 sur vague ; Découverte 20,6 / 24,2), sonGlisse.vitesseMax 24. Adversaires × 0,985 (Tom 19,7 ; Léo 18,4 ; Nina 18,6 ; Max 18,0) : réglé au robot (12 courses 1) pour garder l'écart de la 1i (robot sans chute − 0,9 s contre − 1,0 s ; temps robot 74,9 → 70,7 s, entraînement 52,5 → 47,6 s). Records remis à zéro (save.tour 3). Attend : avis de Sam + mesure 30 s.

**Version 1k livrée le 02.12.2026** (`versions/etape-v1-1k/`, zip, FICHE, apercu-1k.png ; 1j archivée). F9 bateau : CONFIG.bateau (navette 7,5 m à 30 km/h ; sillage de Kelvin : V de 19,5°, vagues à 35° de la route, vitesse 0,82 × 30 = 24,5 km/h, λ ≈ 30 m, demi-hauteur 0,6 m à 15 m ÷ racine cubique de la distance, 4 vagues). Même calcul en JS (wakeOne, ajouté à waterHeight/waterSlope : la glisse le surfe comme la houle) et en GLSL (wakeH : hauteur, pente, écume derrière le bateau et sur les crêtes proches) ; 2 sillages possibles en même temps. Passages : entraînement 1 (cible (45,-52), vagues vers 185°), course 1 : 2 (aller (79,28) vers -16° ; retour (71,-52) vers 186°), routes à 29-31 m du parcours au plus près. Le bateau part quand le joueur est à ≈ 30 s de la cible (vitesse prévue = moyenne + vitesse du moment), sillage ≈ 3 s avant lui ; annonce « Bateau ! » + klaxon (après le compte à rebours). Contact = chute. Adversaires : sur une vague du sillage, plus de salves, vitesse = celle des vagues. HUD : « Sillage du bateau ! Pompe pour attraper la vague » / « Arrête de pomper, il te porte ». Robot : prend le sillage → entraînement 47,6 → 44,9 s, course 1 70,6 → 69,0 s (écart − 0,1 s) ; l'ignore → + 2,5 s. Bateau coupé = 1j au bit près. Coût logiciel ≈ + 3 %. Attend : avis de Sam + mesure 30 s.

**Version 1l livrée le 02.12.2026** (`versions/etape-v1-1l/`, zip, FICHE, apercu-1l.png ; 1k archivée). Vagues à mousse : CONFIG.vaguesMousse (direction 12° comme la houle, 26,5 km/h, bosses de 0,4 m × demi-épaisseur 3,5 m, séries [3,2,3,2] toutes les 25 s, 1re au ponton 7 s après le départ, trajet 320 m, crêtes de 300 m). Même calcul en JS (foamOne, ajouté à waterHeight/waterSlope) et en GLSL (foamWaveH : hauteur, pente, crête blanche + mousse derrière) ; 2 séries au plus en même temps. Prise : dans la zone (sommet → face avant), cap à moins de 66° de la vague, vitesse ≥ prise 22,5 km/h → la mousse pousse vers la vitesse de la vague (poussee 1,6/s, plafond vitesseMaxVague), 7 s au plus (portee), énergie qui remonte. Adversaires : mêmes règles. HUD : « Vague à mousse ! Pompe pour l'attraper » / « Arrête de pomper, elle te porte » ; astuce à l'entraînement. Robot : entraînement 43,9 s, course 1 67,5 s, écart − 0,5 s (course serrée). Tout coupé = 1j au bit près. Coût logiciel bateau + mousse ≈ + 5 %. Attend : avis de Sam + mesure 30 s (importante).

**Demande de Sam du 04.12.2026 (18:25) et accord (18:28, « ok pour tes reco »)** : départ du ponton de l'hôtel à côté de l'île ; pontons solides (on tombe, on ne traverse pas, parcours sans traversée) ; podium 3D des 3 premiers sur le ponton de l'hôtel ; noix, tortues, raies réalistes ; poissons tropicaux sous l'eau. Découpé en 1m « L'hôtel » et 1n « La mer vivante ». Recos Q1-Q6 validées : doigts de départ accrochés à la passerelle, contact ponton = chute + vie, adversaires qui contournent, podium 3D + caméra qui tourne, obstacles réalistes qui restent des obstacles, poissons décor seulement, records remis à zéro.

**Version 1m livrée le 04.12.2026** (`versions/etape-v1-1m/`, zip, FICHE, comparaison-1m.png ; 1l archivée). Décor déplacé vers le départ plutôt que les parcours : CONFIG.lagon.ile (-4.2, 552), barriere (-454.2, 82), zones / bancs / îlots décalés ; hôtel tourné (`decor.hotel.vers` [-4.2, -1000]) : passerelle de 147 m avec rampe de 10 m jusqu'au quai de départ (-4.2, 3.7), place du podium (`decor.hotel.place`). Parcours : entraînement bouées [46,4] [74,-19] [67,-50] [34,-59] [7,-45] [10,-28] arrivée [32,-12] ; course 1 [51,36] [107,20] [117,-31] [71,-56] [35,-48] [12,-30] arrivée [40,-8] (avant, bouée 6 → arrivée traversait les doigts). Pontons solides : `pontoons[]` (segments + demi-largeur : passerelle, quai, 5 doigts, bungalows), `pontoonHit`, `pontoonCheck` (joueur : chute « Tu as heurté le ponton… » ; adversaire : chute, compteur pontoonFalls), CONFIG.pontons. Podium : makePodium / podiumScene / hidePodium, CONFIG.podium ; conseils de course effacés au podium. Bateau : ne part que si son point de départ est à plus de 15 m d'un ponton (sinon il attend : timing du sillage inchangé). Adversaires × 0,98 (19,3 / 18,03 / 18,23 / 17,64). Records remis à zéro (save.tour 4). Robot : entraînement ≈ 45 s, course 1 ≈ 62 s (1l ≈ 68), écart avec le meilleur adversaire ≈ − 1,8 s sur les courses propres, 0 chute sur un ponton en 13 courses. Vol inchangé. Attend : avis de Sam + mesure 30 s. Suite : 1n « La mer vivante ».

**Retours de Sam sur la 1m (04.12.2026 18:51) et accord (19:24, « OK pour tout »)** : podium = champions en grand à droite d'un tableau plus étroit ; jeu + 10 % pour le joueur ET les adversaires ; pompe 10 % plus nerveuse (geste plus rapide + poussée donnée plus vite, vitesse max seulement + 10 %) ; couleur de toute la planche (pad gris gardé) ; graphismes nettement meilleurs (personnages, poissons multicolores bien visibles, raies, noix, tortues) avec des modèles 3D à licence libre importés si possible, sinon par le code. Ordre : 1n « Plus compet », 1o « La mer vivante », 1p « Personnages ». Mesure 30 s demandée après la 1o.

**Version 1n livrée le 04.12.2026** (`versions/etape-v1-1n/`, zip, FICHE, comparaison-1n.png ; 1m archivée). facteurVitesse 1,21 → 1,331 (25,3 km/h en pompant, 29,3 sur vague ; adversaires aussi, vitesses CONFIG inchangées) ; CONFIG.nervositePompe { geste 0,9 (cyclePeriod joueur + adversaires + eau profonde), poussee 1,1 (coups de salve) } ; bateau 30 → 33 km/h, vaguesMousse vitesse 26,5 → 29,2, prise 22,5 → 24,8. Planche : makeDeckTexture peint toute la coque à `couleur` (trame carbone légère), bandes du nez en `couleur2`, bords railMat à la couleur × 0,8, tapis teinté (padColor, CONFIG.planche.tapisTeinte 0,55 ; écart à la reco « pad gris » signalé à Sam), 8 planches au choix. Podium : classe `ecran-podium` (tableau 360 px, marches réduites), caméra 5,2 m visant la marche du 1er (camVise 1,45), décalage d'image calculé pour centrer les champions dans la place libre à droite du tableau. Records remis à zéro (save.tour 5). Robot (10 courses) : course 1 ≈ 56,5 s, écart ≈ − 1,4 s, 0 chute ; entraînement 41-45 s. Attend : avis de Sam (vitesse, pompe, tapis teinté) + mesure 30 s. Suite : 1o « La mer vivante ».

**Vidéos de Sam du 05.12.2026** (`recherche/videos-sam-2026-12-05/`, « World Cup Tahiti 2026 » filmé sur écran : sillage de bateau surfé à plusieurs ; pumpers de profil) **et demande (19:08)** : arrivée réaliste (ligne, chute dans l'eau, à plat ventre sur la planche), pompe corrigée d'après les vidéos, un bateau dont la vague est prenable par tous. Accord 19:11 (« valide toutes tes recos ») : 1o arrivée (2 s de glisse, plouf, remontée à plat ventre, coups de bras, podium après) ; 1p pompe (dessin seul, vol inchangé) ; 1q un seul grand passage commun vers le milieu de la course 1 à la place des passages actuels (entraînement inchangé) ; puis mer vivante, puis personnages.

**Version 1o livrée le 05.12.2026** (`versions/etape-v1-1o/`, zip, FICHE, comparaison-1o.png ; 1n archivée). État `arrive` pour le joueur et les adversaires (startArrival, moveArrival) : glisse 2 s (freinage 2,2 m/s², foil qui redescend), chute 0,6 s, remontée 1,3 s, puis à plat ventre (arrivalPose : personnage posé debout par poseRider puis couché d'un bloc avec PRONE_Q, tête vers le nez, buste relevé −0,15, jambes dans l'eau, mains qui rament à tour de rôle, 1,7 s par coup). CONFIG.course.arrivee ; delaiPodium 3 → 7 s. Vol, temps et records inchangés. Attend avis de Sam (et avis 1n + mesure 30 s). Suite : 1p pompe de Tahiti.

**Version 1p livrée le 05.12.2026** (`versions/etape-v1-1p/`, zip, FICHE, comparaison-1p.png vidéo / avant / après ; 1o archivée). Geste de pompe d'après la vidéo 2 de Tahiti (8 images/s) : flexionPompe 0,32 → 0,68, extension 0,32 → 0,36, penchBustePompe 0,16 → 0,40, bras bas (brasGlisse 0,70/0,80/0,45, brasFlexion 0,85/0,75/0,85, brasExtension 0,45/0,85/0,25), pilonnementPompe 0,05 → 0,09 (dessin). Vol identique à la 1o (robot : mêmes temps et coups, 4 courses). Écart signalé : bras plus bas que les « ailes » de la 1e (Traunsee). Suite : 1q grand sillage commun.

**Version 1q livrée le 05.12.2026** (`versions/etape-v1-1q/`, zip, FICHE, apercu-1q.png ; 1p archivée). Course 1 : un seul passage `commun` (cible [71,−52], vers 186, hauteur 0,75, vagues 6) à la place des 2 passages calés sur le joueur ; updateBoat suit le coureur en tête (joueur ou adversaire) pour un passage commun ; setupWakeShape(p) accepte hauteur/vagues par passage ; annonce « Gros bateau ! ». Entraînement inchangé. Robot (8 courses) : chaque adversaire porté par la vague à chaque course ; écart − 2,7 s (1p : − 1,6 s), proposé de remonter les adversaires si Sam trouve trop facile. bot.cjs affiche maintenant `wake` (secondes portées par le sillage : joueur puis 4 adversaires). Suite : mer vivante, puis personnages.

**Demande de Sam du 06.12.2026 (19:12) et accord (19:15, « OK pour toutes tes reco », Q1-Q5)** : course 2 débloquée par le top 3 de la course 1 (le déblocage existait, la course 2 non) ; à l'arrivée, s'allonger naturellement sur la planche, sans tomber ; vitesse − 5 %. Recos validées : Q1 allongé sur le ventre en douceur (planche posée sans plouf, accroupi, genoux, mains, ventre, rame) ; Q2 course 2 = nouveau tracé plus au large (trou bleu, plateau de sable), 2 épingles, même départ et podium, 6 bouées, ≈ 1:10 ; Q3 un peu plus dure (adversaires + 3 %, obstacles × 1,5, 3 vies, bateau + mousse) ; Q4 − 5 % pour tous, écart gardé, records à zéro ; Q5 1r vitesse + arrivée, puis course 2. **2e message (19:14)** : le bateau de la 1q n'est pas perçu (constat Claude, caméra du jeu : il passe à plus de 120 m, point blanc sur l'horizon, vague 0,5 m) ; course 1 + 10 % et plus complexe avec plus de bouées. Questions Q6-Q9 posées (recos : bateau à 25-30 m devant le peloton, vague ≈ 1 m à crête blanche + messages ; « le parcours » = course 1 ; 8 bouées ≈ 1:05 ; ordre 1r, 1s bateau, 1t parcours course 1 + course 2). Image du constat : `recherche/constat-bateau-1q/`.

**Version 1r livrée le 06.12.2026** (`versions/etape-v1-1r/`, zip, FICHE, comparaison-1r.png ; 1q archivée). Vitesse : facteurVitesse 1,331 → 1,264 (24,0 km/h en pompant, 27,8 sur vague), bateau 33 → 31,4 km/h, vaguesMousse 29,2 → 27,7 (prise 24,8 → 23,6), adversaires × 0,997 (19,24 / 17,98 / 18,18 / 17,59), records à zéro (save.tour 6). Robot 20 courses : course 1 57,4 → 60,1 s, écart − 1,8 → − 1,9 s ; entraînement 42,5 → 43,9 s. Arrivée : plus de chute ni de plouf ; la planche descend pendant la glisse et se pose (petite gerbe) ; arrivalPose refait (CONFIG.course.arrivee accroupi 0,6 / genoux 0,7 / mains 0,6 / allonge 0,9 s, ARRIVAL_KEYS genoux / mains / ventre, coureur tourné face au nez avec NOSE_Q, coudes calculés par elbowFor) ; poseRider remet à zéro le bassin et les pieds. Libellé de version à l'accueil remis à jour (« V1 bêta 1r – 06.12.2026 », il affichait encore 1e). Vol avant la ligne identique. Attend : avis de Sam + réponses Q6-Q9.

**Version 1s livrée le 06.12.2026** (`versions/etape-v1-1s/`, zip, FICHE, comparaison-1s.png ; 1r archivée), faite sur les recos Q6-Q8 et la reco Q9 révisée (course 1 refaite avec le bateau dedans, puis 1t course 2), sans réponse de Sam à ce moment. Course 1 : 8 bouées [32, 30] [122, 36] [145, 13] [136, -24] [100, -41] [64, -44] [35, -32] [20, -11], arrivée [44, 6], 367 m (327 avant), 13 noix / 7 tortues / 4 raies. Bateau : nouveau passage `longe` (startLongePass, boatPath : approche en arc de 30 m depuis le large sans vagues, puis route parallèle au tronçon 1 à `ecart` 12 m à droite, `vitesse` 28,5 km/h, `taille` 1,5, hauteur 0,9, 6 vagues) ; wakeShape accepte une vitesse par passage ; vitesse portée par le sillage = c / cos(angle vague-coureur) (wakeRideSpeed, joueur et adversaires) ; annonceLonge. Adversaires × 1,005 (19,34 / 18,07 / 18,27 / 17,68). Record de la course 1 seul remis à zéro (save.tour 7). Robot 20 courses : 66,1 s (+ 10 %), écart − 2,1 s ; robot qui cherche la vague : surfe ≈ 10 s à 27,8 km/h, gagne ≈ 1,3 s ; bateau à ≥ 25 m des pontons, ≥ 38 m des coureurs. Entraînement inchangé. Attend : avis de Sam. Suite : 1t course 2.

**Plan V2 proposé le 07.12.2026** : `plan/PLAN-V2-NIVEAU-SUPERIEUR.md` (17 idées gardées par Sam : 1, 2, 3, 6, 8, 9, 10, 12, 13, 15, 16, 18, 19, 20, 21, 22, 23 ; refusées 4, 5, 7, 11, 14, 17). 22 versions v2-01 à v2-22 en 5 blocs, questions Q1-Q16. **Validé par Sam le 07.12.2026 à 21:02 (Genève) : « OK pour toutes tes recos » (Q1-Q16).** Avant la v2-01 : Sam ouvre la 1t et fait la mesure de 30 s ; avis de Maël avant le bloc C ; dépôt GitHub privé `foil-racer` (Samflotte).

**Version 1u livrée le 07.12.2026** (`versions/etape-v1-1u/`, zip, FICHE, comparaison-1u.png, panneau-I-1u.png ; 1t archivée). Jeu fluide, vol et image identiques. Mesure de Sam sur la 1t : 50,9 i/s, carte graphique 10,7 ms, processeur 6,1 ms (2b2 : 1,3). Causes : 7 programmes compilés 1,6-2,7 s après le départ ; 110 appels de dessin par image en moyenne (146 max), dont ≈ 19 par coureur. Corrections : `warmUpShaders()` (bateaux créés et tous les programmes compilés au chargement et au départ, variante transparente du bateau comprise) ; `mergeParts` / `mergeByMaterial` (planche : tapis + cale, mât + fuselage, 2 logos, aile + stabilisateur ; yeux ; 2 dossards ; bateau 29 → 16 mailles ; raie corps + queue) ; boule englobante fixe du corps (`frustumCulled` remis) ; `updateFarDetails()` + `CONFIG.detailsLoin` (yeux et logos > 12 m, aile > 25 m, adversaires) ; panneau I : classement caché, temps processeur coupé en calcul / dessin, objets par image, programmes préparés pendant la mesure. Robot : 0 programme en course, 81 appels en moyenne (112 max) ; 9 courses identiques au centième (le hasard de la 1t avance autrement à la création du bateau : comparé avec une 1t aux bateaux créés au chargement). Attend : mesure de 30 s de Sam.

**Version v2-05 livrée le 08.12.2026** (`versions/etape-v2-05/`, zip, FICHE, comparaison-v2-05.png ; v2-04 archivée). Virage serré (idée 20, Q6, R10) : `CONFIG.glisse.virageSerre` (touche ↑ d'après Uni Foil, au lieu de ↓ prévu en R10 : carte de décision envoyée à Sam ; rotation × 1,5, perte 0,10/s au lieu de 0,03, énergie 0,03/s, inclinaison × 1,3, gerbe de bord via fxRand) ; `rider.tight`. Sans ↑ : vol identique à la v2-04. Demi-tour 24 km/h : large 1,6 s / 6 m / − 11 % ; serré 1,1 s / 4 m / − 18 %, hauteur max 0,57. Robot qui serre : pas de gain. Commandes (accueil, panneau d'entraînement) et CLAUDE.md § 3 mis à jour.

**Version v2-06 livrée le 08.12.2026** (`versions/etape-v2-06/`, zip, FICHE, comparaison-v2-06.png ; v2-05 archivée). Pump to wave (idée 6, R11, R12) : `CONFIG.houlePrenable` (seuil 0,6 de serieFactor, alignement 0,5, freinage × 0,4 dans la face, repos après 0,6 s, enchaînement 4 s, bonusAdversaires 0,06 × talent `vagues` : Tom 0,4, Léo 0,5, Nina 1,0, Max 0,6) ; `catchableAt`, `rider.bigWave` / `waveChain` / `waveLeft`, messages « Vague prenable ! » et « Pump to wave : N vagues enchaînées ! » ; shader de l'eau `uCatch` (creux − 34 %, face − 18 %, crête éclairée, < 140 m). Vol identique à la v2-05 quand c'est coupé (36/36 + 12/12 avec chute). Robot ≈ 0,9 s plus rapide → adversaires × 1,008 (19,75 / 18,45 / 18,66 / 18,05), course 2 × 1,045 ; médailles course 1 66/74/83, course 2 74/83/93 (R3). Source : Naish, Progression IV Bump Connection. Défaut connu : messages superposés.

**Version v2-07 livrée le 08.12.2026** (`versions/etape-v2-07/`, zip, FICHE, comparaison-v2-07.png ; v2-06 archivée). Météo (idée 15, R13, R14, Q7, Q8) : `CONFIG.meteo` (parCourse entraînement calme / course 1 houle / course 2 vent ; types avec houle, rides, moutons, vent), `weatherOf` / `applyWeather` (waves[].amp = amp0 × houle, uniforms uWaveA, uSteep, uRipple, uWind, uCatch ; decor.wind pour les cocotiers), `flagsUpdate` (drapeaux de l'arrivée), moutons dans le shader de l'eau, météo affichée au choix de la course et au ponton. `houlePrenable.houleMini` 0,6. Courses 1 et 2 identiques à la v2-06 (12/12) ; entraînement calme : robot 45,1 s au lieu de 43,6 → médailles 45/50/56. R3 : records et médailles remis à zéro une fois (save.tour 8).

**Version v2-08 livrée le 08.12.2026** (`versions/etape-v2-08/`, zip, FICHE, comparaison-v2-08.png ; v2-07 archivée). Choix de l'aile (idée 21, R15) : écran `ailes` après « Partir ! » (lignes Aile / C'est parti ! / Retour), vitrine 3D `wingShowcase` (copie des ailes du joueur, oscillation), `CONFIG.ailes.*.caractere` et `jauges` (vitesse, facilité, virage), chiffres et temps des médailles avec l'aile ; ligne « Aile » du choix de la course et touche A supprimées. Vol identique à la v2-07 (18/18). Rejouer garde l'aile sans repasser par l'écran.

**Version v2-09 livrée le 08.12.2026** (`versions/etape-v2-09/`, zip, FICHE, comparaison-v2-09.png ; v2-08 archivée). Rivaux à caractère (idée 3, R16, R17) : `CONFIG.rivaux`, `allure` (Tom 1,07 → 0,95, Léo 1,12 au départ, Nina 0,97 → 1,05), `chuteFatigue` 1,8 (Tom), `virageSerre` (Max : o.tight, rotation × 1,5, perte, gerbe) ; `paceAt`, phrases (bulle `#phrases` au ponton jusqu'à « Partez ! », `rivalQuotes` au podium). Vitesses de base inchangées (écart du robot dans le bruit). Caractères coupés = v2-08 (24/24). Outil incidents-adversaires.cjs.

**Version v2-10 livrée le 08.12.2026** (`versions/etape-v2-10/`, zip, FICHE, comparaison-v2-10.png ; v2-09 archivée). Course 3 du lagon (R18) : `CONFIG.parcours.course3` (8 bouées, 435 m, vers l'est, épingle près du trou bleu ; vitesseAdversaires 0,97 réglée au robot car l'eau calme ralentit le joueur ; mousse toutes les 17 s, trajet 250 m pour ne jamais dépasser 2 séries dessinées), COURSES + course3, déblocage par le top 3 de la course 2 (save.debloque.course3), météo calme, médailles 82/92/103, passe du récif (`barriere.passe`, `reefPass` dans le shader). Robot ≈ 1:22, écart + 2,6 s. Courses existantes identiques. Question à Sam : le récif est à ≈ 800 m, on ne voit pas la passe.

**Version v2-11 livrée le 08.12.2026** (`versions/etape-v2-11/`, zip, FICHE, comparaison-v2-11.png ; v2-10 archivée). Championnat du lagon (idée 13, R19-R22) : `CONFIG.championnat` (courses 1-2-3, points 10-8-6-4-2, coupe), ligne de l'accueil (ouverte quand l'entraînement est fini), écran `champ` (manches, classement général, niveau, recommencer à zéro avec confirmation), `save.championnat` (manches : ordre + points ; `champCheck` à la lecture), `champAward` (une fois par course ; 3 vies perdues = 0 point, classé dernier, `finalResults(base, sansJoueur)`), égalité départagée par la dernière course (`champStandings`), podium du championnat (points + général, pas de Rejouer), final = podium 3D du général + coupe dorée (`trophyCup`). Quitter une course ne compte pas. Vol identique (robot courses 1-3). Outil `outils/robot/championnat.cjs`.

**Version v2-12 livrée le 08.12.2026** (`versions/etape-v2-12/`, zip, FICHE, comparaison-v2-12.png ; v2-11 archivée). Carrière et course libre (idée 1, R23, R24, R13, R14) : accueil « Carrière » + « Course libre » (carrière fermée tant que l'entraînement n'est pas fini, course libre en premier), écran `carriere` avec carte SVG dessinée (`careerMap`, 3 étapes de `CONFIG.carriere.etapes`, lac et port « bientôt »), `careerStatus`, championnat renommé « Coupe du club », `save.carriere` { lac, port } (Coupe du club gagnée = lac ouvert), météo au hasard en course libre (`weatherId`, `drawFreeWeather`, `game.meteoLibre`, `CONFIG.meteo.libreAuHasard`), médailles par météo (`types.*.medailles` : calme 1,03 d'après 48 courses du robot). Vol identique. Outil `outils/robot/carriere.cjs`.

**Version v2-13 livrée le 08.12.2026** (`versions/etape-v2-13/`, zip, FICHE, comparaison-v2-13.png, ailes-v2-13.png ; v2-12 archivée). Garage (idée 2, R25-R27) : `CONFIG.garage` (étoiles or 3 / argent 2 / bronze 1), `starsOf`, `itemOpen`, `garageItems`, `cycleOpen` (objets fermés sautés), `enforceGarage` au chargement, écran `garage`, ligne de l'accueil, « Nouveau au garage » au podium (`race.garage`). Ailes `polyvalente` (Takoon Pump 1700 : 1 700 cm², 1 330 mm, 10,4 ; 4 ★, médailles × 1,05) et `fusee` (Axis Fireball 1160 : 996 cm², 1 160 mm, 13,5 ; 8 ★, × 1), vol réglé au robot (course 1 : + 4,7 % et − 2,7 %). `CONFIG.ailes.*.medailles` remplace `medailles.aileDecouverte`. Planches Or (3 ★) et Étoile (6 ★), tenues Médaille (2 ★) et Champion (5 ★). Jauge vitesse Course 5 → 4. Vol des ailes existantes identique. Sources : `recherche/AILES.md`. Outil `outils/robot/garage.cjs`.

**Version v2-14 livrée le 08.12.2026** (`versions/etape-v2-14/`, zip, FICHE, comparaison-v2-14.png ; v2-13 archivée). Belle eau 1 (idée 9, Q15) : reflet du décor dans l'eau (calque `REFLET`, `setupReflection`, `renderReflection` : caméra miroir sous l'eau, plan de coupe oblique, image HalfFloat à fond transparent lue par le shader de l'eau avec `uReflMat`, ondulation et flou vertical). « Beau » : `refletDecor` 0,4, coureurs non reflétés ; « Ultra » : 0,7 et coureurs. `CONFIG.reflets` { actif, force 0,8, ondulation 0,06, flou 0,014 }. Sable net en eau de moins de 3 m (`CONFIG.eau.sableNet`). Objets three.js du reflet créés avec un hasard à part : courses identiques. + 21 à 27 appels de dessin par image, aucune compilation en course. Vol identique (robot 4 courses). Mesure de 30 s demandée (R5) ; si ratée : `refletDecor` 0,25 puis reflet coupé en « Beau ». Outils `outils/robot/reflets.cjs`, `reflets-cout.cjs`.

**Version v2-15 livrée le 08.12.2026** (`versions/etape-v2-15/`, zip, FICHE, comparaison-v2-15.png ; v2-14 archivée). Belle eau 2 (idée 9) : patates de corail en couleur et en relief dans le shader de l'eau (`CONFIG.lagon.corailV2` : 4 teintes, relief, grain ; define `CORAIL_V2`), bancs de poissons dessinés dans l'eau (`CONFIG.poissons`, `fishSchools`, `fishSpawn`, `fishUpdate`, `fishAt` en GLSL, define `FISH_COUNT`, uniforms `uFishA/B/C/K`) : 6 bancs, 5 espèces du lagon, ombre sur le sable, fuite quand une planche passe, hasard visuel `fxRand`. Poissons 0,5 m (agrandis), visibles surtout en eau calme. Aucun objet ni appel de dessin en plus, programmes constants. Vol identique (robot 4 courses). Mesure de 30 s demandée (R5) ; si ratée : 3 bancs sans ombre. Sources : `recherche/CORAUX-POISSONS.md`. Outils `outils/robot/poissons.cjs`, `coraux.cjs`.

**Version v2-21h livrée le 09.12.2026** (`versions/etape-v2-21h/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-21h.png ; v2-21g archivée). Demande de Sam du 09.12 (13:02) : « La gestion du pump et de l'énergie est un tout petit peu trop difficile. » Un cran, pas un retour en arrière : `multiplicateurFreinage` 1,5 → 1,4 (vol sans pomper, aile Course, 13,8 → 14,3 s ; v2-21e 18,9 s ; Polyvalente 13,9, Fusée 13,2, Découverte 12,9), `economieEnergie` 0,4 → 0,35 (12,5 % de fatigue en moins par coup). Robot (`bot4`, pause 0,85 s, graines 900-911) v2-21g → v2-21h : entraînement 45,7 → 44,8, course 1 68,1 → 67,8, course 2 76,3 → 76,7, course 3 81,9 → 81,3, lac 1 72,3 → 71,0, lac 2 79,1 → 78,7, lac 3 84,4 → 84,9. Médailles : entraînement 45/50/56, lac 1 72/81/91, le reste inchangé. Adversaires inchangés : en course 1, 0,975 / 0,98 / 0,985 donnent le même écart à ± 0,4 s sur 24 courses (le − 1,3 s de 12 courses était du bruit). Dessin identique à la v2-21g : la mesure du lagon demandée sur la v2-21g vaut pour la v2-21h.

**Décisions de Sam du 09.12.2026 (13:21-13:31)** : obstacles du port = cygnes, mouettes, bouées d'amarrage + grèbe huppé (photo de Sam, il plonge et ressort plus loin). Le port devient **Annecy** (photo modèle de Sam : pontons bois à poteaux blancs, eau turquoise, falaises calcaires ; signée, pas dans le jeu). Nouvel ordre de la carrière : 1. Lac de montagne – Coupe du club (entraînement au lac, le plus facile), 2. Port d'Annecy – Coupe d'Europe (+ 3 %), 3. Lagon de Bora Bora – Coupe du monde (+ 6 %, finale) ; top 3 au général ouvre la suivante. Pas de jet d'eau ; clapot, canot vernis et bateau de promenade gardés. Course libre : les courses d'un lieu s'ouvrent quand le lieu est ouvert en carrière, acquis gardés. Coucher de soleil : course 3 d'Annecy (lu ainsi ; pas au lac ; Bora Bora garde le sien). Fin de carrière : coupe + « Champion du monde ! » + confettis. Livrer sans attendre la mesure du lagon (mesure lagon + Annecy au retour de Sam). Vague du bateau plus près, pour tous les bateaux.

**Version v2-22a livrée le 09.12.2026** (`versions/etape-v2-22a/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-22a.png ; v2-21h archivée). Sam : « la vague doit être plus proche du bateau, derrière, à attraper » (tous les bateaux). Passages `longe` : `ecart` 12 → 6 m (1re vague ≈ 17 m derrière le bateau au lieu de ≈ 34 m), wakeboarder ± 2,5 m. Robot 6 courses : course 1 68,3 → 67,6 s (écart avec le meilleur adversaire − 1,2 → + 0,9 : ils profitent aussi de la vague, réglage en v2-22d), lac 1 70,9 → 71,1. Médailles inchangées. Le code du port (décor genevois provisoire, clapot, canot vernis et bateau de promenade, `portEssai`) est dans la version mais caché, sauf dans le fichier de test (course libre « Port du Léman (aperçu) ») ; il devient Annecy en v2-22b. Lagon et lac identiques au robot hors bateau.

**Version v2-22b livrée le 09.12.2026** (`versions/etape-v2-22b/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-22b.png ; v2-22a archivée). Le port devient Annecy (demandes de Sam du 09.12) : pas de jet d'eau (`makeJetEau` supprimé), eau turquoise claire (`CONFIG.port.eau`), forêts + ceinture de falaises calcaires grises (`falaise` [380, 1300]) + neige au-dessus de 1 450 m, vieille ville basse colorée (`portCityAt`, maisons instanciées à volets et toits à 2 pans, hameaux), 6 pontons bois à poteaux blancs (solides, `addPontoon` lieu 'port'), jetée à feu vert, voiliers. Clapot (`meteo.types.clapot`, `chopSlope` : pousse seulement en descente) et 2 bateaux inventés (canot vernis, bateau de promenade) gardés. Robot : course 1, course 3 et lac 1 identiques à la v2-22a au centième ; robot surfe la vague des 2 bateaux d'Annecy. Coût relatif (rendu logiciel) : port 473 ms, lac 532 ms. Toujours caché dans le jeu de Maël (course libre « Port d'Annecy (aperçu) » du fichier de test). Suite : v2-22c courses d'Annecy, v2-22d carrière.

**Version v2-22c livrée le 09.12.2026** (`versions/etape-v2-22c/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-22c.png ; v2-22b archivée). Les 3 courses d'Annecy (`parcours.port1/2/3`, `PORT`, tracés vers le sud-ouest ≈ 400 / 428 / 464 m) remplacent l'aperçu `portEssai`. Obstacles (Sam, 09.12) : `amarrage` (fixe, rayon 0,5), `mouette` (dérive), `cygne`, `grebe` (nage 6 s, plonge 3 s, ressort ≈ 5 m plus loin ; `o.under` : pas de contact sous l'eau, ni pour les adversaires ni pour les astuces). Météo : clapot, clapot, calme ; course 3 au coucher du soleil (`lumiere.parCourse.port3`, lecture « la course 3 » annoncée à Sam). `updateFog()` : brume du lieu, ou de la lumière au coucher (corrige l'ordre des appels). Canot (tronçon 1) + bateau de promenade (tronçon 4) dans chaque course. Déblocage top 3 (save.debloque.port2/port3). Adversaires 0,955 / 1,014 / 0,99 ; médailles 72/81/90, 75/84/94, 82/92/102 (robot : 71,6 / 75 / 81,7 s, écarts + 0,7 / + 2,8 / + 0,7 s). Lagon et lac identiques (robot + pixel). Annecy seulement dans le fichier de test (`portOpen()` = toutOuvert) jusqu'à la v2-22d.

**Version v2-22d livrée le 09.12.2026** (`versions/etape-v2-22d/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-22d.png ; v2-22c archivée). Carrière dans le nouvel ordre (Sam, 09.12) : `carriere.etapes` lac (Coupe du club) → port (Coupe d'Europe) → lagon (Coupe du monde) ; `championnat.etapes` {lac, port, lagon} (adversaires × 1,06 en Coupe du monde seulement) ; saves `coupeClub`/`coupeEurope`/`coupeMonde`, `carriere.ordre = 2` (une carrière d'avant repart au lac ; médailles, records, courses ouvertes gardés ; `debloque.course1` d'avant = entraînement fini → `lac1`). Entraînement au lac (bois/cygnes/canards aux places des noix/tortues/raies, bateau de ski). Lac − 3 % (0,913 / 0,984 / 0,971). Course libre : ordre de la carrière, lagon ouvert par la carrière ou les acquis. « Champion(ne) du monde ! » + confettis (`confetti()`, mulberry32). Carte : jet d'eau retiré. Robot : lac 71,7 / 77,5 / 83,3 s (écarts − 1,5 / + 2,1 / + 3,5) ; Coupe du monde : le robot sans faute finit 3e (+ 4 s en course 1, + 7,9 s en course 3) → signalé à Sam (proposé : + 3 % si trop dur). Bora Bora en course libre identique.

**Version v2-20b livrée le 09.12.2026** (`versions/etape-v2-20b/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-20b.png ; v2-22d archivée). Contient la v2-20a. D'après les 2 films de Sam du 09.12 (vus image par image, 5 images/s ; vidéos hors GitHub, R30). v2-20a geste de pompe (dessin seulement) : `brasExtension` 1,40 / 0,95 / 1,10 (coudes à hauteur d'épaules, mains vers le haut), `brasFlexion` 0,70 / 0,85 / 0,55, `tenueBras` 0,5 (bras tenus en haut plus longtemps), `avanceBras` 0,10 → 0,03 (le haut du geste des bras tombait avant l'appui), `partFlexion` 0,55 → 0,50, `flexionPompe` 0,68 → 0,78, `extension` 0,36 → 0,40, `penchBustePompe` 0,40 → 0,50, `tangagePompe` 0,14 → 0,18, `pilonnementPompe` 0,09 → 0,13. v2-20b sillage (dessin seulement) : `CONFIG.bateau.ecume` (bande blanche derrière la coque 1,6 m + 0,06 m/m, longueur 55 m, densité 1,4 ; crêtes blanches du V sur 40 m, seuil 0,6), injecté dans le shader par `glNum`. Robot : course 1, lac 1, Annecy 1 identiques au centième à la v2-22d. Outils `geste-pompe.cjs`, `bateau-haut.cjs`. La v2-23 (musique par lieu, commit 52e6a9b) reste hors du jeu jusqu'à l'écoute de Sam.

**Version v2-24c livrée le 09.12.2026** (`versions/etape-v2-24c/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-24c.png ; v2-20b archivée). Plan V2 fini ; Sam (09.12, 21:01) : « oublie la musique » (v2-23 abandonnée, musique d'avant gardée), puis choix « Corriger les petits défauts ». Recherche : 10 courses au robot × 3 tailles d'écran avec `outils/robot/chevauchements.cjs` (transitions CSS coupées, sinon l'opacité reste à 0 en pas à pas) + photos des menus ; aucune erreur JS. v2-24a : `#vague` se place sous `#astuce` tant qu'un conseil est affiché (chevauchement à 1280 × 720 dans 7 courses sur 10, pas à 1920 × 1039). v2-24b : `#etiquettes` avant `#course-hud` dans la page (les noms passaient par-dessus le classement et la barre du haut). v2-24c : accueil « Course de pump foil, du lac de montagne à Bora Bora », « Bienvenue sur l'eau ! », titre d'onglet « Foil Racer ». PIÈGE : une apostrophe dans `CONFIG.version` (chaîne entre ' ') casse tout le script. Robot identique à la v2-20b.

**Version v2-25b livrée le 10.12.2026** (`versions/etape-v2-25b/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-25b.png ; v2-24c archivée, avec son BANC-QUALITE.md). Sam (10.12) : « monter la qualité de l'image ». v2-25a : banc d'essai (touche B) qui mesure chaque morceau d'« Ultra » ajouté à « Beau ». Photo de Sam (1920 × 1200, écran à confirmer) : à pleine finesse, base lagon 16,1 / lac 14,9 / port 14,3 ms (déjà > 12 : la finesse auto descend jusqu'à 85 %) ; rides fines + 0,5 / 1,3 / 1,1 ; caustiques fines − 0,2 / + 0,1 / + 0,1 ; reflet du décor 70 % + 0,3 / 0,6 / 0,9 ; coureurs reflétés + 0,0 / 0,2 / 0,6 ; eau 300 × 512 + 1,7 / 2,3 / 1,9 ; tout + 3,8 / 5,0 / 4,0. Choix de Sam (carte) : « Reflet des coureurs + fond » → `niveaux.beau` causticsFines true, refletCoureurs true. Robot identique à la v2-24c. Mesure 30 s demandée (si ratée : reflet des coureurs sans le port). **Mesure de Sam du 10.12 (PC pro, Bora Bora course 1, fenêtre 1920 × 839, pas plein écran) : 58,8 i/s, 26 ratées, carte graphique 11,4 ms, processeur 7,1 ms (dessin 5,7 ms, 94 objets) → critère OK, mais finesse auto au plancher (85 %) : plus de marge.**

**Version v2-26a livrée le 10.12.2026** (`versions/etape-v2-26a/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-26a.png ; v2-25b archivée). Sam (10.12) : « commence le coucher de soleil dès la course 1 » ; carte : « Il descend de course en course ». `lumiere.types.apresMidi` (40 % du chemin jour → coucher) en course 1, `soleilBas` (70 %) en course 2, `coucher` en course 3 ; champ `dans` + `lightText()` pour le texte du choix de la course. Lac et Annecy inchangés. Robot identique à la v2-25b.

**Version v2-27 livrée le 10.12.2026** (`versions/etape-v2-27/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-27.png, `ecoute/` : 4 MP3 enregistrés par le jeu ; v2-26a archivée). Sam (10.12) : « Supprime la musique que tu as mise en place et, par contre, ajoute des sons liés au saut du ponton, aux pompes, au bruit des vagues, éventuellement aux oiseaux s'il y en a. Et le passage du bateau et les chutes dans l'eau ». Fait : musique des îles de la V1 enlevée (musicUpdate, volumeMusique, tempo) ; CONFIG.son (ambiance par lieu, clapot, surVague, pompe, ponton, autres, bateau, oiseaux) ; soundUpdate (déduit les bruits des états : pas, appel, claque, pompes, sillage, chutes des adversaires, oiseaux), ambienceUpdate (ressac × houle, clapot × rides), boatSound (moteur + harmoniques, étrave, Doppler, gauche/droite), spot/panOf (bruit placé), sons.plouf plus riche. Robot identique à la v2-26a (course1, lac1, port1, course2, course3, port3) ; image identique au pixel. Piège : sons.applaudissements tire Math.random même son coupé → gardé tel quel (sinon les temps des adversaires après ton arrivée changent). Outil d'écoute : /tmp enreg-son.cjs (course en temps réel, son enregistré) copié dans outils/robot/.

**Version v2-28 livrée le 10.12.2026** (`versions/etape-v2-28/`, zip, FICHE, comparaison-v2-28.png ; v2-27 archivée). Sam (10.12) : « Je n'ai pas vu de coucher de soleil » puis « fais en sorte que ce soit un petit peu plus visible. Et pour les autres versions, des nuances plus prononcées. La dernière, tu fais vraiment fin de journée. Faut que le soleil soit déjà couché. Toujours avec la transparence de l'eau ». Cause : direction du soleil 228-262 = dans le dos des coureurs au départ. Fait : apresMidi 15° dir 118, soleilBas 8° dir 108, nouveau type crepuscule (hauteur 1,5°, disque: false = showSunDisc 0, dir 100, exposition 0,6) pour course3 ; port3 garde coucher. lightDir séparé de sunDir (hauteurLampe : lumière des coureurs et du fond de l'eau, uSunDir = lightDir) pour garder l'eau transparente. Robot identique à v2-27.

**Version v2-29 livrée le 10.12.2026** (`versions/etape-v2-29/`, zip, FICHE, comparaison-v2-29.png ; v2-28 archivée). Sam (10.12) : « Enlève tous les bips sonores, ne garde que des sons naturels : le moteur du bateau, le départ du ponton, le pump, le sillage, le vent, la vague ». Fait : CONFIG.son.bips false ; sons.bip/depart/bouee/rate/clic/valide/fanfare/klaxon et playTick muets. Chutes, oiseaux, applaudissements/foule gardés (pas dans sa liste, question posée). Robot identique à v2-28, image identique ; bips.cjs vérifie 0 oscillateur pour les bips.

**Version v2-30 livrée le 10.12.2026** (`versions/etape-v2-30/`, zip, FICHE, comparaison-v2-30.png ; v2-29 archivée). Mesure de Sam (10.12, 15:03, v2-29, lac) : 59,7 i/s, 3 ratées, GPU 12,1 ms (finesse 85 %) → ratée de 0,1 ms ; carte : « Alléger un peu le lac ». 15:04 Sam : version finale AVEC Options + nouveau graphisme, « avec reco ». Fait : CONFIG.lac.refletCoureurs false (applyReflectionQuality selon placeId, appelée par applyPlace), CONFIG.lac.causticsFines false (#if CAUSTICS_HQ && LAC != 1, pas de nouveau programme). Robot identique à v2-29.

**Version v2-31 livrée le 10.12.2026** (`versions/etape-v2-31/`, zip, FICHE, ecrans-options.png ; v2-30 archivée). Plan Options validé par Sam « avec reco ». Fait : ligne ⚙️ Options à l'accueil et dans la pause (game.sub = 'options', openOptions/optionsRows, Échap/Retour = là d'où l'on vient, setPaused remet sub à ''), 3 volumes 0-10 (save.options, CONFIG.son.optionsDepart, applyVolumes), nouveau bus snd.amb (ressac, clapot, vent de la glisse, souffle sur la vague) avec CONFIG.son.volumeAmbiance. Robot identique à v2-30 ; gains vérifiés (5/3/0 → 0,5/0,18/0).

**Version v2-32 livrée le 10.12.2026** (`versions/etape-v2-32/`, zip, FICHE, difficulte-pause.png ; v2-31 archivée). Fait : ligne Difficulté (id niveau) dans optionsRows ; à l'accueil applyLevel tout de suite, en course seulement save.niveau (appliqué par startRace ou showScreen hors course) ; pied de fenêtre LEVEL_INFO + « Il comptera à la prochaine course » ; lignes « Niveau » renommées « Difficulté ». Robot identique à v2-31.

**Version v2-33 livrée le 10.12.2026** (`versions/etape-v2-33/`, zip, FICHE, ecran-touches.png ; v2-32 archivée). Fait : CONFIG.touches (6 actions, touches réservées), save.touches (vérifiée, sinon touches d'origine), remapCode dans le clavier (en course seulement, la touche choisie devient la touche d'origine ; keyboard.down pour bien relâcher), Options → Touches (touchesRows, captureKey, échange, Touches d'origine), keyName/keysIn pour l'aide, les astuces et le panneau des commandes. Robot identique à v2-32.

**Version v2-34 livrée le 10.12.2026** (`versions/etape-v2-34/`, zip, FICHE, comparaison-personnages.png ; v2-33 archivée). Fait : CONFIG.personnagesRealistes (mouille 0,3, mouilleJambes 0,55, assombrirMouille 0,82, lustreTissu 0,55, rougeurs 0,6, contreJour 1,0, forceRebond 0,24, rebond par lieu) ; makeSkinMaterial en MeshPhysicalMaterial (clearcoat = film d'eau, sheen = tissu) ; REAL_GLSL/REAL_LIGHT_GLSL (rougeurs, tissu mouillé, rebond de l'eau, contre-jour) ; RIDER_LIGHT + updateRiderLight (createScene, applyLight, applyPlace). Aucun objet en plus. Robot identique à v2-33.

**Version v2-35 livrée le 10.12.2026** (`versions/etape-v2-35/`, zip, FICHE, comparaison-bateaux.png ; v2-34 archivée). Fait : CONFIG.bateauxRealistes (vernis 0,8, ligneEau 0,15, mouille 0,3, salissure 0,5, reflets 5, hauteurReflets 1,2) ; makeBoatMaterial (MeshPhysicalMaterial, clearcoat sauf matières mates, bande mouillée, ligne de salissure, taches de soleil animées via uTime de l'eau et RIDER_LIGHT.uBounce) dans les 3 fabricants de bateaux. Passagers inchangés. Robot identique à v2-34.

**Version v2-36 livrée le 10.12.2026** (`versions/etape-v2-36/`, zip, FICHE, comparaison-animaux.png ; v2-35 archivée). Fait : CONFIG.animauxRealistes (fibres 0,45, ecailles 0,6, brillance 0,6) ; deform() remodèle les formes existantes (plus de segments, même nombre d'objets donc même hasard) ; animalShader (vPos) : carapace à plaques et rayons, plastron, écailles de la peau, bourre fibreuse, ventre blanc de la raie (normale monde) ; texture de la raie 256 px (mulberry32) ; tête de tortue + 4 cm (dessin seul). Robot identique à v2-35.

**Version v2-37 livrée le 10.12.2026** (`versions/etape-v2-37/`, zip, FICHE, comparaison-oiseaux.png ; v2-36 archivée). Fait : CONFIG.oiseauxRealistes (plumes 0,35, ecorce 0,7, mouille 0,6) ; mergeColored ajoute aKind (0 uni, 1 plumes, 2 écorce, 3 plastique, 4 brillant) ; birdBody (goutte), birdEyes ; tronc déformé ; shader commun des obstacles du lac et d'Annecy (créés avec le hasard prêté : plus de segments sans changer les courses). Robot identique à v2-36. Dernière version du plan « Options + graphisme » ; reste la mesure 30 s puis la version finale.

**Version v2-40 livrée le 10.12.2026** : nouvelle page d'accueil d'après l'image de Sam (titre peint, « Championnat de pump foil », boutons Jouer/Carrière/Garage/Mon personnage/Options, badge pseudo + étoiles, image dans le fichier par assembler.mjs, CONFIG.accueilPeint) ; logo rond du foiler qui saute dessiné par le code (onglet, Options, Effacer ; CONFIG.logo) ; v2-39 visages (sourcils en poils, cils, lèvres, lumière du ciel adoucie sur la peau, CONFIG.visagesJolis) ; v2-40 bateaux (arrondis, passagers avec épaules et bras, CONFIG.bateauxRealistes.formes/passagers). Robot identique (6 courses), coût identique. Contient v2-38 et v2-39.

**Version v2-finale livrée le 11.12.2026** : version finale de la V2, demandée par Sam le 11.12.2026 (« Fais la version finale. »). C'est la v2-40 (accueil peint, logo, visages, bateaux) avec le numéro « V2 version finale – 11.12.2026 » ; rien d'autre ne change (robot identique sur 6 courses). Sur GitHub : main. Pas mesurée sur le PC de Sam (dernière mesure : lac 12,1 ms en v2-29) : la fiche explique la mesure en 6 étapes.

**Version v2-42d livrée le 15.12.2026** (`versions/etape-v2-42d/`, zip, FICHE ; v2-42c archivée ; GitHub main + racine `index.html`). Retour de Sam (Galaxy A15, capture) : « si je pompe trop vite il croit que c'est un double tap pour zoomer la page web… je perds le contrôleur » (page agrandie : croix et haut hors de l'écran). Corrigé : balise viewport `maximum-scale=1, user-scalable=no` ; `preventDefault` sur `touchstart/touchmove/touchend` des boutons et sur `touchstart` de la page pendant la course (les boutons écoutent `pointer`, ils marchent toujours ; menus non bloqués pour garder le « clic ») ; pincement (`touches > 1`, `gesturestart` iPhone) et `dblclick` bloqués ; `resetPageZoom` (visualViewport.scale > 1 : balise viewport réécrite). Zoom non reproductible dans Chromium simulé (déjà bloqué par `touch-action: none`) : cause probable = réglage ou navigateur du téléphone (Samsung Internet ?). PC : images identiques sauf numéro.

**Version v2-43c livrée le 15.12.2026** (`versions/etape-v2-43c/`, FICHE, aperçus ; v2-42d archivée ; GitHub main + racine `index.html`). Contient la v2-43b (classement dans le jeu) et la v2-43c (page d'effacement). Jeu : `CONFIG.classement` (adresse, saison 1, topArrivee 5, topEcran 10, attente 8 s) ; `save.classement` par joueur (`id` tiré par `crypto.getRandomValues`, jamais `Math.random` ; `accord` null/oui/non ; `attente` = meilleur temps par course pas encore envoyé ; `rankingCheck` dans `fillSave`). `rankingFinish` à l'arrivée (`playerFinish`), `rankingSend` (10 temps d'un coup ; 200 → places, 422 pseudo, 409 saison, 429 relance après 11 s, 503 « pas encore ouvert », sans réponse « pas de connexion »), au lancement (4 s) et au changement de joueur. Podium : la question (« Mettre mes temps dans le classement mondial » / « Ne pas les mettre ») juste sous Rejouer, puis le bloc « Classement mondial : 4e sur 8 » + top 5 SOUS les boutons (`rankingPodiumHtml`, la ligne choisie défile à l'écran). Écran `classement` (onglet « Classements » à côté de « Démo », `RANK_SLOT` ; prévu sous Garage en C5 mais un 6e bouton sortait de l'écran d'un téléphone en largeur) : top 10, ← → les 10 courses, ta place. Choix de la course : « Record mondial » (`rankingBest`, au plus toutes les 60 s). Options : « Classement mondial » (non = temps en attente effacés). Serveur : `api/admin.js` (code `ADMIN_CODE` de Vercel comparé par empreinte, 10 mauvais codes = fermé 10 min ; lire une course, effacer un temps, effacer un joueur partout + bloquer son pseudo à plat, débloquer), page `admin.html` (servie en `/admin` par `cleanUrls`, code gardé dans l'onglet seulement). Essais : `essai-api.mjs` (46), `essai-admin.mjs` (14), jeu + fausse base (17 : question, envoi, place, top, écran, record mondial, hors ligne puis envoi, Options non, gros mot, profils). Contrôles : robot course1 + lac1 + port1 (graines 771, 772) identique avec et sans accord, image de course identique au pixel, accueil PC : 5 boutons à la même place + onglet, téléphone 891 × 411 : tout visible. Attend : base créée et `ADMIN_CODE` réglé par Sam.

**Version v2-44a livrée le 16.12.2026** (`versions/etape-v2-44a/`, FICHE, aperçu avant/après ; v2-43c archivée ; GitHub main + racine `index.html`). Étape 11.3 (« monter la qualité de Beau en fin de projet ») : demande de Sam du 15.12 « plus belle image sur PC », plan `plan/PLAN-QUALITE-PC.md`, Sam « ok pour tes recos » (16.12, Q1-Q4 : alléger d'abord à image égale, puis rides fines, fond du lagon préparé si invisible, Qualité dans Options sur PC). Constat : la marge était déjà prise (v2-25b : 11,4 ms à 85 % de finesse ; lac v2-29 12,1 ms). Profil de l'eau en rendu logiciel : le filtrage anisotrope ×16 des textures de l'eau (`uDetail`, `uCaustics`, 256², lues ≈ 10 fois par point, eau vue de biais) coûtait le plus (16 → 8 : − 26 % pour l'eau seule, image : < 0,1 % des points changent de plus de 8/255) ; la profondeur du lagon (`floorDepth`) ≈ rien en rendu logiciel. Changements : `CONFIG.niveaux.beau/ultra.anisoEau` 8 (appliqué dans `applyQuality` ; téléphones : valeur d'avant), `water.renderOrder = 1` (eau dessinée après les objets opaques : test de profondeur avant le calcul, image identique). Rendu logiciel (cout-lieux) : lagon 629 → 473, lac 604 → 416, port 530 → 359 (− 25 à − 32 %). Banc B v2-44a : lignes « comme avant » (les 2, chacun), « fond du lagon sans calcul » (define `FLOOR_FAST`, banc seulement), + rides fines, + vagues plus rondes. Contrôles : robot course1 + lac1 + port1 (graines 777, 778) identique, images à la caméra du jeu (6 instants, 3 lieux, coucher) identiques à l'œil. Attend : photo du banc B + mesure 30 s au lagon. Suite : v2-44c Qualité dans Options sur PC, puis v2-44b embellir selon la marge mesurée.

**Version v2-45a livrée le 16.12.2026** (`versions/etape-v2-45a/`, FICHE, aperçus parcours, caméra du jeu, écrans ; v2-44a archivée ; GitHub main + racine `index.html`). Demandes de Sam du 15.12.2026 (« deux courses et pas trois par map », « chaque course a un parcours différent de bouées », top 3 des 2 courses pour ouvrir la map suivante), plan `plan/PLAN-DEUX-COURSES.md`, recos D1-D7 acceptées le 16.12.2026. Gardés : lac 1 et Bora Bora 1 (robot identique). Nouveaux : lac 2 double banane (416 m, robot 1:21), Annecy 1 tour du quai (433 m, 1:16), Annecy 2 escargot (462 m, 1:27), Bora Bora 2 grand triangle (464 m, 1:23) ; obstacles placés là où le robot va tout droit ; adversaires et médailles réglés au robot (24 courses). Règle : `save.top3` + `stageUnlockAfter` ; la Coupe n'ouvre plus rien. Sauvegarde tour 9 : étoiles gardées (`etoilesAcquises`), records/médailles des 4 nouveaux parcours et Coupes en cours remis à zéro. Classement saison 2, 7 courses (api/_commun.js, admin.html ; bug corrigé dans api/admin.js : nombre de temps effacés calculé pour 10 courses). À suivre : v2-45b (lumière et météo), v2-45c (bateaux).

**Version v2-44c livrée le 16.12.2026** (`versions/etape-v2-44c/`, FICHE, aperçu ; v2-45a archivée ; GitHub main + racine `index.html`). Contient la v2-45a. Q4 de Sam (16.12) : Options → « Qualité de l'image » sur PC (`PC_QUALITIES` auto / beau / ultra, `save.qualitePC` commun à tous les joueurs via `sharedSettings`, `applyPcQuality` : auto = comme avant (Ultra essayé si `looksPowerful`, sinon Beau), beau/ultra imposés sans essai ; appliqué au lancement si ≠ auto ; ligne cachée sur écran tactile, où « Qualité de l'image » tactile reste). Contrôles : robot course1 + lac1 + port1 identique à la v2-45a, images de course identiques au pixel. Attend toujours : banc B + mesure 30 s (v2-44a), puis v2-44b.

**Version v2-44b livrée le 16.12.2026** (`versions/etape-v2-44b/`, FICHE, aperçu avant/après ; v2-44c archivée ; GitHub main + racine `index.html`). Banc B de Sam (16.12, v2-44a, 1920 × 1200, finesse 100 %) : lagon 14,3 ms (v2-43c : 17,4 ; anisotrope seul + 1,8 ; ordre de dessin + 0,4 ; fond sans calcul − 1,6 ; rides fines + 0,4 ; vagues plus rondes + 2,1), lac 11,3 (14,5 ; rides + 0,9 ; vagues + 1,7), port 11,3 (14,3 ; rides + 0,7 ; vagues + 1,4). Q3 : profondeur du lagon préparée une fois (`bakeLagoonFloor` : rendu de `floorDepth` dans une cible R16F 1950 × 1320, 2 m par point, barrière + 500 m (`CONFIG.lagon.fondPrepare`), hasard prêté ; `floorDepthT` lit l'image, calcul normal hors de l'image ; define `FLOOR_TEX`, réglage `niveaux.beau/ultra.fondPrepare`, téléphones inchangés ; sans `EXT_color_buffer_float` : calcul normal). Images de course au lagon : écart max 1/255. Robot course1 + course2 + lac1 identique. Banc B : lignes « fond recalculé (avant) » et « + rides fines ». Attend : mesure 30 s Bora Bora 1 ; puis rides fines si la finesse reste à 100 % (sinon question à Sam). Vagues plus rondes : trop chères.

**Version v2-45b livrée le 16.12.2026** (`versions/etape-v2-45b/`, FICHE, aperçu avant/après caméra du jeu ; v2-44b archivée ; GitHub main + racine `index.html`). D5 de Sam (16.12) : une lumière et une météo par course. Lac 1 matin calme, lac 2 midi vent, Annecy 1 jour clapot, Annecy 2 coucher brise du soir, Bora Bora 1 fin d'après-midi houle, Bora Bora 2 crépuscule grosse houle (houle × 1,4). Vent et brise ne poussent pas : robot identique au centième sauf Bora Bora 2 (1:19 au lieu de 1:23) → adversaires × 1, médailles 80/90/100, classement 80 s. Contient la v2-44b.

**Version v2-45c livrée le 16.12.2026** (`versions/etape-v2-45c/`, FICHE, aperçu sur le sillage avec la caméra du jeu ; v2-45b archivée ; GitHub main + racine `index.html`). D6 de Sam (16.12) : taille des vagues de bateau par course. Lac 2 petites (0,6 m, 4 vagues), Annecy 1 et Bora Bora 2 grandes (1,2 m, 8), les autres moyennes (0,9 m, 6). Nouveau réglage `CONFIG.bateau.bonusTaille` (vitesse maxi sur le sillage ± 5 % par 0,3 m). Robot : vitesse maxi sur le sillage 25,0 (petites) / 26,7-27,1 (moyennes) / 29,2 km/h (grandes) ; temps des courses inchangés à ± 0,5 s ; aucune chute aile hors de l'eau ; lac 1 et Bora Bora 1 identiques au centième. Écart au plan : les 2 bateaux d'Annecy d'une même course ont la même taille de vagues (une seule forme de sillage à la fois).

**Version v2-45d livrée le 16.12.2026** (`versions/etape-v2-45d/`, FICHE, aperçu ; v2-45c archivée ; GitHub main + racine `index.html`). Sam (16.12) : « fais en sorte qu'on puisse déverrouiller toutes les courses pour qu'on puisse tout de suite sélectionner sa course » ; carte : « Course libre toute ouverte ». `CONFIG.carriere.courseLibreOuverte` : `courseOpen` vrai pour les 7 courses ; messages « course 2 débloquée » coupés ; Carrière inchangée (stageOpen, save.top3).

**Version v2-44d livrée le 16.12.2026** (`versions/etape-v2-44d/`, FICHE, aperçu Beau / Ultra ; v2-45d archivée ; GitHub main + racine `index.html`). Contient la v2-45d. Sam (16.12, 12:18) : « Ça fonctionne bien. Autant la laisser en Ultra. » ; carte : « Auto essaie Ultra partout ». `CONFIG.ultraAuto` { tousLesPC, fenetre 3 s, fenetresLentes 2 } : en Auto, tous les PC (sauf rendu logiciel et `save.ultraLent`) partent en Ultra (`applyPcQuality`, au démarrage aussi) ; `ultraWatch` en course (pas au drone) : finesse au plancher et < `ultraIpsMin` (55) pendant 2 bilans → Beau + `save.ultraLent` (commun aux joueurs) ; remettre Auto dans Options efface `ultraLent`. Beau/Ultra choisis à la main : imposés. Contrôles : logique testée (40 i/s → Beau, mémoire, 59 i/s ou finesse 100 % → Ultra gardé), robot course1 + lac1 identique à la v2-45d (rendu logiciel = Beau). Attend : mesure 30 s en Ultra sur le PC de Sam (critère : ≥ 58 i/s ; GPU peut dépasser 12 ms en Ultra, choix de Sam).

**Version v2-43a livrée le 15.12.2026** (serveur seulement : le jeu `index.html` ne change pas ; GitHub main). Demande de Sam du 15.12 : « comment enregistrer les scores des personnes et faire un tableau ? une base de données ? ». Option A (Vercel + Upstash Redis gratuit, pseudo seul) puis « ok pour tes recos » C1-C13 (`plan/PLAN-CLASSEMENT.md`). Boîte aux lettres `api/scores.js` (POST : jusqu'à 10 temps d'un coup, une ligne par joueur et par course, meilleur temps gardé par `ZADD LT CH` ; GET `?course=…&id=…` : top N + ta place ; GET `?meilleurs=1`) et `api/_commun.js` (saison 1, temps de l'or des 10 courses, refus sous 80 % de l'or, 1 envoi / 10 s par appareil par empreinte d'adresse effacée après 10 s, pseudo 2-16 caractères nettoyé, gros mots « dans le pseudo » et « mot entier », pseudos effacés par Sam refusés). Base par fetch (API REST Upstash, `KV_REST_API_URL` / `KV_REST_API_TOKEN` remplies par Vercel), pas de npm, aucun secret dans le dépôt. `vercel.json` (fonction à Francfort, `fra1`) ; `.vercelignore` laisse passer `api/` et `vercel.json`. Essais : `node outils/classement/essai-api.mjs` (fausse base `fausse-base.mjs`, 46 essais bons). Sans base branchée, la boîte répond 503 : le jeu n'est pas touché. Attend : Sam active la base sur Vercel (plan § 5).

**Version v2-42c livrée le 15.12.2026** (`versions/etape-v2-42c/`, zip, FICHE, aperçus ; v2-42b archivée ; GitHub main + racine `index.html`). Mode allégé (M5, M6 ; téléphone de test de Sam : Galaxy A15). `CONFIG.niveaux.leger` (finesse 1 point = 1 pixel, eau 110 × 160, 1 couche de détail, reflet du décor 25 %, 1 banc de poissons sans ombre, fond simple) et `tresLeger` (finesse 0,75, eau 80 × 112, ni reflet du décor (`reflets: false`, `renderReflection` sauté), ni poissons, ni caustiques) ; `applyQuality` règle aussi `REFLETS`, `FISH_USE`, `FISH_SHADOW`, `FLOOR2`, `CAUSTICS` (Beau et Ultra : valeurs d'avant). `CONFIG.qualiteTactile` : Léger au départ sur `(pointer: coarse)`, `autoRes.updateMobile` (bilan toutes les 3 s : sous 40 i/s finesse − 0,1 jusqu'à 0,6, puis Très léger après 2 bilans sous 28 ; remonte au-dessus de 56, plus de remontée après une rechute ; 1er bilan ignoré). Pas d'anticrénelage sur `(pointer: coarse)`. Options (écran tactile) : « Qualité de l'image » (Auto, Beau, Léger, Très léger ; `save.qualiteTactile`, commun à tous les joueurs) et « Fluidité (test) » (panneau `#infos`). Rendu logiciel (comparaison relative, téléphone 891 × 411 à 2,6 points) : Léger ≈ 45-50 % du coût de Beau, Très léger ≈ 25 %. Contrôles : PC images identiques sauf numéro, robot course1 + lac1 identique, toucher simulé repassé.

**Version v2-42b livrée le 15.12.2026** (`versions/etape-v2-42b/`, FICHE, aperçu ; v2-42a archivée ; GitHub main + racine `index.html`). Écran du téléphone (M4, plan `plan/PLAN-MOBILE.md`) : `CONFIG.tactile.pleinEcran` (`enterFullscreen` au doigt levé : `requestFullscreen` + `screen.orientation.lock('landscape')`, rien sur iPhone), balises `apple-mobile-web-app-capable` et `mobile-web-app-capable` (plein écran une fois ajouté à l'écran d'accueil) ; `tourneEcran` (`#tourne` en hauteur, `checkPortrait`, pause de la course dans `updateTouchControls`) ; `textesPlusGros` 1,3 (classe `petit-ecran` quand la réduction de `#ui` passe sous 0,85) ; accueil peint plafonné à 2,32 × la hauteur en tactile (bouton Options visible sur un écran très large, bande bleue à droite). PC : images identiques sauf numéro de version.

**Version v2-42a livrée le 15.12.2026** (`versions/etape-v2-42a/`, FICHE, aperçus ; v2-41c archivée ; GitHub main + racine `index.html` pour Vercel). Demande de Sam du 15.12 : « peux-tu rendre compatible avec téléphone iPhone et Android ? et tablette tactile ? ». Plan `plan/PLAN-MOBILE.md` (v2-42a commandes, v2-42b écran, v2-42c mode allégé), recos M1-M9 acceptées (« ok pour tes recos »), appareils de test : Galaxy Tab S10 Lite et Galaxy A15. Écran tactile : `CONFIG.tactile` ; `touch` (on, device, scale) ; `touchKeyDown/Up/Tap` (mêmes touches que le clavier, dans `keyboard.held/queue`) ; croix `padKeys` (diagonale ± 20° = deux flèches, ← + ↑ = virage serré) ; gros bouton `bigButtonCode` (GO = Entrée en état ponton/course, POMPE = Espace) ; SAUT (Ctrl), pause (Échap), PASSER (Entrée, drone et ralenti) ; `updateTouchControls` chaque image (états jeu, passer, fin, démo) ; boutons montrés au premier toucher (`pointerdown` tactile) et cachés à la première vraie touche ; `touch.device` = `(pointer: coarse)`. Petit écran : tout l'affichage dans `#ui`, réduit d'un coup par `applyUiScale` (taille virtuelle 1140 × 640, Galaxy A15 en largeur ≈ 0,64) ; vw/vh du style remplacés par `var(--vw, 1vw)` (identique sur PC) ; noms au-dessus des coureurs avec `uiWidth/uiHeight`. Textes : `touchText` (Entrée → GO, Espace → POMPE, Ctrl → SAUT, aides clavier enlevées), `keyName` donne le nom du bouton. Pseudo : champ `#saisie` (clavier du téléphone), mêmes lettres permises. Démo : boutons montrés et allumés, toucher l'écran = retour. Contrôles : images PC avant/après identiques (sauf numéro), robot course1 + lac1 (graines 771, 772) identique, toucher simulé (croix, diagonale, 3 pompes, saut, pause, PASSER, GO, pseudo).

**Version v2-41c livrée le 13.12.2026** (`versions/etape-v2-41c/`, zip, FICHE ; v2-finale archivée ; GitHub main + racine `index.html` pour Vercel). Demandes de Sam du 11 et du 12.12.2026 : accueil sans cadre « Salut… étoiles » ni aides de touches ; onglet « Démo » au-dessus de « Jouer » (carte : le jeu se joue tout seul ; refaite 2 fois : v2-41 panneau des touches, v2-41b grosse touche, v2-41c = 5 étapes une touche à la fois : Entrée, Espace, ↑ puis ↓, ← puis →, Ctrl ; pumper seul, eau calme, caméra de côté, ≈ 22 s, ne compte jamais) ; avant-bras du pumper peint relevé de 28° au coude (outils/bras-accueil.py) ; plus de choix de la peau ; un profil par joueur (carte : « Un profil par joueur sur le PC » ; actif dans foilracer.v1, autres dans foilracer.joueurs.v1 ; volumes, son et touches communs ; Effacer = joueur en cours). Robot identique sur 6 courses. Pas mesurée.

**Version v2-21g livrée le 09.12.2026** (`versions/etape-v2-21g/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-21g.png ; v2-21f archivée). Mesures de Sam du 09.12 : banc v2-21e (1920 × 1031) lagon 17,5 ms (85 % 13,8 ; sans eau 3,9 ; sans coraux ni poissons 13,7 ; sans reflet 17,0), lac 13,9 (85 % 11,5 ; sans eau 4,8 ; montagnes simples 13,2 ; sans montagnes 12,6) ; mesure 30 s lac v2-21f **OK** (60,0 i/s, GPU 10,8 ms) ; mesure 30 s lagon v2-21f ratée (53,2 i/s, 188 ratées, GPU 13,3 ms, finesse 85 %). Eau : lectures des coraux v2-15 (t1, t2, polypes < 70 m) seulement si `coralN > thr − 0,11`, caustiques seulement à < 180 m (image identique au pixel) ; poissons 3 bancs, ombre 0 (`FISH_SHADOW`), repli prévu à la v2-15. Defines du banc d'essai : `FISH_USE`, `FISH_SHADOW`, `FLOOR2`, `CAUSTICS` (valeurs du jeu normal par défaut) ; banc v2-21g : poissons, coraux simples, caustiques, fond simple, reflet, 85 %, 75 %. Rendu logiciel : lagon − 18 %, au niveau du lac. textureGrad essayé puis retiré (beaucoup plus lent en rendu logiciel). Vol identique (robot 3 courses). Mesure 30 s au lagon demandée.

**Version v2-21f livrée le 09.12.2026** (`versions/etape-v2-21f/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-21f.png ; v2-21e archivée). Demande de Sam du 09.12 : « il faut aussi que le pumper vole moins longtemps sans pumper, sinon trop facile ». Carte posée (× 1,5 reco / × 1,8 / × 1,3) ; livrée avec la reco en attendant. `CONFIG.glisse.multiplicateurFreinage` 1,5 (freinage et freinageVitesse de toutes les ailes, dans `applySettings`) : aile Course, vitesse max → chute 19 → 14 s (11 km/h : 14 → 10 s). `economieEnergie` 0,4 (energieParCoup × 0,4 : à 1, 0,77 et 0,55, le robot est à sec vers 60-80 s en course 3). Fusée freinage 0,21 / 0,0024 (garde ≈ 4 % d'avance). Adversaires : course 1 0,975, course 2 1,045 → 0,99 ; médailles entraînement 46/51/57, course 1 68/76/86, course 2 76/85/95 ; course 3 et lac inchangés. Robot : option `pause` (glisse 0,85 s après chaque salve, sinon il pompait en continu « Laisse glisser ») ; repère 12 courses : entr. 45,7, c1 68,1, c2 76,3, c3 81,9, lac 72,5 / 79,1 / 84,4. Outil `outils/robot/glisse-sans-pomper.cjs`. Mesure du lac + banc toujours attendus.

**Version v2-21e livrée le 09.12.2026** (`versions/etape-v2-21e/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-21e.png ; v2-21d archivée). Mesure de Sam au lac (v2-21d, 09.12) ratée : 56,5 i/s, GPU 13,1 ms, finesse 85 % → arrêt R1. Montagnes du lac : bruit lu dans une image (`lakeNoiseTexture`, `CONFIG.lac.bruit`, créée avec un hasard prêté, mipmaps) au lieu de 24 sinus par point ; eau : bloc corail sauté au lac (`#if LAC == 0`). Banc d'essai de la carte graphique (`outils/banc-gpu.js`, touche B à l'accueil, seulement dans le fichier de test fabriqué par `outils/fichier-test.mjs`) : lagon et lac, 4 directions, variantes reflet / eau / eau sans coraux ni poissons / montagnes simples / sapins / montagnes / image à 85 %. Constat en rendu logiciel : le lac coûte moins que le lagon (l'eau prend presque tout) → le banc sur la machine de référence doit dire si le lagon a grossi depuis la 1v (v2-14, v2-15, v2-17 jamais mesurées). Vol identique (robot 6 courses), lagon identique au pixel. Demande de Sam du 09.12 (voler moins longtemps sans pomper) : carte posée, v2-21f.

**Version v2-21d livrée le 09.12.2026** (`versions/etape-v2-21d/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-21d.png ; v2-21c archivée). Île 2, le lac, partie 4 : le Championnat d'Europe (R19-R22, R24, Q9). Un championnat par étape : `CONFIG.championnat.lac` (lac1-3), `champId()` (game.etape choisi sur la carte), `champDef`, `champSave` (`save.championnat` = lagon, `save.championnatLac` = lac), `champOrder` (classement sans noms, aussi pour la sauvegarde), `stageOpen`, `NEXT_STAGE`. Q9 corrigée : top 3 au général (`CONFIG.championnat.ouvre` 3) ouvre l'étape suivante (avant : il fallait gagner la Coupe) ; `save.carriere.meilleur` par étape ; à la relecture, une Coupe finie dans le top 3 ouvre le lac. Carte : lac `pret: true`, cadenas « fermé », statut « meilleur : 3e » / « 🏆 gagné ». Vol identique (robot lagon). Outil `outils/robot/championnat-europe.cjs`. Le lac est fini ; suite : v2-22 port.

**Version v2-21c livrée le 09.12.2026** (`versions/etape-v2-21c/`, zip avec `index-test-lac-ouvert.html`, FICHE, comparaison-v2-21c.png ; v2-21b archivée). Île 2, le lac, partie 3 : les 3 courses du lac (R31, R33, Q9) et leurs obstacles (choix de Sam du 09.12.2026 : bois flotté, cygnes, canards). `CONFIG.parcours.lac1` (boucle 389 m, adversaires 0,94), `lac2` (spirale 427 m, 2 épingles, 1,014), `lac3` (456 m, 1,0), avec `bois`, `cygnes`, `canards` ; `lacEssai` supprimé. `CONFIG.obstacles.bois/cygne/canard`, `mergeColored`, `makeLogGeo/makeSwanGeo/makeDuckGeo`, `createLakeObstacles` (3 InstancedMesh à couleurs par sommet, créés avec un hasard prêté), astuces bois/cygne/canard. `LAC`, `TOUTES` (étoiles, médailles, sauvegarde), `lakeOpen()`, `save.debloque.lac2/lac3` (top 3), `CONFIG.carriere.toutOuvert` (fichier de test). Médailles lac 73/82/92, 79/89/100, 82/92/103. Bateau de ski nautique dans les 3 courses (lac 3 : tronçon 2). Robot : lagon identique ; lac 1 écart + 0,3 s, lac 2 + 3,7 s, lac 3 + 4,4 s (R33). Contact du tronc 0,8 m. Outils `lac-obstacles.cjs`, `course-libre-lac.cjs`. Suite : v2-21d Championnat d'Europe + carrière (top 3 ouvre l'île suivante, Q9).

**Version v2-21b livrée le 08.12.2026** (`versions/etape-v2-21b/`, zip, FICHE, comparaison-v2-21b.png ; v2-21a archivée). Île 2, le lac, partie 2 : le bateau de ski nautique (R31). `createSkiBoatMesh` (bateau de wakeboard inventé : coque basse à bande rouge, pare-brise enveloppant, arceau en A d'où part la corde, plateforme de bain ; wakeboarder et corde à part), `skiBoats` (créés dans `warmUpShaders` avec un hasard prêté), `boatFor(slot, p)` et `showBoat`, le bateau d'un passage gardé dans `race.boat.slots[i].bt`, `skierUpdate` (wakeboarder `corde` m derrière sur la route du bateau, va-et-vient ± `ecartSkieur`, gerbe avec `fxRand`, toucher = chute). `CONFIG.bateau.ski`, `passages.lacEssai` (`modele: 'ski'`, mêmes vagues que la course 1, taille 1,3), `annonceSki`. Source : evo.com (corde 17-23 m, 29-39 km/h). Lagon identique (robot 4 courses). Au lac, le robot surfe la vague 12-13 s. Outil `outils/robot/bateau-ski.cjs`.

**Version v2-21a livrée le 08.12.2026** (`versions/etape-v2-21a/`, zip, FICHE, comparaison-v2-21a.png ; v2-19 archivée ; la v2-20 attend les 6 films de Sam). Île 2, le lac de montagne, partie 1 : le lieu (idée 1, R24, R31). `CONFIG.lac` (rectangle arrondi |x|⁴+|z|⁴, eau vert-bleu plus sombre, rive, montagnes à 2 étages : collines boisées + sommets enneigés, 2 200 sapins, 42 chalets, brume). `makeNoise2`, `lakeShore`, `makeLake` (terrain en anneau 720 × 30, matière calculée dans la carte graphique : graviers, prés, forêt, roche, neige ; sapins et chalets en InstancedMesh ; terrain et chalets dans le reflet). GLSL : `#if LAC` remplace `reefDist`, `reefPass`, `floorDepth`. `applyPlace(id)` : objets du lagon cachés (`decor.lagonOnly` : île, îlots, cocotiers, rouleaux, bungalows et bras de l'hôtel), define `LAC`, couleurs de l'eau, corail, écume et poissons coupés, brume. Pontons des bras et bungalows marqués `lieu: 'lagon'`. Parcours `lacEssai` (tracé de la course 1, sans obstacles, `mousse: false`, météo calme, adversaires 0,97) dans la course libre (`LIBRE`), sans médailles ni étoiles. Lagon identique (robot 4 courses, course 1 au pixel). Au lac : 85 appels de dessin au lieu de 111. Mesure 30 s demandée (R5). Question posée à Sam : obstacles du lac. Outil `outils/robot/lac.cjs`.

**Version v2-19 livrée le 08.12.2026** (`versions/etape-v2-19/`, zip, FICHE, comparaison-v2-19.png ; v2-18 archivée). Caméra télé 2, ralenti de l'arrivée (idée 8, R29) : `CONFIG.cameraTele.ralenti` (6 s, 2 angles, moment revu de − 1,5 s à + 0,5 s autour de la ligne). `replayRecord` (fin de `update`) garde 4 s de position, rotation, échelle et visibilité de chaque morceau des coureurs (`race.rec`, 264 morceaux en course 1, ≈ 0,05 ms par image, tableaux réutilisés) ; `race.lineTime` posé dans `playerFinish`. À `race.endAt` : `replayStart` (HUD caché, gerbes et sillage en V cachés, pose actuelle gardée) puis `replayUpdate` (angle 1 de côté qui suit le joueur, angle 2 fixe au bout de la ligne, eau/décor/ciel au temps revu, bandeau `#tele`), `replayEnd` (pose remise, `champAward`, podium). Entrée passe. Pas de ralenti si 3 vies perdues. Vol identique (robot 4 courses). Outil `outils/robot/ralenti.cjs`.

**Version v2-18 livrée le 08.12.2026** (`versions/etape-v2-18/`, zip, FICHE, comparaison-v2-18.png ; v2-17 archivée). Caméra télé 1, drone au départ (idée 8, R29) : `CONFIG.cameraTele.drone` (4 s, trajet courbe départ → milieu → caméra du ponton, champ 50° → 58°). `startRace(key, opts)` : `opts.rejouer` (Rejouer, Recommencer) = sans drone ; sinon `race.drone`, `race.goTime = Infinity`, coureurs au ponton, `droneSetup` (warmUpShaders avec la caméra posée à l'arrivée du drone), HUD caché, message « Course N · Lagon de Bora Bora · Entrée pour passer ». `droneUpdate` (la course ne tourne pas : seule l'eau, le décor, le public et les coureurs au repos bougent), `droneEnd(skipped)` puis `beginCountdown` (ancienne fin de startRace). Entrée passe le drone (pas de faux départ), Échap = pause. Public à 0,6 pendant le drone. Vol identique (robot 4 courses, drone passé par `bot.cjs`). Mesure 30 s demandée (R5). Outil `outils/robot/drone.cjs`.

**Version v2-17 livrée le 08.12.2026** (`versions/etape-v2-17/`, zip, FICHE, comparaison-v2-17.png ; v2-16 archivée). Spectateurs et drapeaux (idée 23, R28) : `CONFIG.spectateurs` ; `decor.walk` (passerelle et place de l'hôtel, posés dans `makeHotel`) ; `createCrowd` (graine fixe `mulberry32(20261217)`) : 38 spectateurs (26 sur les 55 derniers mètres de la passerelle, 12 sur la place) en une seule InstancedMesh (`makeSpectatorGeometry`, `CROWD_GLSL` injecté après `#include <common>` : bras qui applaudissent, petit balancement) + 6 drapeaux InstancedMesh qui flottent avec `decor.wind` (couleurs du joueur et des 4 adversaires) + mâts fusionnés, tout au calque REFLET ; `crowdUpdate` : applaudit au départ (4 s), à l'arrivée (6 s), quand le joueur passe à < 30 m et au podium ; `sons.foule` (fxRand) au plus toutes les 6 s. Plage pas faite (trop loin de la course). Vol identique (robot 4 courses). + 2 appels de dessin, programmes constants. Mesure 30 s demandée (R5). Outil `outils/robot/spectateurs.cjs`.

**Version v2-16 livrée le 08.12.2026** (`versions/etape-v2-16/`, zip, FICHE, comparaison-v2-16.png ; v2-15 archivée). Coucher de soleil (idée 16, R13) en course 3 : `CONFIG.lumiere` (parCourse, types jour/coucher), `lightOf`, `applyLight` (ciel, `sunDir`, lumière, `skyFill` HemisphereLight éteinte le jour mais présente dès le départ pour ne rien recompiler, eau `uSunColor`/`uAmbient`/`uLight16` : lumière sous l'eau et chemin doré, brume, exposition, puis image du ciel et lumière d'ambiance refaites avec un hasard à part). Menus et autres courses de jour (course 1 identique au pixel). Texte « au coucher du soleil » au choix de la course et au départ. Ombres longues pas faites (pas d'ombres portées dans le jeu). Vol identique (robot 4 courses). Outil `outils/robot/coucher.cjs`.

**Version v2-04 livrée le 08.12.2026** (`versions/etape-v2-04/`, zip, FICHE, comparaison-v2-04.png ; v2-03 archivée). Éclaboussures (idée 22, R9) : `CONFIG.eclaboussures` ; hasard visuel séparé `fxRand` (la course ne change pas) ; `fxSplash` au contact (`rider.touching`), `splashSound` (joueur, 0,25 s mini) ; V de Kelvin 19,5° (`createSplashFx`, 5 plans texturés, + 8 cm au-dessus de l'eau, sans tone mapping) ; 8 taches d'écume (`foamAt2`) aux chutes, départs ponton et eau profonde, retombées de saut ; `splashFxUpdate`. Robot avec chute à 20 s : identique à la v2-03 au centième. Mesure 30 s demandée (R5).

**Version v2-03 livrée le 08.12.2026** (`versions/etape-v2-03/`, zip, FICHE, comparaison-v2-03.png ; v2-02 archivée). Aspiration (idée 19, Q5, R8) : `CONFIG.aspiration` (gain 0,04 sur la vitesse max, 2-8 m, largeur 1,2 m, angle 30°, fondu 0,5 s) ; `draftTarget` / `draftStep` (joueur : pas sur vague ni en saut ; adversaires : pas sur sillage/mousse ni en saut, `o.cruise × (1 + gain × draft)`) ; mot `#aspiration` ; 16 rubans face caméra à queue transparente (`createDraftLines` / `draftLinesUpdate`). Sans aspiration = v2-02 au centième. Robot 12 courses : course 1 66,3 s, course 2 74,2 s, médailles gardées.

**Version v2-02 livrée le 08.12.2026** (`versions/etape-v2-02/`, zip, FICHE, comparaison-v2-02.png ; v2-01 archivée). Sam a validé R1-R33 (`plan/QUESTIONS-V2-SUITE.md`, 08.12 13:51) : versions enchaînées sans OK. Pompe parfaite (idée 18, Q4, R6, R7) : `CONFIG.glisse.pompeParfaite` (0,30-0,45 s, coups 2-3 de la salve, après `debutGlisse`, bonus 1,05, lumière 0,4 s) ; `rider.perfect/perfectTime/perfectBurst` ; points dorés (`#salve i.on.parfait`) ; sprite doré sur le nez de la planche (`createPerfectGlow` / `perfectGlowUpdate`, sans profondeur ni tone mapping). Adversaires × 1,013 (19,59 / 18,30 / 18,51 / 17,91). Médailles course 1 : 67/75/84. Vol sans bonus + anciennes vitesses = v2-01 au centième. Robot : course 1 − 0,8 s, 62 → 58 coups.

**Version v2-01 livrée le 08.12.2026** (`versions/etape-v2-01/`, zip, FICHE, comparaison-v2-01.png ; 1v archivée ; première version du plan V2, `plan/PLAN-V2-NIVEAU-SUPERIEUR.md`). Mesure 1v de Sam (08.12) : 59,9 i/s, 1 ratée, GPU 10,3 ms, image pas floue (« non parfait »). Médailles au temps (Q3) : `CONFIG.medailles.temps` [or, argent, bronze] entraînement 44/49/55, course 1 68/76/85, course 2 75/84/94 (robot sans faute aile Course : 42-44, 66-68, 72-76 s) ; `aileDecouverte` 1,10 (le niveau ne change pas la vitesse, l'aile si). `medalTimes` / `medalFor` / `medalLine` ; affichées au ponton (« Temps à battre »), dans « Choisis ta course » (temps + meilleure médaille, rond à côté du nom), à l'arrivée et au podium (médaille suivante, ou temps manquant pour le bronze). `save.medailles` (meilleure par course, `fillSave` ignore les valeurs inconnues). Vol identique (robot, 6 courses au centième). Attend : avis de Sam et de Maël sur le dosage des temps.

**Version 1v livrée le 08.12.2026** (`versions/etape-v1-1v/`, zip, FICHE, comparaison-1v.png ; 1u archivée). Choix de Sam (carte, 08.12) : « 1v : résolution auto + Plouf léger ». Mesure 1u : 57,9 i/s, 59 ratées, GPU 12,2 ms (image 1920 × 1039, écran plus grand que pour la 1t), CPU 3,8 ms, 0 programme. `autoRes` + `CONFIG.resolutionAuto` (gpuMax 11,5, gpuRemonte 9,8, finesseMin 0,85, pas 0,05, attente 3 s ; sans minuterie GPU : images ratées sur 2 s) : multiplie le pixelRatio ; `gpuTimer.n` compte les moyennes. `CONFIG.plouf` (grossesGerbes 0,6 pour les gerbes ≥ 60 gouttes, hasard toujours tiré pour chaque goutte ; tailleMaxPx 40 → uniform uMaxPx des particules). Panneau I : finesse en cours / mini ; résultat de mesure : finesse au plus bas et à la fin. Robot : 9 courses avec chute à 20 s identiques au centième ; test simulé 12,5 → 85 %, 9 ms → 100 %. Attend : mesure de 30 s de Sam.

**Version v2-46a livrée le 21.12.2026** (`versions/etape-v2-46a/`, FICHE, avant/après ; v2-44d archivée ; GitHub main + racine `index.html`). Critique des menus avec les règles d'Impeccable (`plan/CRITIQUE-MENUS.md`, 16.12, note 28/40) ; Sam (21.12) : « ok » aux recos Q1-Q7, puis « améliore du mieux que tu peux le graphisme… en totale autonomie, livre une version finie ». `CONFIG.menus` { peints, icones, logoRond } : classe `menus-peints` sur body (renderScreen), CSS limitée à `#ecran:not(.accueil-peint)` (l'accueil peint identique au pixel près sauf le numéro) : carte à bord cyan, h1/h2 italiques majuscules à gauche, `.ligne-menu` biseautées (clip-path), `.sel` en cyan plein (valeurs, barres de volume, touches et curseur en bleu nuit dessus), classes `go` (ligne `principal` sauf Retour/Accueil : ▶, plus grande) et `retour` (‹, petite). `iconize` : 🔒 🔧 🌍 ⚙️ 🏆 → `HOME_ICONS` (cadenas, garage, classement, options, coupe) ; 🗺️ ⌨️ retirés ; ➕ → +. Coupe de la carte de carrière dessinée (plus d'émoji dans le SVG). « Volume » au lieu de « Volume général ». Écran Touches : noms d'actions sans majuscules (`ecran-touches`). Contrôles : robot course1 + lac1 (graines 771, 772) identique à la v2-44d ; captures PC 1920 × 1080 et téléphone 892 × 412. Détecteur Impeccable (`impeccable detect`, installé hors du dépôt) : 1 remarque, la lueur des points de la pompe parfaite (HUD, hors menus).

**Version v2-46b livrée le 21.12.2026** (`versions/etape-v2-46b/`, FICHE, avant/après ; v2-46a archivée ; GitHub main + racine `index.html`). Q3-Q4 de `plan/CRITIQUE-MENUS.md`. `CONFIG.menus.fiches` : `courseSheet` (Course libre : `COURSE_TXT` nom + phrase, puis `sheet()` en `<dl class="fiche">` : Météo, Parcours, Rivaux, Médailles, Ton record, Record du monde, Carrière, Aile, Niveau ; course fermée = phrase de `courseInfo`), fiche des ailes (Taille, Vitesse, À battre, Au garage), garage (prochain objet, courses seulement avec médaille), `careerStatus` « top 3 : n/2 » (✔ seulement complet), en-tête de Mon personnage d'une ligne. `CONFIG.menus.aide` : `aideHtml()` (↑↓ si plusieurs lignes, ←→ si une ligne à choix, « tape ton pseudo », Entrée, Échap ou P en pause, M dans Options et la pause), cachée sur `body.tactile` ; les touches retirées des textes (Options, Qualité, Touches, Pause, Ailes, Classement). Robot course1 + lac1 identique.

**Version v2-46c livrée le 21.12.2026** (`versions/etape-v2-46c/`, FICHE, avant/après ; v2-46b archivée ; GitHub main + racine `index.html`). Q6 de `plan/CRITIQUE-MENUS.md` : `CONFIG.menus.podium2D` false, le petit podium HTML de l'écran d'arrivée ne s'affiche plus quand le podium 3D est actif ; la note « ≈ temps estimé » seulement si un résultat a `estime`. Fil v2-46 (Q1-Q7) terminé. Robot course1 + lac1 identique ; détecteur Impeccable : seule la lueur des points de pompe parfaite (affichage en course, hors menus, laissée).

**Version v2-47 livrée le 21.12.2026** (`versions/etape-v2-47/`, FICHE, 3 avant/après ; v2-46c archivée ; GitHub main + racine `index.html`). Demande de Sam du 21.12 : améliorer le graphisme des personnages, puis tout le graphisme « en totale autonomie », version finie. Modèles MakeHuman CC0 (paquet npm ara3d-data 1.4.0) posés sur `BODY_REST` par `outils/personnages/fabriquer.py` → `src/coureurs.json` (3,1 Mo) ; 6 têtes, 2 corps × 2 tenues, 2 finesses (12 500 / 3 600 triangles, `sculptDetail`, 11 m, 2,5 m sur téléphone). Public : 2 groupes d'instances (homme, femme, chapeaux) ; bateaux : pilote, passagers assis, skieur, couleurs par point (`mergeParts` les garde). Montagnes du lac et d'Annecy : bruit posé de face sur les parois (`RELIEF_N`) et bosses (`reliefShader`). Écume en V refaite (`mousseFine`). Robot : 7 courses identiques à la v2-46c. Coût en rendu logiciel : lac 512-519 → 536-599 ms, Annecy 483-493 → 463-475 ms, + 2 dessins par image, triangles équivalents. Attend la mesure de 30 s de Sam.


**Version v2-50 livrée le 22.12.2026** (`versions/etape-v2-50/`, FICHE, conditions-camera-du-jeu.jpg ; v2-47 archivée ; GitHub main + racine `index.html` ; v2-48 et v2-49 = deux autres fils en cours). Demande de Sam du 22.12 (« changer à chaque fois les conditions météorologiques », choix A) : en course libre, météo et lumière tirées au hasard à chaque départ. `CONFIG.meteo.auHasard` (lac et port : calme, brise, ventLac, clapot ; lagon : calme, houle, vent, grosseHoule), `CONFIG.lumiere.auHasard` (7 lumières partout), `drawFreeConditions` (différente de la fois d'avant), `drawAllConditions` (écran Course libre), `replayRace` (Rejouer, Recommencer), `game.lumiereLibre`, `lightOf(key, libre)`. « Brise du soir » devient « Brise ». Légende des icônes météo sous le classement mondial. Mémoire de la carte graphique : `envLightTarget` libérée à chaque changement de lumière (avant : une image de plus gardée à chaque fois). Robot, 12 courses par cas : lac 1 70,4-70,9 s ; lac 2 82,5 (clapot) à 83,8 ; Annecy 1 74,0 (clapot) à 75,7 ; Annecy 2 83,8 à 86,0 ; Bora Bora 1 66,9-67,2 ; Bora Bora 2 77,7 (grosse houle) à 79,2. Les temps des médailles suivent déjà (`medailles`). Météos de la carrière : robot identique à la v2-47 sur les 7 courses.

**Version v2-51 livrée le 22.12.2026** (`versions/etape-v2-51/`, FICHE, 2 avant/après ; v2-50 archivée ; GitHub main + racine `index.html` ; le numéro v2-48 n'existe pas). Demande de Sam du 22.12 : « Oui, corrige les défauts. » (messages en course qui se chevauchent = F12, couture du cou, tee-shirt du skieur). Messages : `stackMessages` ; le défaut venait du fondu (le message de vague remontait pendant que le conseil s'effaçait encore) ; robot, 4 courses à 1280 × 640 et 1366 × 600 : 19 chevauchements avant, 0 après ; téléphone : 1 avant, 0 après. Col : les dents venaient du calcul des plis sur l'ourlet replié. Skieur et passagers : bords verrouillés à l'allègement, short caché retiré, + 1 200 triangles par personne. Robot : 7 courses identiques à la v2-50.

**Version v2-52 livrée le 22.12.2026** (`versions/etape-v2-52/`, FICHE, avant-apres-chocs.jpg ; v2-51 archivée ; GitHub main + racine `index.html` ; le numéro v2-49 n'existe pas). Demande de Sam du 22.12 : « quand deux joueurs se croisent, ils tombent les deux » ; carte : « Vrai choc, 1 vie perdue » (refusés : sans perte de vie ; bras compris à 1,30 m). `CONFIG.chocs` { actif, distance 1,0 m, hauteurPasse 0,5 m, delaiVol 3 s, ecart 1,9 m, force 6, forceVol 2 }, `crashRacers`, `separateRacers` (`flyTime`, `choc` : ils s'écartent aussi dans l'eau). Robot (6 courses, 12 graines, pause 0,85) : ≈ 0,15 choc du joueur et ≈ 0,15 choc entre adversaires par course ; places du robot comparables à avant. Sans écartement en vol : ≈ 3 chocs entre adversaires par course, le robot gagne presque toujours. Avec `actif: false` et `forceVol: 6` : courses identiques à la v2-51.

**Version v2-53 livrée le 22.12.2026** (`versions/etape-v2-53/`, FICHE, avant-apres-rejouer.jpg ; v2-52 archivée ; GitHub main + racine `index.html`). Bug signalé par Sam le 22.12 : plus de foil à la deuxième partie. Cause : `podiumScene` cache la planche et le foil des 3 premiers, et « Rejouer » appelle `startRace` sans passer par `showScreen`, donc sans `hidePodium` (déjà le cas en v2-19). Correction : `hidePodium()` au début de `startRace`. Essai `outils/robot/rejouer.cjs` : 7 courses, tous les boutons ; vol identique à la v2-52.

**Version v2-54a livrée le 22.12.2026** (`versions/etape-v2-54a/`, FICHE, apercu-freestyle.jpg ; v2-53 archivée ; GitHub main + racine `index.html`). Mode freestyle derrière le bateau, version A (`plan/PLAN-FREESTYLE-BATEAU.md`). Bateau à 24,5 km/h, passages de 306 m (≈ 45 s), vague de 0,9 m qui prend le coureur dès 68, 78 ou 88 % de la vitesse du bateau selon la difficulté, puis le porte (`freeRide`). Saut de 1 m à plat, 2,2 m depuis la crête. Figures : grab 150, 360 300, salto 500 ; figure différente dans les 6 s : + 0,2 jusqu'à × 2 ; répétée dans le même passage : × 0,5 puis × 0,25. Robot : ≈ 12 200 points sans faute, 2 500 à 4 600 en jouant comme un débutant, 3 passages (le 3e coupé par la fin du temps). Compétition identique à la v2-53 (robot, 7 courses). Pas mesurée sur le PC de Sam.

**Version v2-54b livrée le 22.12.2026** (`versions/etape-v2-54b/`, FICHE, apercu-avant-apres.jpg ; v2-54a archivée ; GitHub main + racine `index.html`). Demandes de Sam du 22.12 (17:22) : 5 coureurs visibles sur les deux vagues, 1 minute, vagues à sillons, plus facile, rodéo, tuto. Prise de la vague en Normal : 52 % de la vitesse du bateau (≈ 13 km/h) au lieu de 78 %. Robot en Normal : sans faute ≈ 11 900 points, joueur moyen 5 100 à 6 000, adversaires 2 200 à 7 200. Compétition identique à la v2-53 (robot, 7 courses). Coût du dessin en rendu logiciel : + 5 à 20 % par rapport à la v2-54a, 74 appels par image (89 en course). Reste possible : chocs, podium 3D, autres figures, autres lieux, classement en ligne.

**Version v2-54c livrée le 22.12.2026** (`versions/etape-v2-54c/`, FICHE, apercu-avant-apres.jpg ; v2-54b archivée ; GitHub main + racine `index.html`). Retour de Sam du 22.12 (18:37, Genève) : impossible de revenir sur une vague ratée, vagues pas jolies et aussi grosses derrière que devant. Constat au robot en v2-54b : en partant 6 s en retard, on restait ≈ 20 s sur les vagues de derrière. Maintenant : vague ratée = ramené en 2 s, chute = 1,8 s. Vagues d'après le film de Tahiti (09.12) : première 1,55 m, suivantes × 0,5 et plus serrées, baisse sur le côté, mousse en dentelle. Caméra 11 m derrière et 5,6 m de haut (7,9 et 3,7 avant). Compétition identique à la v2-53 (robot, 7 courses). Rendu logiciel : ≈ + 10 % par rapport à la v2-54b, 82 appels par image (89 en course).

**Version v2-55a livrée le 22.12.2026** (`versions/etape-v2-55a/`, FICHE, apercu-surf.jpg ; v2-54c archivée ; GitHub main + racine `index.html`). Mode Surf dans les tubes, demandes de Sam du 22.12 (18:41 et 18:43, Genève) : départ allongé, rame ← →, Entrée pour se lever, Espace pour pomper, tube qui change de forme et se forme lentement (≈ 20 s), côte qui défile, dauphins (chute si on les touche), 4 tailles de vagues (0,68 à 2,05 ; vitesse = racine de la taille). `src/surf.js`, `CONFIG.surf`. Robot : 3 ou 4 vagues en 2 min ; sans toucher aux flèches ≈ 1 000 points, en cherchant le tube 3 000 à 8 000. Compétition (7 courses × 2 graines) et freestyle identiques à la v2-54c. Dessin (rendu logiciel, comparaison relative) : ≈ 15 à 25 % de temps de plus qu'une course à Bora Bora. Reste : sauts et figures, rejoindre la vague suivante en pompant, mesure plein écran de Sam, essai sur un vrai téléphone.

**Version v2-55b livrée le 22.12.2026** (`versions/etape-v2-55b/`, FICHE, apercu-menu.jpg ; v2-55a archivée). Demande de Sam du 22.12 (20:43, Genève) : « Fais apparaître tout de suite dans le menu déroulant : surf foil, pumping foil et foil derrière bateau. » Les trois modes sont à droite de « Jouer » dès l'accueil, et côte à côte en haut de l'écran suivant (`CONFIG.modes`, `modeList`, `MODE_SLOTS`). « Compétition » s'appelle maintenant « Pumping foil », « Freestyle bateau » « Foil derrière bateau », « Surf » « Surf foil ». Menus seulement : vol identique (robot, 7 courses). Essai : `outils/robot/modes-accueil.cjs`.

**Version v2-56 livrée le 22.12.2026** (`versions/etape-v2-56/`, FICHE, apercu-chutes.jpg ; v2-55b archivée). Idée 1 choisie par Sam le 22.12 (« 1, et 4 oui »), plan J1-J5 validé (« OK pour tout. »), `plan/PLAN-CHUTES.md`. 6 chutes, jury de 3 animaux, album, « Ta plus belle chute », option. `src/chutes.js`, `CONFIG.chutes`. Robot : 7 courses (3 départs, avec et sans chute forcée, option oui et non), freestyle et surf identiques à la v2-55b. Reste : gags dans le freestyle et le surf (chute de 1,8 s), mesure de Sam.

**Version v2-57 livrée le 22.12.2026** (`versions/etape-v2-57/`, FICHE, apercu-surf.jpg ; v2-56 archivée). Mode Surf foil, demandes de Sam du 22.12 (21:23 à 21:33, Genève) : rame un bras après l'autre et planche qui avance, dauphins qui nagent sans sauter, effet de la pente (grande vague au robot : 28 km/h, 23 en montant, 43 en descendant ; arrêt et chute si on monte trop longtemps), position de tube avec ↓ gardé (d'après sa photo, inspiration seulement), sauts et figures (Ctrl puis une flèche). Tube : 250 points par seconde au lieu de 100. Compétition (robot, 7 courses) identique à la v2-56. Mesure de Sam sur la v2-55a (22.12, 21:31, fenêtre non plein écran, 1632 × 713, Ultra) : 57,7 i/s, 30 au pire, 52 ratées, carte graphique 12,2 ms, processeur 5,2 ms, finesse au plancher (85 %) : critère raté de peu. Suite, v2-58 : alléger le tube, puis trois autres surfeurs sur la même vague, qui tombent s'ils se touchent (Sam, 21:29 ; remplace « seul sur sa vague »).

**Version v2-59 livrée le 22.12.2026** (`versions/etape-v2-59/`, FICHE, apercu-avant-apres.jpg ; v2-56 archivée ; v2-57 et v2-58 = fil Surf foil). Retour de Sam du 22.12 (21:22, Genève) : « l'image doit rester sur mon personnage. Et ça ne doit pas être possible de remonter la vague une fois qu'on l'a perdue. Les personnes restent derrière. Et on doit pouvoir louper la vague. Non, c'est trop facile. » Annule le retour automatique de la v2-54c (gardé dans le tuto seulement). Robot : 7 courses identiques à la v2-56. Pas mesurée sur le PC de Sam.

**Version v2-60 livrée le 22.12.2026** (`versions/etape-v2-60/`, FICHE, apercu-surf.jpg ; v2-57 et v2-59 archivées ; GitHub main + racine `index.html`). Réunion de la v2-57 (Surf foil, accord de Sam sur carte le 22.12 à 21:42) et de la v2-59 (Foil derrière bateau). Aucun changement en plus. Robot : 7 courses identiques à la v2-56, freestyle identique à la v2-59.

**Version v2-62 livrée le 22.12.2026** (`versions/etape-v2-62/`, FICHE, apercu-avant-apres.jpg ; v2-60 archivée ; v2-61 = numéro réservé au fil Surf foil). Trois retours de Sam du 22.12 (21:44 à 21:47, Genève) sur le Foil derrière bateau : vagues « un tout petit peu trop difficiles à attraper » ; pouvoir surfer la deuxième puis la troisième quand la première est loupée, et à la troisième loupée « mon foil s'arrête et je tombe à l'eau » ; accélération dans la descente « La sentir plus fort » (réponse sur carte). Bateau une demi-seconde plus tard en Normal, vagues prenables dès qu'elles existent (avant, elles passaient sans pouvoir être prises), 13 km/h en montant et ≈ 40 en descendant (avant : 17 et 28). La fin de partie après la chute est un choix de Claude, pas confirmé par Sam. Compétition identique (robot, 7 courses). Pas mesurée sur le PC de Sam.

**Version v2-63 livrée le 22.12.2026** (`versions/etape-v2-63/`, FICHE, apercu-surf.jpg ; v2-62 archivée ; v2-61 jamais livrée). Surf foil, demande de Sam du 22.12 (21:29, Genève) : « Et ajoute trois autres surfeurs sur la même vague. Si les surfeurs se touchent, ils tombent tous les deux. » (remplace « seul sur sa vague »). Tom Tornade, Nina Turbo et Max Requin rament, se lèvent, montent et descendent, sautent et vont dans le tube ; points et classement à quatre (choix de Claude, comme derrière le bateau). Tube allégé après la mesure ratée de la v2-55a (12,2 ms) : calcul logiciel de Claude, avec les trois surfeurs : allongé − 7 %, debout − 12 %, tube − 20 % par rapport à la v2-62. Corrigé : voile blanc dans le tube (rouleaux du récif), corps qui disparaissait sous la vague en tombant, règle de style cassée depuis la v2-57. Robot : 7 courses identiques à la v2-57, freestyle identique à la v2-62. Reste : mesure de 30 s de Sam, vrai téléphone.

**Version v2-64 livrée le 23.12.2026** (`versions/etape-v2-64/`, FICHE ; v2-63 archivée). Surf foil : flèche gardée appuyée = il rame tout seul ; vitesse jamais négative ; aides plus claires. Vient de la capture de Sam du 23.12 (08:41, Genève), pas d'une demande écrite. Mesure de Sam sur la v2-63 : 60,0 i/s, 59 au pire, 1 ratée, 8,4 ms (Ultra, 1632 × 713, hors plein écran, 2 chutes) : critère tenu, tube à mesurer. Robot : 7 courses et freestyle identiques à la v2-63.

**Version v2-65 livrée le 23.12.2026** (`versions/etape-v2-65/`, FICHE, apercu-avant-apres.jpg ; v2-64 archivée). Sam, 23.12 (09:05, Genève) : « on doit pouvoir gérer la rotation pour ne pas toujours retomber dans l'axe. La rotation s'arrête quand le joueur enlève son doigt, pas avant », puis « ok » (09:06) pour les trois cas à la retombée et le retour sur la vague suivante après une figure ratée derrière le bateau. Commun au Foil derrière bateau et au Surf foil. Compétition identique (robot, 7 courses). Pas mesurée sur le PC de Sam.

**Version v2-66 livrée le 23.12.2026** (`versions/etape-v2-66/`, FICHE, apercu-vagues.jpg ; v2-65 archivée). Surf foil, demande de Sam du 23.12 (08:59, Genève) : « chaque vague soit différente. On doit avoir plus de différences. Avec aussi des vagues gigantesques comme à Nazaré ». Sept sortes de vagues, dont une géante de 19 m sans tube (pic, avalanche de mousse, points de descente). Robot : 7 courses identiques, freestyle identique à la v2-65 ; dessin aussi léger, géante plus légère.

**Version v2-67 livrée le 23.12.2026** (`versions/etape-v2-67/`, FICHE, apercu-avant-apres.jpg ; v2-66 archivée). Sam, 23.12 (16:36, Genève) : « Sur le jeu, derrière le bateau tracté et en surf foil, on doit plus sentir l'accélération avec la pente. Et on aura la possibilité de faire des virages plus serrés. » Derrière le bateau : 11 km/h en montant, 50 en descendant (13 et 41 avant). Surf foil : la pente agit deux fois plus vite, montée plus freinée. Virages : appui court en douceur, flèche gardée serrée (surf : 3,9 rad/s au lieu de 1,9). Compétition identique au robot.

**Version v2-68 livrée le 23.12.2026** (`versions/etape-v2-68/`, FICHE, apercu-avant-apres.jpg ; v2-67 archivée). Demande de Sam du 23.12 : « Enlève les plus belles chutes. » Album « Chutes » et ligne « Ta plus belle chute » retirés (code, images, sauvegarde) ; chutes animées, jury et option gardés. Robot : 7 courses, freestyle et surf identiques à la v2-67.
