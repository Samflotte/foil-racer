# Fiche de test – Version v2-11 (championnat du lagon)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-11.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-10.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-11 championnat – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 13 : championnat de 3 courses à points | Fait : ligne « 🏆 Championnat du lagon » à l'accueil. Les courses 1, 2 et 3 s'enchaînent, avec l'écran des ailes avant chacune |
| R19 : 10, 8, 6, 4, 2 points ; égalité = la dernière course départage | Fait. Vérifié avec une égalité à 18 points : celui qui a fini devant à la dernière course passe devant |
| R20 : 3 vies perdues = 0 point, le championnat continue | Fait. Tu es classé 5e, sans temps (« tombé »), les 4 adversaires prennent 10, 8, 6 et 4 points. Le podium montre les 3 premiers adversaires |
| R21 : sauvegardé, on reprend à la course suivante | Fait. Tu peux fermer le jeu entre deux courses : « Continuer : course 2 sur 3 » au retour |
| R22 : coupe dorée sur le podium 3D + classement général à l'écran | Fait. À la fin de la course 3, le podium 3D montre les 3 premiers **du classement général**, avec la coupe à côté du champion. À gauche : le résultat de la course et le classement final |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Le championnat s'ouvre **dès que l'entraînement est fini** (comme la course 1). Tu n'as pas besoin d'avoir débloqué les courses 2 et 3 pour les courir dans le championnat.
– Dans le championnat, pas de « Rejouer » au podium : « Course suivante », « Classement du championnat », « Accueil ».
– « Quitter la course » (pause) ne compte pas : tu refais la même course. « Recommencer la course » aussi.
– Les déblocages, records et médailles comptent aussi dans le championnat.
– Le niveau se change sur l'écran du championnat. L'aile se choisit avant chaque course.
– « Recommencer à zéro » demande une confirmation.
– Au podium du championnat, pas de phrase des rivaux (il n'y a pas la place avec les 2 tableaux). Elles restent dans les courses normales.

## Ce qui change dans le vol

**Rien.** Vérifié : courses 1, 2 et 3 du robot, les mêmes au centième que la v2-10.

## Le test (10 minutes, ou en 3 fois)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Accueil | Une ligne « 🏆 Championnat du lagon » sous « Jouer » (avec un cadenas si l'entraînement n'est pas fini) |
| 2 | Entre dans le championnat | Les 3 courses et leur météo, « Commencer : course 1 » |
| 3 | Entrée | L'écran des ailes, avec « Championnat du lagon · course 1 sur 3 » |
| 4 | Finis la course 1 | Au podium : ta place, les points gagnés, le classement général |
| 5 | Ferme Chrome, rouvre le jeu, va dans le championnat | « Continuer : course 2 sur 3 », tes points sont gardés |
| 6 | En course 2, tombe 3 fois exprès | « Tombé 3 fois : 0 point », le championnat continue |
| 7 | Finis la course 3 | Le podium du classement général avec la coupe dorée, et le classement final |
| 8 | Dis-moi | Ça te plaît ? La coupe est assez visible ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Courses 1, 2, 3 au robot | Identiques à la v2-10 |
| Parcours au clavier (`outils/robot/championnat.cjs`) | Accueil verrouillé puis ouvert, écran du championnat, ailes, course gagnée (+ 10), course perdue (0), pause + quitter (ne compte pas), course 3, coupe, nouveau championnat, course normale qui garde « Rejouer » |
| Sauvegarde | Relue après 2 courses : reprend à la course 3. Sauvegarde abîmée : le championnat est oublié, le jeu démarre |
| Écrans en 1280 × 720 et 1920 × 1039 | Tout tient dans le cadre |
| Images (`comparaison-v2-11.png`) | Accueil et podium de la course 3, avant / après, caméra du jeu |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC. Pas de mesure demandée (R5) : la coupe n'apparaît qu'au podium |

## Réglages

– `CONFIG.championnat` : `actif`, `nom`, `courses` (ordre), `points` [10, 8, 6, 4, 2], `coupe` (`hauteur` 0,6 m, `couleur`, `decalage` 0,5 m).
– Sauvegarde : `save.championnat` = les courses faites (ordre d'arrivée et points).
