# Fiche de test – Version v2-03 (aspiration)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-03.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans la v2-02 (pompe parfaite) et la v2-01 (médailles).

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-03 aspiration – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 19 : fines traînées et mot « Aspiration » quand tu es juste derrière un coureur | Fait. Le mot s'affiche au-dessus de ta vitesse ; 16 fines traînées d'air filent vers l'arrière à côté de toi |
| Q5 : jusqu'à + 4 % de vitesse max, de 2 à 8 m derrière quelqu'un, en ligne | Fait. « En ligne » = à moins de 1,2 m de sa trace, dans le même sens (30° près). L'effet arrive et part en 0,5 s |
| Q5 : les adversaires aussi | Fait. Ils profitent de l'aspiration derrière toi et derrière les autres |
| R8 : ne s'ajoute pas à une vague, au sillage du bateau, ni à une vague à mousse | Fait. Sur une vague, c'est la vague qui compte. Pas d'aspiration pendant un saut non plus |
| R3 : temps des médailles re-réglés | Vérifié : le robot ne va pas plus vite en moyenne (il suit rarement quelqu'un). Temps gardés |

## Ce qui change dans le vol

– Seul changement : derrière un coureur, ta vitesse maximale monte de 4 % (24 → 25 km/h environ). Si tu ne pompes pas jusqu'au maximum, l'aspiration ne te pousse pas toute seule : c'est un plafond plus haut, pas un moteur (choix validé en Q5).
– Vérifié : en coupant l'aspiration (`CONFIG.aspiration.actif = false`), 6 courses du robot donnent **exactement** les temps de la v2-02, au centième.
– Robot sur 12 courses : il est en aspiration 0 à 14 s par course ; les 4 adversaires, 10 à 65 s à eux quatre. Temps moyens : course 1 66,3 s (avant 66,1), course 2 74,2 s (avant 74,5). L'écart avec le meilleur adversaire reste dans le même ordre (le robot gagne 6 fois sur 11 en course 1, 4 fois sur 12 en course 2). Aucune source réelle n'existe sur l'aspiration en pump foil (recherche du 07.12.2026) : c'est un choix de jeu.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course 1. Au départ, place-toi juste derrière un adversaire, dans sa trace, à 2 à 8 m | « ASPIRATION » au-dessus de ta vitesse et de fines traînées blanches qui filent à côté de toi |
| 2 | Pompe jusqu'au maximum derrière lui | Ta vitesse monte d'environ 1 km/h de plus que d'habitude |
| 3 | Décale-toi sur le côté, ou recule | Le mot et les traînées disparaissent en une demi-seconde |
| 4 | Passe sur une vague ou le sillage du bateau derrière quelqu'un | Pas d'aspiration : c'est le message de la vague qui s'affiche |
| 5 | Dis-moi | Les traînées sont-elles assez visibles ? Trop ? L'aspiration change-t-elle ta façon de courir ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol sans l'aspiration | Identique à la v2-02 au centième (entraînement, course 1, course 2) |
| Images avec la caméra du jeu (`comparaison-v2-03.png`) | Nina placée 4,5 m devant toi, au même instant : à droite, le mot « ASPIRATION ». Les autres coureurs ne sont pas tout à fait au même endroit, car eux aussi profitent de l'aspiration depuis le départ |
| Erreurs du jeu | Aucune |
| Limite | Les traînées se voient surtout en mouvement ; sur une image fixe, elles sont à peine visibles |
| **Pas vérifié** | Le coût des traînées sur ta carte graphique (16 petits rubans, une seule image à dessiner, ≈ 0) |

## Réglages

– `CONFIG.aspiration` : `actif`, `gain` 0,04 (+ 4 %), `distMin` 2 m, `distMax` 8 m, `largeur` 1,2 m, `angle` 30°, `fondu` 0,5 s, `traineesVisibles` (false = mot seulement).
