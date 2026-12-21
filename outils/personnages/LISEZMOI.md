# Fabrication des personnages (v2-47)

Ce dossier fabrique `src/coureurs.json` : les corps, visages, cheveux, casque, habits, le public, les gens des bateaux. `outils/assembler.mjs` range ensuite ce fichier dans `index.html`. Le jeu n'a besoin de rien d'autre.

**Source et licence** : modèles, morphologies, peaux et cheveux du projet MakeHuman (Data Collection AB, Joel Palmius, Jonas Hauquier), publiés en **CC0** (domaine public) : https://static.makehumancommunity.org/oldsite/faq/what_changed_regarding_the_license_in_2020.html. Fichiers pris dans le paquet npm `ara3d-data@1.4.0` (dossier `assets`, `LICENSE.txt` = CC0). Allègement des formes : `meshoptimizer` (MIT), utilisé seulement ici, pas dans le jeu.

## Refaire le fichier

```
mkdir /tmp/mh && cd /tmp/mh && npm pack ara3d-data@1.4.0 && tar xzf ara3d-data-1.4.0.tgz
mkdir /tmp/mo && cd /tmp/mo && npm init -y && npm i meshoptimizer --ignore-scripts
pip install numpy scipy pillow
MESHOPT=/tmp/mo/node_modules/meshoptimizer python3 outils/personnages/fabriquer.py /tmp/mh/package/assets src/coureurs.json
node outils/assembler.mjs <version>
```

## Ce que fait `fabriquer.py`

– Pose le corps sur le squelette du jeu (`BODY_REST` de `src/jeu.html`) : les gestes et le vol ne changent pas.
– Taille les habits (lycra, short, combinaison) autour du corps, avec un ourlet.
– `MODELES` : l'allure de chacun (joueur, joueuse, Tom, Léo, Max, Nina) : visage, peau, coiffure, yeux.
– Deux finesses par corps : ≈ 12 500 triangles de près, 3 600 de loin.
– `POSES` : pilote, passager assis, skieur. Public : ≈ 1 500 triangles par personne.
