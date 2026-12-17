# Foil Racer

Jeu de course en pump foil, imaginé par Maël et Sam. Le projet conserve une version V2 stable sur `main` et développe la V3 sur `v3-dev`.

## Où trouver quoi

- `src/jeu.html` : scène et boucle de jeu actuellement utilisées.
- `src/physics/` : noyau physique V3 indépendant, animations procédurales du rider, contrôleur de transition et verrou de calibration obligatoire.
- `src/rendering/` : matériaux et tests de rendu V3 ; le shader optique expérimental reste distinct du shader V2 actif.
- `vendor/three.min.js` : bibliothèque 3D Three.js (licence MIT, voir `vendor/LICENSE-three.txt`).
- `outils/assembler.mjs` : assemble le jeu, Three.js et le noyau physique V3 dans un HTML autonome.
- `outils/pack-physics.mjs` : empaquette les modules ES en script local pour le fonctionnement hors ligne.
- `outils/robot/` : scripts de tests et de réglage automatisés.
- `docs/v3/` : audit, migration, spécification graphique et banc de validation.

## Édition navigateur V3

La branche `v3-dev` fournit une édition navigateur et un HTML autonome hors ligne, avec le rendu de l'eau actif amélioré, l'animation procédurale du rider, les systèmes de jeu et de progression conservés, et le noyau physique V3 embarqué pour les prochaines étapes.

**Limite technique importante :** la boucle de course utilise encore le moteur de gameplay V2. Le contrôleur hydrodynamique 6-DOF V3 reste isolé et verrouillé tant que les mesures réelles (masses/inerties, polaires, géométrie, contacts et plan d'eau) ne sont pas disponibles. Les polaires actuelles sont des hypothèses de pré-calibration, pas des mesures. Le shader optique V3 est également expérimental ; le rendu actif conserve le shader éprouvé du jeu.

`index.html` est le point d'entrée navigateur et le HTML autonome assemblé. Il embarque Three.js, l'image d'accueil et les modules physiques sans dépendance réseau. `main` reste volontairement inchangée.

## Vérifications automatiques

Le workflow GitHub Actions `.github/workflows/physics-v3.yml` exécute :

1. les tests unitaires de physique et de rendu ;
2. le banc physique de pré-calibration ;
3. la génération du HTML autonome hors ligne ;
4. la publication des fichiers générés comme artefacts du workflow.

Pour lancer les tests localement avec Node.js 22 :

```bash
node --test src/physics/*.test.mjs src/rendering/*.test.mjs outils/pack-physics.test.mjs
node outils/banc-physique-v3.mjs --json
node outils/assembler.mjs v3-local
```

Le HTML généré se trouve dans `versions/etape-v3-local/index.html`. Il peut être ouvert directement dans un navigateur compatible WebGL, y compris hors ligne. Les artefacts GitHub Actions sont temporaires et ne constituent pas une publication publique du jeu.

## Références de conception

- `CLAUDE.md` et `PLAN.md` : règles de travail et historique des décisions.
- `plan/` : plans fonctionnels et techniques.
- `cahier/` et `recherche/` : cahier des charges et recherches (ailes, pompage, vitesses, départs et décors).
