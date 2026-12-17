# Noyau physique Foil Racer V3 — premier jalon consolidé

Modules indépendants de Three.js et du DOM. Unités SI : mètres, secondes, kilogrammes, newtons, radians.

- `constants.mjs` : fréquence 60 Hz, gravité, densités de référence et masses initiales.
- `vector.mjs` : fonctions vectorielles pures, dont le produit vectoriel.
- `quaternion.mjs` : rotations local/monde, rotation inverse et intégration d’orientation.
- `aerofoil.mjs` : polaire analytique provisoire, portance, traînée et poids.
- `foil-kinematics.mjs` : vitesse relative eau/foil et incidence géométrique.
- `foil-system.mjs` : forces locales, aile avant, stabilisateur, traînée des appendices et moments ; `evaluateFoilAssemblyLocal` accepte une géométrie définie dans le repère du corps.
- `flight-step.mjs` : un pas de dynamique libre 6-DOF ; aucune vitesse horizontale ni hauteur n’est imposée.
- `immersion.mjs` : échantillonnage de l'immersion d'une aile sur une surface d'eau plane ou variable, avec transition progressive au voisinage de la surface.
- `water-surface.mjs` : champ de vagues linéaires superposables, pente/normale de surface et vitesses orbitales décroissantes avec la profondeur ; le champ alimente le calcul d'immersion et de vitesse relative.
- `water-contact.mjs` : flottabilité d'Archimède et traînée de volumes de contact définis explicitement, avec immersion progressive et moments au point d'application.
- `calibration.mjs` : calculs inverses de pré-calibration (CL requis et vitesse théorique d'équilibre).
- `rigid-body.mjs` : état 3D, intégration semi-implicite, inertie diagonale dans le repère corps et terme gyroscopique.
- `forces.mjs` : somme des forces et calcul des moments par produit vectoriel au point d'application.
- `fixed-step.mjs` : accumulateur de pas fixe, budget de sous-pas et comptabilisation de tout le temps non simulé.
- `immersion.test.mjs`, `flight-step.test.mjs`, `foil-system.test.mjs`, `aerofoil.test.mjs` et `physics-core.test.mjs` : tests Node.js avec `node:test`.

## Conventions physiques

- Axe Y vertical vers le haut.
- La vitesse passée à `calculateFoilForces` est la vitesse de l'aile par rapport à l'eau.
- La normale indique le côté porteur ; l'incidence doit conserver un signe cohérent avec cette normale.
- Le quaternion est une rotation active local -> monde, stockée sous la forme `{x,y,z,w}`.
- La vitesse angulaire, les forces et les couples transmis à `integrateRigidBody` sont exprimés dans le référentiel monde.
- `inertiaKgM2` contient les trois moments principaux dans le repère local du corps. La dynamique transforme vitesse angulaire et couple en local, applique `omega × (I omega)`, puis reconvertit l'accélération dans le monde.
- `transformFoilElementToWorld` et `evaluateFoilAssemblyLocal` convertissent positions et axes locaux des ailes/stabilisateurs vers le monde.

## Limites importantes

Le banc de pré-calibration est décrit dans `docs/v3/BANC-PHYSIQUE.md` et exécuté par `outils/banc-physique-v3.mjs`. Le système d'éléments calcule maintenant les incidences géométriques et les forces/moments séparés de l'aile avant et du stabilisateur, ainsi qu'une traînée simplifiée du mât/fuselage. Le pas de vol libre est maintenant disponible : il fait évoluer vitesse, position, orientation et rotation sous l’effet des forces calculées. Un premier échantillonnage spatial d'immersion est disponible : si une fonction `surfaceHeightAt(x, z)` est fournie et que l'élément décrit sa corde et son envergure, la fraction mouillée est calculée sur une grille de points avec transition progressive. Il reste un prototype : l'eau est décrite par une fonction de hauteur, sans pression hydrostatique, ventilation, cavitation ni couplage dynamique à la houle. Le pompage mécanique et les impacts hydrodynamiques transitoires restent à développer. La flottabilité est disponible via des échantillons de volumes déplacés explicitement fournis ; aucune géométrie de planche ou de rider n'est inventée. Le champ de vagues est une approximation linéaire en eau profonde, pas une simulation CFD ni un modèle de déferlement. `stepFoilFlight` accepte `waterField` et `timeSeconds` pour calculer les vitesses d'eau locales et la hauteur instantanée sous les ailes. La polaire est une approximation paramétrique destinée à valider l'architecture et les conventions ; elle ne représente pas des mesures d'une aile commerciale. Sans fonction de surface d'eau ou sans dimensions géométriques de l'élément, l'immersion reste un facteur scalaire explicite.

L'intégrateur semi-implicite reste une approximation à pas fixe court. Le tenseur est encore limité à ses trois moments principaux (pas de produits d'inertie), et l'intégration angulaire devra être validée sur des rotations couplées et des scénarios de conservation avant le vol libre.

## Exécution locale des tests

Depuis la racine du dépôt, avec Node.js prenant en charge les modules ES :

```sh
node --test src/physics/*.test.mjs
```

Aucun module n'est encore importé dans `src/jeu.html` : la V2 reste inchangée et le nouveau noyau n'a pas encore d'effet sur le jeu.
