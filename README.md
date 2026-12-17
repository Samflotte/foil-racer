# Foil Racer

Jeu de course en pump foil, imaginé par Maël et Sam. Un seul fichier `index.html` qui s'ouvre dans Chrome, hors ligne, au clavier.

## Où trouver quoi

– `src/jeu.html` : le jeu (tous les réglages dans `CONFIG`, en haut du script).
– `vendor/three.min.js` : la bibliothèque 3D Three.js (licence MIT, voir `vendor/LICENSE-three.txt`).
– `outils/assembler.mjs` : assemble le jeu, Three.js et le noyau physique V3 en un seul `index.html` autonome (`node outils/assembler.mjs <tag>`).
– `src/physics/` : noyau physique V3 indépendant du rendu, tests Node.js et banc de pré-calibration.
– `outils/pack-physics.mjs` : empaquette les modules ES en script local pour préserver le fonctionnement hors ligne.
– `outils/robot/` : robot de réglage qui joue les courses sans affichage.
– `versions/` : la dernière version à tester (aujourd'hui `etape-v1-1v`) et sa fiche de test.
– `CLAUDE.md` : les règles de travail. `PLAN.md` : tout l'historique des décisions. `plan/` : les plans en cours (V2 : `plan/PLAN-V2-NIVEAU-SUPERIEUR.md`).
– `cahier/` et `recherche/` : cahier des charges et recherches (ailes, pompage, vitesses, départs, décor).

## V3 en développement

La V3 évolue sur la branche `v3-dev`. La branche `main` reste la V2 stable. Le noyau physique est embarqué dans le HTML autonome sous `globalThis.FoilPhysics`, mais il n'est pas encore connecté à la boucle de jeu : le gameplay reste V2 jusqu'à validation de la calibration et des contrôles.

Tests : `node --test src/physics/*.test.mjs outils/pack-physics.test.mjs`.

## Ce qui n'est pas ici

– Les versions archivées (`etape-0` à `etape-v1-1s`) restent dans le dossier partagé du projet Claude (`foil-racer/versions/archives/`).
– Les photos et vidéos de référence (Coupe du monde, Bora Bora) restent aussi dans le dossier partagé : ce sont des images d'autres personnes, elles servent seulement de modèle.
