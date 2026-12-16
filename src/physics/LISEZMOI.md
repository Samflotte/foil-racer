# Noyau physique Foil Racer V3 — premier jalon

Modules indépendants de Three.js et du DOM. Unités SI : mètres, secondes, kilogrammes, newtons, radians.

- `constants.mjs` : fréquence 60 Hz, gravité, densités de référence et masses initiales.
- `vector.mjs` : fonctions vectorielles pures.
- `aerofoil.mjs` : polaire analytique provisoire, portance, traînée et poids.
- `fixed-step.mjs` : accumulateur de pas fixe, budget de sous-pas et comptabilisation du temps abandonné.
- `aerofoil.test.mjs` : tests Node.js intégrés au module `node:test`.

## Limites importantes

Ce premier jalon n'est pas encore le simulateur complet du foil. Il ne contient pas encore d'état de corps rigide, de moments de tangage/roulis/lacet, de stabilisateur, de mât/fuselage, de pompage mécanique, de contact eau ni de couplage aux vagues. La polaire est une approximation paramétrique pour valider l'architecture et les signes physiques ; elle ne doit pas être présentée comme une mesure d'une aile réelle. L'immersion est actuellement un facteur scalaire fourni par l'appelant.

## Exécution locale des tests

Depuis la racine du dépôt, avec Node.js prenant en charge les modules ES :

```sh
node --test src/physics/aerofoil.test.mjs
```

Aucun module n'est encore importé dans `src/jeu.html` : la V2 reste inchangée et le nouveau noyau n'a pas encore d'effet sur le jeu.
