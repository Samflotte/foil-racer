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
