# Spécification graphique V3 — Foil Racer

Version de travail 1.0 — 16 décembre 2026.

## Direction

Conserver l'identité marine, lumineuse et sportive de Foil Racer, avec une présentation plus immersive et crédible. Toute création reste originale : aucun personnage, logo, décor, tracé, son ou asset repris d'un jeu existant.

## Rider et matériel

- Améliorer proportions, silhouette, vêtements, casque, visage, mains et chaussures, tout en restant lisible depuis la caméra de course.
- Relier les articulations à l'état physique : flexion/extension, transfert de masse, inclinaison, amortissement des impacts et pose de saut.
- Distinguer planche, mât, fuselage, aile avant et stabilisateur ; conserver quatre ailes visuellement identifiables.
- Le module `src/physics/rider-animation.mjs` calcule une pose procédurale (pompage alterné, flexion, vol, grab et réception). Il est exporté par le bundle V3 et raccordé à `poseRider` dans `src/jeu.html`. Les gestes historiques restent prioritaires ; la pose V3 apporte des corrections articulaires pondérées.
- La détection du vol utilise l'état de gameplay et non la seule hauteur du foil au-dessus de l'eau, afin d'éviter une posture aérienne permanente en navigation.
- Différencier carbone, peinture, métal et surfaces mouillées. Les détails doivent être visibles depuis la caméra principale, sans coût inutile à distance.

## Eau et interactions

Préserver le shader V2 comme point de départ. Améliorer par étapes rides, vagues, reflets, profondeur, mousse, sillages, remous et projections. Les effets doivent correspondre aux contacts et accélérations réels. La surface utilisée par la physique et celle affichée doivent partager les mêmes paramètres et le même temps.

## Eau — premier matériau optique V3

Un matériau WebGL autonome est disponible dans `src/rendering/water-optics.mjs` : Fresnel, reflets solaires, variations de normales, profondeur colorée et mousse procédurale, avec trois profils de qualité. Il est inclus dans le bundle HTML hors ligne sous `FoilRendering` et peut remplacer/rétablir réversiblement le matériau d'un maillage d'eau existant. Son application à la surface de course et sa validation visuelle GPU restent à faire ; le shader V2 demeure le rendu actif tant que cette étape n'est pas validée.

## Environnements, lumière et caméra

Préserver lac de montagne, port d'Annecy et lagon de Bora Bora. Améliorer lumière, atmosphère, relief, végétation, rivages, pontons et profondeur avant de créer de nouveaux lieux. Conserver la caméra V2 derrière le rider comme vue principale ; améliorer anticipation des virages, cadrage des sauts et sensation de vitesse. Une vue éloignée est secondaire.

## Interface

Interface sportive, moderne et épurée. Conserver vitesse, hauteur, énergie, état de vol, carrière, garage, progression et classement. Un écran technique facultatif peut exposer incidence, portance estimée, immersion et stabilité sans surcharger le HUD courant.

## Profils de qualité et performance

Trois profils : Élevé, Standard, Économique. Ils peuvent modifier résolution, détails, densité d'effets et fréquence des effets secondaires, mais jamais la précision physique ni les règles de gameplay. Viser 60 i/s lorsque le matériel le permet ; mesurer CPU, GPU, appels de dessin et résolution sur les appareils de référence.

## Ordre et acceptation

1. Profiler et préserver le rendu V2.
2. Synchroniser animation rider/planche avec la physique.
3. Améliorer interactions eau/planche/foil.
4. Améliorer lumière et matériaux.
5. Rénover les environnements existants.
6. Moderniser menus et HUD.

Les comparaisons avant/après seront réalisées depuis la caméra du jeu. Les profils graphiques ne doivent jamais modifier la simulation.