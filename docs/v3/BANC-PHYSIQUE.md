# Banc de simulation physique V3 — pré-calibration analytique

## Objet du livrable

Ce banc est une première étape reproductible, indépendante du rendu Three.js et de `src/jeu.html`. Il vérifie les conventions de calcul, les forces instantanées des éléments immergés et l'ordre de grandeur des vitesses d'équilibre verticales.

Il ne constitue **pas encore une simulation hydrodynamique complète ni une calibration réelle des quatre ailes**.

## Hypothèses explicites

- Masse totale de référence : 81 kg (75 kg rider + 3 kg planche + 3 kg foil ; masses de planche et de foil estimées).
- Eau de mer : 1 025 kg/m³.
- Gravité : 9,80665 m/s².
- Surfaces des ailes : données catalogue déjà utilisées dans le projet, converties de cm² en m².
- Polaire : `PROVISIONAL_POLAR`, modèle analytique provisoire non mesuré.
- Incidences de balayage : 4°, 8°, 12°, 16°, 20° et 24°.
- Stabilisateur, mât et fuselage : éléments séparés et paramétrables ; aucune surface ou géométrie commerciale non connue n'est inventée.

## Modules

- `src/physics/foil-system.mjs` : vitesse locale `v + ω × r`, évaluation d'une aile avant et d'un stabilisateur indépendants, traînée simplifiée du mât/fuselage, somme des forces et moments.
- `outils/banc-physique-v3.mjs` : matrice analytique de 24 scénarios pour les quatre ailes.
- `src/physics/foil-system.test.mjs` et `src/physics/bench.test.mjs` : tests de calculs et de cohérence.

## Lancer le banc

Depuis la racine du dépôt :

```sh
node outils/banc-physique-v3.mjs
node outils/banc-physique-v3.mjs --json
node --test src/physics/*.test.mjs
```

Le format CSV utilise le point-virgule comme séparateur. Les vitesses calculées sont en m/s et km/h. Le mode JSON ajoute quatre réponses verticales sur banc remorqué, avec vitesse horizontale et incidence maintenues constantes.

## Résultats indicatifs de la pré-calibration

Avec la masse de 81 kg, l'eau de mer à 1 025 kg/m³ et la polaire provisoire actuelle, la vitesse calculée pour équilibrer exactement le poids est :

| Aile | Surface | À 8° | À 12° |
|---|---:|---:|---:|
| Découverte 2100 | 2 080 cm² | 11,5 km/h | 9,4 km/h |
| Course 1350 | 1 309 cm² | 14,5 km/h | 11,9 km/h |
| Polyvalente 1700 | 1 700 cm² | 12,8 km/h | 10,4 km/h |
| Fusée 1000 | 996 cm² | 16,7 km/h | 13,6 km/h |

Ces nombres sont des sorties mathématiques du modèle provisoire, pas des vitesses de décollage mesurées. Ils changent avec la polaire, l'immersion, l'assiette, le stabilisateur et les interactions avec la surface libre. La valeur de 12° se trouve près du maximum de portance provisoire ; au-delà, le modèle réduit progressivement CL.

Le scénario vertical de démonstration utilise un intervalle d'une seconde. À 8° avec l'aile Découverte, 2,8 m/s donne une accélération verticale négative, tandis que 3,5 m/s donne une accélération positive. À 24° et 3,5 m/s, la polaire provisoire réduit la portance jusqu'à être proche du poids. C'est uniquement une vérification du signe et de la cohérence du bilan vertical sur banc remorqué.

## Interprétation

Le banc vertical `simulateVerticalResponse` intègre la vitesse verticale et la hauteur à partir du bilan portance-poids. La vitesse horizontale est imposée comme sur un banc remorqué ; aucune hauteur cible n'est utilisée. Il permet de vérifier qu'en dessous de l'équilibre le modèle descend et qu'au-dessus il monte, mais ce n'est pas encore un vol libre.

La vitesse d'équilibre verticale est calculée par :

`V = sqrt(2 × masse × gravité / (densité × surface × CL))`

C'est la vitesse à laquelle la portance calculée égale le poids, à incidence et immersion constantes. La traînée longitudinale n'est pas utilisée pour résoudre la vitesse d'avancement. Le résultat ne prédit donc ni le décollage réel, ni l'accélération longitudinale, ni le comportement en vague.

Les quatre ailes utilisent pour l'instant la même polaire provisoire. Les écarts de vitesse du tableau proviennent principalement de leurs surfaces. Les rapports d'aspect et envergures sont conservés dans le jeu de données pour les futures polaires différenciées, mais ne modifient pas encore les coefficients.

## Limites avant intégration au jeu

1. Axes des ailes fournis dans le référentiel monde par l'appelant ; la transformation quaternion corps-vers-monde reste à connecter.
2. Inerties diagonales monde-alignées encore approximatives dans le corps rigide.
3. Pas de modèle de ventilation, cavitation, couche limite, Reynolds, effet de surface libre ni variation détaillée de portance avec immersion.
4. Le stabilisateur est distinct mais n'a pas encore de polaire mesurée propre.
5. Le mât/fuselage est traité par une traînée de plaque simplifiée.
6. Pas encore de contact eau, pompage, houle ou contrôle d'assiette en boucle fermée.
7. Aucun résultat de ce banc ne doit remplacer directement les paramètres de gameplay V2.

## Critères d'acceptation de ce jalon

- Les 4 ailes et les 6 incidences produisent 24 lignes reproductibles.
- Les vitesses et coefficients sont finis et positifs lorsque CL est positif.
- À incidence égale, une surface plus grande demande une vitesse d'équilibre plus faible.
- Aile avant, stabilisateur et traînée appendices contribuent séparément aux forces et moments.
- Les tests s'exécutent automatiquement dans GitHub Actions.
