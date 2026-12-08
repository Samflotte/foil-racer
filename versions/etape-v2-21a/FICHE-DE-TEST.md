# Fiche de test – Version v2-21a (le lac de montagne, aperçu)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-21a.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-19.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-21a lac de montagne – 08.12.2026 »**.

**La v2-20 (gestes filmés) attend tes 6 films.** En attendant, j'avance sur le lac (R4 : ne pas attendre).

## Ce que tu as validé → ce qui est fait

Le lac est construit en 3 versions : **v2-21a le lieu** (celle-ci), v2-21b le bateau de ski nautique, v2-21c les 3 courses du lac et le Championnat d'Europe.

| Ta décision (idée 1, R24, R31) | Fait ? |
|---|---|
| Île 2 : un lac de montagne (≈ Annecy) | Fait : un grand lac entre les montagnes, des collines couvertes de sapins, des sommets enneigés au loin (on est en décembre), un village de chalets sur la rive derrière le départ |
| Eau vert-bleu plus sombre | Fait : moins turquoise qu'au lagon, fond de graviers, sans corail ni poissons tropicaux. Les montagnes se reflètent dans l'eau |
| Houle faible : on pompe beaucoup | Fait : eau calme, comme l'entraînement (pas de vague à attraper) |
| Pas de vagues à mousse | Fait |
| Même départ, même podium | Fait : le ponton de départ, la passerelle, le public et le podium sont les mêmes ; les bungalows du lagon ne sont pas au lac |
| Bateau de ski nautique surfable | **Pas encore** : v2-21b |
| 3 courses du lac + Championnat d'Europe, adversaires + 3 % | **Pas encore** : v2-21c. Elle attend ta réponse sur les obstacles du lac (carte envoyée) |
| Mesure de 30 s pour chaque île (R5) | **Demandée** : voir plus bas |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Pour que tu puisses voir le lac tout de suite : en **Course libre**, une nouvelle course « **Lac de montagne (aperçu)** », ouverte à tous. C'est le tracé de la course 1, contre les 4 rivaux, **sans obstacles** (noix de coco, tortues et raies n'ont rien à faire dans un lac). Pas de médaille ni d'étoile. Elle sera remplacée par les vraies courses du lac en v2-21c.
– Les menus restent au lagon. Le podium d'une course au lac est au lac.
– La carrière ne change pas encore (le lac s'ouvrira avec ses vraies courses).

## Ce qui change dans le vol

**Rien au lagon.** Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-19 ; course 1 identique au pixel avec la caméra du jeu. Au lac, le vol est celui d'une eau calme.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course libre, flèches jusqu'à « Lac de montagne (aperçu) », Partir ! | Le drone survole le lac : montagnes, sapins, chalets |
| 2 | Au ponton | Eau vert-bleu plus sombre qu'au lagon, montagnes enneigées au loin |
| 3 | Fais la course | Pas d'obstacles, eau calme, les montagnes se reflètent dans l'eau |
| 4 | Le podium | Au lac, montagnes derrière |
| 5 | Changer de course, puis Course 1 | Retour au lagon, comme avant |
| 6 | **Mesure de 30 s au lac** (touche I pendant la course) | Moyenne ≥ 58 i/s et carte graphique ≤ 12 ms. Envoie-moi la photo du panneau |
| 7 | Dis-moi | Le lac te plaît ? Montagnes trop hautes, trop basses ? Eau trop sombre ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot (entraînement, courses 1, 2, 3) | Identiques à la v2-19 |
| Course 1, caméra du jeu | Identique au pixel près à la v2-19 |
| Images | `comparaison-v2-21a.png` : le lagon (inchangé) et le lac au ponton, vers le village, vers les sommets, au ralenti et au podium |
| Course complète au lac | Le robot la finit ; ralenti et podium au lac |
| Coût au lac | Moins cher que le lagon : 85 appels de dessin par image au lieu de 111, 461 000 triangles au lieu de 589 000 |
| Outil gardé | `outils/robot/lac.cjs` |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC : la mesure de 30 s est demandée (R5) |

## Réglages

– `CONFIG.lac` : `centre`, `rayonX`, `rayonZ` (la forme du lac), `eau` (couleurs, fond), `rive` (bord peu profond, plateau, profondeur), `montagnes` (`collines` 520 m, `montee`, `loin`, hauteurs `nord` 900, `sud` 1500, `est` 1400, `ouest` 300, `village`, `neige` 1250 m), `sapins` 2200, `chalets` 42, `brume`.
– `CONFIG.parcours.lacEssai` : l'aperçu (`lieu: 'lac'`).
