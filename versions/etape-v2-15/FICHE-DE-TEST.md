# Fiche de test – Version v2-15 (coraux et poissons)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-15.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-14.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-15 coraux et poissons – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 9, belle eau 2 : patates de corail | Fait : les taches de corail du fond ont maintenant 4 couleurs (brun, mauve, ocre, olive), un dessus plus clair, des bords sombres et une ombre sur le sable autour |
| Idée 9 : bancs de poissons multicolores sous la planche | Fait : 6 bancs autour de toi, avec 5 espèces du lagon (manini blanc rayé de noir, papillon jaune, demoiselle bleue, sergent-major rayé, perroquet vert-bleu). Leur ombre se voit sur le sable |
| Décor seulement, on ne les touche pas | Fait : on passe au-dessus sans rien sentir. Quand une planche passe près d'eux, ils s'écartent et filent |
| R5 : mesure de 30 s demandée pour cette version | **À faire par toi** (voir plus bas). Je continue sans l'attendre |

Sources des espèces et des couleurs : `recherche/CORAUX-POISSONS.md`.

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Les poissons font **50 cm**, deux fois les vrais (20-30 cm) : plus petits, on ne les voyait pas depuis la planche.
– Les bancs apparaissent **devant toi** (entre 6 et 32 m) et sont replacés devant quand tu les as dépassés. Il y en a donc toujours autour de toi.
– Comme en vrai, on les voit bien en **eau calme** (entraînement) et beaucoup moins sur la **houle** (course 1) : les vagues et le reflet du ciel les cachent. Si tu veux les voir plus, je peux encore les agrandir.

## Ce qui change dans le vol

**Rien.** Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-14. Les poissons ont leur propre hasard : les obstacles et les adversaires sont exactement les mêmes.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Entraînement (eau calme), pompe et regarde l'eau devant et à côté | Des bancs de poissons sous l'eau, de couleurs différentes, avec leur ombre sur le sable |
| 2 | Passe juste au-dessus d'un banc | Les poissons s'écartent et filent |
| 3 | Regarde les taches sombres du fond | Les patates de corail, avec des couleurs et une ombre autour |
| 4 | **Mesure de 30 s** : en course 1, touche **I**, puis lance la mesure | Le panneau te donne les images par seconde et le temps de la carte graphique. Envoie-moi une photo du panneau |
| 5 | Dis-moi | Les poissons sont assez visibles ? Trop gros ? Les coraux te plaisent ? |

**Critère de la mesure** : moyenne ≥ 58 images par seconde ET carte graphique ≤ 12 ms. Si c'est raté, je baisse d'abord les poissons (3 bancs au lieu de 6, sans ombre), puis le reflet de la v2-14.

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot (entraînement, courses 1, 2, 3) | Identiques à la v2-14 |
| Coût | Aucun objet ni dessin en plus : tout est calculé dans l'eau, seulement à moins de 45 m. Aucune préparation de dessin pendant la course (même nombre de programmes qu'en v2-14) |
| Images | `comparaison-v2-15.png` : avant / après avec la caméra du jeu (entraînement et course 1), une vue plongeante au même moment, et le corail vu d'en haut |
| Outils gardés | `outils/robot/poissons.cjs` et `outils/robot/coraux.cjs` |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC : la mesure de 30 s (R5). Sur mon ordinateur, le dessin est fait sans carte graphique : je ne peux pas mesurer le vrai temps |

## Réglages

– `CONFIG.poissons` : `actif` (false = plus de poissons), `bancs` 6, `rayon` 2,2 à 3,8 m, `espacement` 0,9 m, `taille` 0,5 m, `profondeur` 0,35 à 0,8 m, `vitesse` 0,55 m/s, `fuite` { distance 4,5 m, vitesse 3 m/s }, `apparition` 6 à 32 m, `distanceMax` 45 m, `ombre` 0,55, `especes` (nom, couleur, rayures).
– `CONFIG.lagon.corailV2` : `actif` (false = corail d'avant), `couleurs` (4 teintes), `relief` 0,6, `grain` 0,5.
