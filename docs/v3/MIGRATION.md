# Architecture et migration V3 — Foil Racer

## Principes

- `main` reste la V2 stable ; développement V3 sur `v3-dev`.
- Moteur indépendant de Three.js, du DOM et du stockage.
- Pas fixe 1/60 s, rendu indépendant et interpolation.
- Joueur et IA utilisent la même fonction de simulation ; l'IA ne fait que choisir les commandes.
- Les profils graphiques ne changent pas la physique.
- Toute donnée non mesurée est identifiée comme hypothèse à calibrer.

## Architecture cible

`src/physics/` : constantes SI, vecteurs, polaires, état, environnement, forces, intégrateur, simulation, tests.

`src/adapters/` : adaptateurs temporaires joueur V2 et IA V2. Le noyau ne connaît pas le rendu ni l'interface.

## Étapes

A. Noyau indépendant et tests déterministes.  
B. Modèle de vol : portance, traînée, poids, immersion, moments, stabilisateur, mât et fuselage.  
C. Pompage et assistance : conserver salves et fatigue, éviter le double comptage.  
D. IA et environnement : une seule simulation pour tous les coureurs.  
E. Intégration progressive, comparaison avec V2 et tests de non-régression.  
F. Animations, interface, carrière, garage, tactile et optimisation.

## Sauvegardes et classement

Conserver `foilracer.v1` et `foilracer.joueurs.v1`. La migration doit être additive et idempotente ; ne pas effacer records, médailles, déblocages ou profils. Ajouter une identité explicite de simulation côté client et serveur pour séparer les scores V2/V3.

## Validation

Tests unitaires, calibration sans rendu, robot Playwright, banc GPU, tests navigateur sur PC/tablette/téléphone et captures depuis la caméra du jeu. Une étape à la fois, avec instructions et résultats observés.

## Points à calibrer

Les polaires CL/CD réelles des quatre ailes, les propriétés du stabilisateur, l'immersion, les masses estimées de planche/foil et le couplage des vagues physiques au shader ne sont pas encore mesurés.