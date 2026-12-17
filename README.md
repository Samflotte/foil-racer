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

## État réel de la V3

La branche `v3-dev` contient des améliorations de rendu de l'eau dans la scène active, une animation procédurale du rider raccordée au jeu, ainsi qu'un noyau physique V3 exporté dans le HTML autonome.

**La simulation principale de course reste toutefois celle de la V2.** Le nouveau noyau physique V3 n'a pas encore remplacé la simulation de course ni été validé par comparaison instrumentée sur appareils réels. Le matériau optique V3 de `src/rendering/water-optics.mjs` est expérimental et n'est pas le shader actif de la course.

Ne pas présenter cette branche comme une V3 finale publiée tant que la migration physique, la calibration et les validations navigateur/GPU ne sont pas terminées. `main` reste volontairement inchangée.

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
