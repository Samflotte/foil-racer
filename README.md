# Foil Racer

Jeu de course en pump foil, imaginé par Maël et Sam. Un seul fichier `index.html` qui s'ouvre dans Chrome, hors ligne, au clavier.

## Où trouver quoi

– `src/jeu.html` : le jeu (tous les réglages dans `CONFIG`, en haut du script).
– `vendor/three.min.js` : la bibliothèque 3D Three.js (licence MIT, voir `vendor/LICENSE-three.txt`).
– `outils/assembler.mjs` : assemble le jeu et Three.js en un seul `index.html` (`node outils/assembler.mjs <tag>`).
– `outils/robot/` : robot de réglage qui joue les courses sans affichage.
– `versions/` : la dernière version à tester (aujourd'hui `etape-v1-1u`) et sa fiche de test.
– `CLAUDE.md` : les règles de travail. `PLAN.md` : tout l'historique des décisions. `plan/` : les plans en cours (V2 : `plan/PLAN-V2-NIVEAU-SUPERIEUR.md`).
– `cahier/` et `recherche/` : cahier des charges et recherches (ailes, pompage, vitesses, départs, décor).

## Ce qui n'est pas ici

– Les versions archivées (`etape-0` à `etape-v1-1s`) restent dans le dossier partagé du projet Claude (`foil-racer/versions/archives/`).
– Les photos et vidéos de référence (Coupe du monde, Bora Bora) restent aussi dans le dossier partagé : ce sont des images d'autres personnes, elles servent seulement de modèle.
