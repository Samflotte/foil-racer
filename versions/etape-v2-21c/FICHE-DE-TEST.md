# Fiche de test – Version v2-21c (les 3 courses du lac)

Version du 09.12.2026. Fichier : `index.html` (ou `foil-racer-v2-21c.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-21b.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-21c courses du lac – 09.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Au lac, bois flotté, cygnes et canards à la place des noix de coco, tortues et raies (ta carte du 09.12) | Fait. Les troncs dérivent lentement. Les cygnes et les canards nagent en travers du parcours, comme les tortues et les raies du lagon. On saute par-dessus avec Ctrl ou on les contourne |
| 3 courses au lac (R31, Q9) | Fait : course 1 (une grande boucle, 8 bouées, ≈ 1:13), course 2 (en spirale, 2 virages en épingle, ≈ 1:19), course 3 (la plus longue, ≈ 1:22) |
| Eau calme, pas de vagues à mousse, bateau de ski nautique (R31) | Fait, dans les 3 courses |
| Adversaires + 3 % par rapport au lagon (R33) | Fait, réglé au robot (voir plus bas) |
| Finir dans les 3 premiers débloque la course suivante | Fait : course 1 du lac → course 2 → course 3 |
| Championnat d'Europe | **Pas encore** : c'est la **v2-21d**, la prochaine version (un sujet par version) |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– L'aperçu du lac de la v2-21a est remplacé par les 3 vraies courses.
– Les courses du lac se jouent en **Course libre**, dès que le lac est ouvert dans la carrière. Elles rapportent des médailles et des étoiles, comme au lagon.
– Pour l'instant, le lac s'ouvre en gagnant la Coupe du club. La v2-21d le corrigera : ta réponse Q9 dit « top 3 au général ouvre l'île suivante ».
– **Pour tester sans gagner la Coupe** : ouvre le fichier `index-test-lac-ouvert.html`, qui est dans le zip. C'est le même jeu, avec toutes les courses du lac ouvertes (réglage `CONFIG.carriere.toutOuvert`). Ne le donne pas à Maël.
– Un cygne mesure environ 1,5 m, cou compris, comme un vrai cygne tuberculé, le cygne blanc des lacs suisses. Le canard est un colvert d'environ 0,6 m, dessiné 1,4 fois plus grand, comme les autres obstacles. Le tronc mesure 1,9 m. On le touche si on passe sur son milieu.
– Les médailles du lac suivent la règle du lagon : l'or au temps du robot, l'argent 12 % plus lent, le bronze 25 % plus lent.

| Course | Or | Argent | Bronze |
|---|---|---|---|
| Lac – course 1 | 1:13 | 1:22 | 1:32 |
| Lac – course 2 | 1:19 | 1:29 | 1:40 |
| Lac – course 3 | 1:22 | 1:32 | 1:43 |

## Ce qui change dans le vol

**Rien au lagon.** Vérifié : le robot fait l'entraînement et les courses 1, 2 et 3. Ses temps sont les mêmes au centième que dans la v2-21b.

## Image avant / après

Dans `comparaison-v2-21c.png`, avec la caméra du jeu :
– à 12 s et à 30 s : l'aperçu d'avant, puis les nouvelles courses ;
– de près : le cygne, le canard et le tronc ;
– l'écran « Course libre ».

## Le test (10 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html`, puis Course libre et flèches jusqu'à « Lac – course 1 » | Le texte parle du bois flotté, des cygnes et des canards ; médailles 1:13, 1:22, 1:32 |
| 2 | Partir ! | Le drone survole le lac, puis départ du ponton |
| 3 | Fais la course | Des troncs, des cygnes et des canards sur le parcours ; le bateau de ski nautique longe la 1re ligne droite |
| 4 | Fonce sur un cygne sans sauter | « Tu as heurté un cygne », tu perds une vie |
| 5 | Saute un tronc avec Ctrl | « Bien sauté ! » |
| 6 | Finis dans les 3 premiers | « Lac – course 2 débloquée ! » au podium |
| 7 | Ouvre `index.html` (le vrai jeu), puis Course libre | Les courses du lac ont un cadenas tant que la Coupe du club n'est pas gagnée |
| 8 | Lagon, course 1 | Rien de changé |

## Mesure de 30 s (R5 : une mesure pour chaque île)

Toujours demandée pour le lac. Appuie sur la touche **I** pendant une course du lac, puis envoie-moi la photo du panneau.

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot au lagon (entraînement, courses 1, 2 et 3) | Les mêmes temps au centième que la v2-21b |
| Robot au lac, course 1 (8 graines) | Le robot met 70 à 77 s. Écart moyen avec le meilleur adversaire : + 0,3 s. Au lagon, il avait 1,8 s d'avance |
| Robot au lac, courses 2 et 3 (6 graines) | Écart de + 3,7 s en course 2 (lagon : + 1,5 à 2 s) et de + 4,4 s en course 3 (lagon : + 2,6 s). Les deux montrent le « + 3 % » |
| Chutes sur les troncs | Avec un contact de 0,95 m, le robot tombait 5 fois en 18 courses. Contact réglé à 0,8 m : 1 chute en 18 courses |
| Images | `comparaison-v2-21c.png` |
| Outils gardés | `outils/robot/lac-obstacles.cjs` (gros plans), `outils/robot/course-libre-lac.cjs` (écran Course libre) |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC : la mesure de 30 s |

## Réglages

– `CONFIG.parcours.lac1`, `lac2`, `lac3` :
  – `bouees`, `arrivee` ;
  – `vitesseAdversaires` (0,94, 1,014 et 1,0) ;
  – `bois`, `cygnes`, `canards` (position de chaque obstacle).
– `CONFIG.obstacles` :
  – `bois` (contact 0,8 m, dérive 0,25 m) ;
  – `cygne` (contact 0,95 m, 0,6 m/s) ;
  – `canard` (contact 0,65 m, 0,9 m/s).
– `CONFIG.medailles.temps.lac1` à `lac3`.
– `CONFIG.bateau.passages.lac1` à `lac3`.
– `CONFIG.carriere.toutOuvert` : `false` dans le vrai jeu.

## Connu, pas corrigé

Au lac, comme en course 3 du lagon, le message « Tu surfes la vague » peut s'afficher sur l'eau calme, au début de la course. Il vient de la petite houle qui reste. Ce n'est pas nouveau.
