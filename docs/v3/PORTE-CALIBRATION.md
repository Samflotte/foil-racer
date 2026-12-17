# Porte de validation avant raccordement V3

Le noyau physique V3 et son contrôleur sont disponibles, mais leurs polaires, inerties, positions d'appendices et contacts hydrodynamiques ne sont pas encore tous mesurés. Le contrôleur applique maintenant cette porte à l'exécution : `enable()` sans dossier valide lève une erreur et ne démarre pas la simulation. Les valeurs provisoires du code ne constituent pas une calibration.

## Porte de sécurité

`src/physics/calibration-gate.mjs` expose `inspectV3Calibration` et `assertV3CalibrationReady`. Un essai de migration réel ne doit être autorisé que si le dossier :

- porte le statut global `validated`, une révision, une date ISO et un responsable ;
- documente les masses et inerties ;
- documente les polaires de l'aile avant et du stabilisateur ;
- documente la géométrie et les positions des surfaces ;
- documente les volumes de contact et le champ de vagues ;
- fournit pour chaque famille la source, la méthode et l'incertitude.

Une valeur calculée à partir d'une hypothèse, d'un preset provisoire ou d'une valeur de test ne satisfait pas cette porte. Les tests unitaires vérifient le refus des dossiers incomplets et l'acceptation d'un dossier entièrement traçable.

## Séquence de migration après calibration

1. Constituer les mesures et renseigner leurs incertitudes.
2. Faire fonctionner le contrôleur V3 en mode parallèle/observation, sans écrire dans l'état du joueur V2.
3. Comparer vitesse, hauteur, assiette, trajectoire et énergie sur des scénarios reproductibles.
4. Corriger et recalibrer jusqu'à respecter des seuils d'écart explicitement définis.
5. Activer progressivement V3 derrière un drapeau, avec retour immédiat à V2.
6. N'envisager le remplacement par défaut qu'après essais navigateur et appareils réels.

**État actuel : porte fermée.** Le contrôleur ne doit pas prendre la main sur le gameplay : les données requises sont encore provisoires ou non documentées. Cette décision évite de transformer des hypothèses en comportement de course présenté comme validé.
