# Rendu de l’eau — Foil Racer V3

## Objectif visuel

Améliorer la lecture de la surface depuis la caméra de course : profondeur turquoise/bleu, reflets solaires plus nets, effet Fresnel aux angles rasants, rides croisées, mousse de crête et matière humide. Le matériau doit rester original et compatible avec les trois profils graphiques.

## Module

`src/rendering/water-optics.mjs` fournit :

- un shader de surface avec variation de normales analytique multi-directionnelle ;
- un mélange de couleurs selon une profondeur procédurale ;
- un Fresnel dépendant de la caméra ;
- un reflet spéculaire orienté par la direction solaire ;
- une mousse procédurale discrète ;
- trois profils `high`, `standard`, `economy` qui activent respectivement 4, 3 et 2 composantes de vagues dans le shader ;
- des fonctions de création et de mise à jour des uniforms sans recréer le matériau.

Le module reçoit `THREE` en paramètre et ne dépend ni du DOM ni d'un contexte WebGL global. Les tests utilisent un faux adaptateur THREE et vérifient les contrats de données, pas le rendu GPU.

## Intégration requise

Le shader doit être appliqué à la surface d'eau principale après validation visuelle. À chaque frame, mettre à jour le temps, la position caméra et la direction solaire avec `updateWaterOpticsMaterial`. Il faudra comparer le résultat avec le shader V2, vérifier l'ordre de rendu/transparence, le tone mapping, les ombres, les reflets et le coût GPU sur PC et mobile.

La surface visuelle doit ensuite être synchronisée avec `water-surface.mjs` : directions, longueurs d'onde, phases et vitesses doivent provenir d'une configuration partagée. Le shader actuel est une première couche d'apparence et ne remplace pas le champ de vagues physique.

## Limites et validation

Ce module ne prétend pas produire une réflexion d'environnement complète, une réfraction physique, une caustique, ni une mousse advectée par la simulation. Le nombre d'octaves est exposé pour les profils, mais la première version du shader garde un petit nombre fixe de composantes afin de rester stable et légère. Les tests Node ne valident pas l'aspect visuel réel ; un contrôle navigateur/WebGL et des captures avant/après restent indispensables.


## Amélioration du rendu V2/Ultra intégrée dans la scène

Le shader de surface de course V2 conserve ses fonctions existantes (réfraction, réflexion du ciel et du décor, Fresnel, caustiques, vagues, sillages et écume). Le profil Ultra compile et active désormais une quatrième couche de normales haute fréquence, animée dans une direction croisée, pour enrichir les micro-rides et les reflets près de la caméra. Les profils Beau et mobiles restent inchangés afin de maîtriser le coût GPU. Cette modification est intégrée dans `src/jeu.html`; son appréciation visuelle finale doit être confirmée par captures en navigateur sur plusieurs GPU.


## Mise à jour des profils du shader optique

Le paramètre `uWaveOctaves` pilote maintenant effectivement les composantes de vagues : les deux composantes de base restent actives, la troisième est ajoutée à partir du profil Standard et la quatrième uniquement en High. Les tests vérifient la présence de ces seuils dans le shader. Cela rend les profils cohérents avec leur coût annoncé, mais ne signifie pas que ce shader remplace déjà le rendu V2 dans la scène de course : le matériau V2 reste actif par défaut tant que la comparaison GPU et visuelle n'a pas été validée.
