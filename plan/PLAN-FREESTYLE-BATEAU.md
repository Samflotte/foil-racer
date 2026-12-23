# Mode freestyle derrière le bateau

Proposé le 22.12.2026. **Statut : choix de jeu validés par Sam le 22.12.2026 (08:42, « OK pour toutes tes reco », réponse A aux 13 questions du chat du projet). Version A choisie par Sam le 22.12 (« Version A, puis vous testez ») et livrée le même jour (v2-54a). Les versions B et C attendent son essai.** Demande de Sam (22.12.2026) : « un mode où les participants partent du ponton, et le but n'est pas de faire le tour de bouées, mais d'attraper une vague derrière un bateau et d'en faire des figures freestyle ».

> **Mis à jour le 22.12.2026 (v2-54b)** d'après l'essai de Sam et Maël : 1 minute au lieu de 2, un seul long passage, les 5 coureurs ensemble sur les deux vagues, vague plus facile à prendre, rodéo (Ctrl puis ↓), tuto. Le « superman » prévu sur ↓ devra changer de touche. Une figure compte moins si elle est dans tes 3 dernières (`figuresScore.memoire`), plus par passage.

La compétition autour des bouées (carrière, course libre, vol, touches) ne change pas.

## Choix validés par Sam

– Le plus de points en 2 minutes ; une chute fait perdre la figure en cours et du temps, pas de vie.
– Ctrl pour sauter, puis une flèche en l'air choisit la figure.
– De vraies figures, un peu exagérées ; plus de points en enchaînant des figures différentes.
– Les 5 coureurs ensemble sur l'eau, chacun marque ses points ; si on perd la vague, le bateau repasse.
– Le lac d'abord ; le mode bateau avant le mode tubes.
– Les 3 figures de départ : saut avec grab, 360, salto arrière. **Vérifié : les trois existent en foil** [1][2][4][6].

## 1. Une partie, du début à la fin

1. Les 5 coureurs partent du ponton, comme aujourd'hui (Entrée, puis Espace).
2. Le bateau arrive et longe le ponton. On pompe pour attraper sa vague, puis elle porte sans pomper.
3. Passage 1 : environ 45 s de figures sur la vague, sur environ 300 m.
4. Le bateau fait demi-tour au large, on se replace en pompant.
5. Passage 2, dans l'autre sens : environ 45 s.
6. Podium : le plus de points gagne. Durée totale visée : 2 minutes.

C'est le format des vraies compétitions : au moins 2 passages jugés, tout droit, 200 à 300 m, 45 à 60 s chacun [1].

Le bateau roule à 24,5 km/h au lieu de 28,5 en course : à cette vitesse, sa vague porte les 4 ailes du jeu sans fin. En course, il va exprès un peu trop vite et finit par lâcher les coureurs.

## 2. Figures et touches (communes avec le mode « tubes »)

Aucune nouvelle touche, donc les boutons du téléphone suffisent. On saute avec Ctrl, puis on appuie sur une flèche **en l'air** pour choisir la figure.

| Figure | Touches | Points | Existe en vrai |
|---|---|---|---|
| Virage engagé sur la vague | ↑ + ← ou → | 100 | Oui, premier critère cité en wake foil [2] |
| Traversée du sillage (passer de l'autre côté du bateau) | ← ou → | 100 | Oui, usage de tout le sillage [1][2] |
| Saut avec main sur la planche (grab) | Ctrl | 150 | Oui, « air grab » [2][3] |
| 360 à gauche | Ctrl puis ← | 300 | Oui, rotations [1][2][3] |
| 360 à droite | Ctrl puis → | 300 | Oui, compte comme une autre figure [1] |
| Superman (deux mains, planche au-dessus de la tête) | Ctrl puis ↓ | 350 | Oui en wakesurf [3] ; pas trouvé en foil, à vérifier |
| Salto arrière | Ctrl puis ↑ | 500 | Oui, réussi en wake foil par Austin Tovey [4] |

– Le mode « tubes » ajoute les siennes : virage en bas, virage en haut, retour vers la mousse, relance en pompant, temps dans le tube.
– **Sauter depuis la crête monte plus haut** : environ 1 m et 0,9 s en l'air à plat (comme aujourd'hui), jusqu'à environ 1,8 m et 1,2 s sur la crête. Le salto a besoin de la crête.
– Une figure lancée trop tard n'est pas finie en touchant l'eau : c'est la chute.

## 3. Points (communs aux deux modes)

Les vrais juges notent de 0 à 10 selon 5 critères : difficulté, risque, puissance et hauteur, variété, propreté et enchaînement. Ils ne donnent pas de points fixes par figure [1]. **Les points du tableau sont donc un choix de jeu**, réglé pour récompenser les mêmes choses :

| Ce que les juges regardent | Dans le jeu |
|---|---|
| Difficulté, risque | Points de base de la figure |
| Hauteur | × 0,8 à × 1,3 selon le saut |
| Variété | Même figure refaite : × 0,5, puis × 0,25 |
| Enchaînement | Figure différente dans les 5 s : × 1,2, puis × 1,4… jusqu'à × 2 |
| Propreté | Une figure ne compte que si on retombe debout. Une chute casse l'enchaînement, les points déjà gagnés restent |

Score du bateau : passage 1 + passage 2. Score des tubes : somme des meilleures vagues (2 dans le vrai règlement [5]).

