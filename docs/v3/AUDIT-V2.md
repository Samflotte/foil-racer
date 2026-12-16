# Audit technique V2 — Foil Racer V3

Référence : `main` au commit `1c0581e31818890c052ecb75f47882593477780e` (16.12.2026). Audit statique uniquement : aucun test navigateur ni mesure GPU n'a été exécuté dans cet environnement.

## Constats

- `src/jeu.html` est un fichier central d'environ 793 ko / 11 617 lignes ; il concentre simulation, rendu, interface et sauvegardes.
- `frame(now)` calcule un delta variable plafonné à 0,1 s puis appelle `update(dt)` ; la simulation est donc liée à la cadence de rendu.
- `updateRider(dt)` et `aiUpdate(o, dt, chrono)` sont deux implémentations de mouvement distinctes. La V3 devra partager un même moteur ; l'IA ne fournira que des commandes.
- Le pompage V2 applique directement une poussée de vitesse et gère salves, timing parfait, énergie et jambes lourdes. À convertir sans double comptage.
- La hauteur V2 est pilotée par une vitesse verticale cible/rappel et des seuils de contact/décrochage, pas par l'équilibre complet des forces.
- `waterHeight()` et `waterSlope()` calculent la surface à partir des vagues, sillages et mousse ; le shader d'eau est distinct. Il faudra synchroniser les paramètres et le temps de simulation.
- Quatre ailes sont documentées et paramétrées. Les vitesses V2 et rappels de hauteur sont des réglages de gameplay, pas des polaires hydrodynamiques mesurées.
- `animateRacer()` / `poseRider()` pilotent le modèle 3D. L'animation devra suivre l'état physique, sans influencer celui-ci.
- Le rendu Three.js, les reflets, les environnements et les qualités graphiques sont déjà développés. Les préserver et profiler avant toute réécriture.
- Sauvegardes : `foilracer.v1` et profils `foilracer.joueurs.v1`, migration dans `fillSave()`. Migration V3 additive/idempotente obligatoire.
- Classement : API `api/scores.js`, saison dans `api/_commun.js`. Il faut séparer explicitement moteur/saison V2 et V3.
- `outils/robot/` fournit des tests Playwright reproductibles ; le robot coupe le rendu. `outils/banc-gpu.js` est l'outil séparé de mesure graphique.
- `outils/assembler.mjs` produit un HTML autonome intégrant Three.js localement ; le fonctionnement hors ligne doit rester garanti.

## Risques

1. Couplage du fichier central : migration progressive avec adaptateurs.
2. Double comptage du pompage si l'impulsion V2 et le travail mécanique V3 coexistent.
3. Divergence joueur/IA si les deux conservent leurs propres lois de déplacement.
4. Décalage entre vagues physiques et surface visuelle.
5. Perte de sauvegardes, déblocages ou profils lors de la migration.
6. Mélange des scores issus de moteurs différents.
7. Pas fixe trop coûteux sur mobile : mesurer le CPU et borner les sous-pas sans ralentir la physique silencieusement.

## Références et mesures à rejouer

Masses de référence convenues : rider 75 kg, planche 3 kg estimés, foil 3 kg estimés, total initial 81 kg. Les quatre ailes et leurs dimensions sont décrites dans `recherche/AILES.md`.

Avant intégration au jeu : rejouer les courses de référence avec plusieurs graines/ailes, exécuter le banc GPU sur PC et appareils tactiles, mesurer le PC Radeon de référence et le PC de Maël, comparer les captures depuis la caméra de course. Les mesures historiques du dépôt ne sont pas présentées ici comme des mesures nouvellement reproduites.

## Conclusion

La V2 est une base riche à préserver, mais sa hauteur de vol reste largement pilotée par des règles de gameplay. La V3 commence par un noyau physique indépendant, testable sans Three.js, puis sera raccordée progressivement au jeu.