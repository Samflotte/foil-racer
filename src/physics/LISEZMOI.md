# Noyau physique Foil Racer V3 — jalon hydrodynamique

Modules indépendants de Three.js et du DOM. Unités SI : mètres, secondes, kilogrammes, newtons, radians.

- `constants.mjs` : fréquence 60 Hz, gravité, densités et masses de référence.
- `vector.mjs`, `quaternion.mjs`, `rigid-body.mjs` : algèbre vectorielle, rotations 3D et dynamique rigide 6-DOF.
- `aerofoil.mjs` : polaires, portance, traînée, décrochage progressif et poids.
- `foil-presets.mjs` : géométries des quatre ailes de référence, polaires provisoires différenciées par allongement et polaire indépendante du stabilisateur.
- `ventilation.mjs` : perte de portance progressive près de la surface selon profondeur, vitesse et incidence.
- `foil-system.mjs` : forces de l'aile avant, du stabilisateur, traînée des appendices, ventilation et moments.
- `flight-step.mjs` : pas de dynamique libre 6-DOF.
- `immersion.mjs` : échantillonnage spatial de l'immersion.
- `water-surface.mjs` : champ de vagues linéaires, pente et vitesses orbitales.
- `water-contact.mjs` : flottabilité et traînée de volumes explicitement définis.
- `fixed-step.mjs` : accumulateur à pas fixe et mesure du temps non simulé.
- `pump-mechanics.mjs` : salves de pompage, rythme parfait, fatigue, récupération et impulsion longitudinale. Le contrôleur pilote utilise maintenant un bilan travail-énergie provisoire (120 J/coup, rendement 55 %, plafond 0,32 m/s), dépendant de la masse et de la vitesse ; ces paramètres sont des hypothèses de gameplay à mesurer/calibrer.
- `mass-properties.mjs` : centre de masse et inerties combinées rider/planche/foil par théorème des axes parallèles ; masses de référence 75 + 3 + 3 kg.
- `flight-assist.mjs` : assistance débutant/standard/expert par couples de rappel en tangage et roulis, sans hauteur ni vitesse imposées.
- `rider-state-adapter.mjs` : conversion des champs de course V2 vers le corps rigide V3 et retour.
- `v3-pilot-controller.mjs` : contrôleur de transition à pas fixe, pilotage 6-DOF, pompage longitudinal et niveaux d'assistance ; `enable({ calibration })` refuse toute activation sans dossier de calibration validé.
- `calibration-gate.mjs` : porte de validation traçable (source, méthode et incertitude) pour les six familles de données nécessaires au raccordement.

## Ventilation et immersion

La ventilation est calculée séparément de la fraction géométriquement mouillée pour éviter le double comptage. Elle réduit progressivement la portance et augmente légèrement la traînée près de la surface, à vitesse et incidence suffisantes. Les seuils sont provisoires et devront être calibrés. Le modèle ne simule pas encore la propagation d'un noyau d'air ni la cavitation.

## Polaires

Les surfaces et dimensions géométriques reprennent les valeurs de référence du cahier des charges. Les pentes de portance et traînées induites sont différenciées selon l'allongement avec une approximation d'aile finie. Ces coefficients ne sont pas des polaires mesurées. La polaire du stabilisateur est distincte et indépendante.

## Limites

- Les vagues sont une approximation linéaire en eau profonde, pas une CFD ni un modèle de déferlement.
- L'immersion est estimée par échantillonnage de surface ; pas de pression hydrostatique distribuée.
- La flottabilité utilise des volumes de contact fournis explicitement ; aucune géométrie de planche ou rider n'est inventée.
- Pompage mécanique, impacts hydrodynamiques transitoires, cavitation et géométrie réelle restent à développer.
- Le noyau est maintenant empaqueté dans le HTML autonome sous `globalThis.FoilPhysics`, sans import réseau. Il n'est pas encore raccordé à `updateRider` : le gameplay reste V2 tant que la calibration et les contrôles ne sont pas validés.

## Tests locaux

```sh
node --test src/physics/*.test.mjs
```

## Contrôleur pilote de transition

`createV3PilotController` regroupe l'adaptateur V2/V3, l'accumulateur à pas fixe, le solveur 6-DOF, les couples d'assistance et les impulsions de pompage. Il reste opt-in : `enable()` est obligatoire, et l'arrêt ou le reset ne modifie pas les autres systèmes de course. Le contrôleur exige des inerties, une aile avant et un champ d'eau explicites. Son activation exige également `enable({ calibration })` avec un dossier complet accepté par `assertV3CalibrationReady`. Les fixtures synthétiques des tests ne sont pas des mesures réelles. Le contrôleur ne doit pas être branché au gameplay public avant calibration des inerties, positions des surfaces, polaires, contacts de planche et validation navigateur.