## 4. Choix pris par défaut (Sam peut les changer)

– Les chocs de la v2-52 restent : deux coureurs qui se touchent tombent tous les deux. Chacun a sa place sur la vague, à environ 4 m du voisin, des deux côtés du bateau comme dans le film du 09.12.
– Les 4 adversaires font des figures selon leur caractère : Tom tente les plus grosses et tombe plus, Nina enchaîne proprement.
– La planche porte des sangles de pieds (straps) dans ce mode : les grandes rotations en foil se font surtout avec [6], et le circuit mondial a une catégorie avec sangles et une sans [7].
– Le choix du mode se fait dans « Jouer » : un bouton de plus sur l'accueil sortirait de l'écran du téléphone.
– Pas d'obstacles (bois flotté, cygnes) sur la route du bateau.
– Première version sans étoiles ni classement en ligne : on règle d'abord les points. Le record reste enregistré sur l'appareil.

## 5. Versions

Numéros à fixer au moment de coder, à partir du dernier `main` (après la v2-53).

| Version | Contenu | Ce que Sam et Maël testent |
|---|---|---|
| A | Le mode au lac : bateau en 2 passages, vague qui porte sans lâcher, points, et les 3 figures (grab, 360, salto arrière) | Attraper la vague, la garder, réussir un 360 puis un salto |
| B | Superman, virage engagé, traversée du sillage ; gestes et caméra soignés | Le plaisir, la difficulté, la beauté des gestes |
| C | Les 4 adversaires font des figures, podium aux points, téléphone | Une partie complète contre les 4 |

Le tableau `CONFIG.figures` et le calcul des points sont écrits dans la version A : le mode « tubes » les reprend.

## 6. Risques

– **Plus gros risque : la difficulté.** Pomper, tenir la vague et faire une figure en même temps, c'est beaucoup pour un débutant. La version A sert à le vérifier avant de dessiner toutes les figures.
– Les gestes en l'air (salto, superman) demandent de nouvelles poses : c'est le plus long à rendre beau.
– Fluidité : 5 coureurs, un bateau et sa vague existent déjà en course, donc coût attendu proche. À mesurer 30 s sur le PC de Sam (≥ 58 images/s, carte graphique ≤ 12 ms).
– Le dessin du sillage ne sait faire que des lignes droites : le bateau ne fait pas de vagues pendant son demi-tour.

## 7. Sources

[1] Règlement officiel SFT Wake Foil 2026 : https://www.surffoilworldtour.com/wp-content/uploads/2026/05/3-SFT-Wake-Foil-Competition-Rules-Judging-Guidelines.pdf
[2] SFT, page Wake-Foil (ce que les juges regardent) : https://www.surffoilworldtour.com/wake-foil/
[3] Liste des figures de wakesurf : https://en.wake-up.lv/wakesurf-trick-list/
[4] Salto arrière en wake foil : https://www.tonicmag.com/?p=117618
[5] Règlement officiel SFT Surf Foil : https://www.surffoilworldtour.com/wp-content/uploads/2026/09/SFT_Surf_Foil_Wave_Competition_Rules.pdf
[6] Sauts, 360 et salto en foil électrique, avec sangles : https://e-surfer.com/en/blog/the-15-best-efoil-tricks/
[7] Première Coupe du monde de wake foil (avec et sans sangles) : https://www.surffoilworldtour.com/history-made-at-fahid-island-the-first-sft-wake-foil-world-cup-concludes-in-abu-dhabi/

Différences avec le vrai wake foil : les vrais riders sont tirés par une corde, ici on part du ponton et on attrape la vague en pompant, comme dans les films de Tahiti envoyés par Sam (05.12 et 09.12.2026).

**v2-54c (22.12.2026, retour de Sam)** : forme des vagues refaite (la plus grosse près du bateau, puis × 0,5 à chaque vague) et retour sur la vague en 2 s quand on l'a ratée. Voir la fiche de `versions/etape-v2-54c/`.

**v2-59 (22.12.2026, retour de Sam)** : caméra centrée sur le joueur ; vague à mériter (vitesse et coup de pompe au bon moment) et à garder (↓ ou pompe) ; vague perdue = perdue, pour lui et pour les adversaires ; trois vagues de plus en plus petites, puis Entrée recommence. Remplace le retour automatique de la v2-54c. Voir la fiche de `versions/etape-v2-59/`.

**v2-62 (22.12.2026, retours de Sam)** : première vague un peu plus facile (`attente`), deuxième et troisième prenables après avoir loupé celle d'avant (`priseSuivantes`, `debutVague`, `devant`), chute puis fin de partie quand la troisième est perdue (`derniere`), pente plus forte (`pente`, `fond`, `piedAvant`).

**v2-65 (23.12.2026, demande de Sam)** : la figure tourne tant que la flèche est gardée (`CONFIG.rotation`, `trickStep`), on retombe dans l'angle où l'on est (`trickAngle`, `trickDone`), rond d'aide (`spinHud`). Figure ratée derrière le bateau : retour sur la vague suivante (`retourFigure`, `S.back`), adversaires compris.

**v2-67 (23.12.2026, demande de Sam)** : pente plus forte (`pente` [4.6, 1.5], `reponse`, `freinBas`) et virages serrés flèche gardée (`CONFIG.viragesSerres`, `glisseSerree`), communs avec le Surf foil.
