# Dossier de calibration physique — Foil Racer V3

**État : brouillon de préparation, non validé.** Le fichier `calibration-draft.json` accompagne ce document. Il inventorie ce que le dépôt sait déjà et ce qui doit encore être mesuré. Il ne peut pas être fourni à `enable({ calibration })` pour démarrer le pilote.

## Données de référence retrouvées dans le dépôt

| Élément | Valeur de référence | Statut |
|---|---:|---|
| Rider | 75 kg | Hypothèse de référence, à mesurer pour le test |
| Planche | 3 kg | Estimation |
| Foil complet | 3 kg | Estimation |
| Ensemble | 81 kg | Total nominal, pas une pesée |
| Eau de mer | 1 025 kg/m³ | Valeur de référence, à confirmer selon le site |

### Ailes avant — dimensions consignées

| Aile du jeu | Référence catalogue | Surface | Envergure | Allongement |
|---|---|---:|---:|---:|
| Découverte 2100 | Axis PNG 1310 | 2 080 cm² | 1 310 mm | 8,5 |
| Course 1350 | Axis Fireball 1350 | 1 309 cm² | 1 350 mm | 13,9 |
| Polyvalente 1700 | Takoon Pump 1700 | 1 700 cm² | 1 330 mm | 10,4 |
| Fusée 1000 | Axis Fireball 1160 | 996 cm² | 1 160 mm | 13,5 |

Attention : la source interne signale pour la PNG 1310 une surface projetée de 2 011 cm² et une surface annoncée/réelle de 2 080 cm². Il faut vérifier la fiche fabricant et retenir une convention unique. Les références et chiffres ci-dessus sont des données catalogue consignées dans `recherche/AILES.md`, pas des mesures des exemplaires physiques.

## Feuille de collecte

Le fichier [`FEUILLE-MESURES.csv`](./FEUILLE-MESURES.csv) fournit une trame vierge importable dans un tableur. Une ligne correspond à une grandeur ou à un point de mesure. Laisser la valeur vide tant que la mesure n'a pas été réalisée ; renseigner systématiquement l'unité, l'incertitude, la date, la source brute, l'instrument, la méthode et les conditions d'essai. Pour les polaires, ajouter autant de lignes que nécessaire pour couvrir les incidences et vitesses testées.

## Campagne de mesures à réaliser

1. **Pesées** — peser séparément le rider équipé, la planche, le mât, le fuselage, les deux ailes et les accessoires ; relever les centres de masse.
2. **Inerties** — mesurer ou déterminer par protocole documenté les trois moments d'inertie et leurs incertitudes ; documenter le repère utilisé.
3. **Géométrie** — relever les positions des surfaces depuis le centre de masse, les axes locaux, corde, envergure, surface et orientation.
4. **Polaires** — obtenir CL/CD en fonction de l'incidence et du régime d'écoulement pour les quatre ailes et le stabilisateur, avec vitesse, densité, température et méthode.
5. **Contacts** — documenter la géométrie de planche et les zones immergées, ainsi que les coefficients de traînée et le protocole de mesure.
6. **Eau** — relever les caractéristiques du plan d'eau et du courant pendant les essais ; définir comment la surface physique suit les vagues rendues.

Pour chaque donnée : conserver la source brute, la date, le matériel de mesure, la méthode, les conditions d'essai, l'incertitude et la personne responsable.

## Paramètres explicitement exclus de la calibration

- Les polaires des presets et le modèle de ventilation sont provisoires.
- Les inerties des tests unitaires sont des valeurs synthétiques.
- Les masses planche/foil du modèle sont estimées.
- Les vitesses de décollage du jeu sont des réglages et hypothèses.
- Le champ de vagues actuel est un modèle analytique.

## Règle de passage

Le dossier reste `draft` tant qu'une seule famille de mesures manque. La porte d'activation exige le statut global `validated`, une révision, une date, un responsable, et pour chacune des six familles le statut `measured`, une source, une méthode et une incertitude. Aucun chiffre manquant ne doit être inventé pour faire passer le contrôle.

Après validation des mesures, le prochain jalon sera un mode d'observation parallèle V2/V3 sans écriture dans l'état du joueur V2, puis une comparaison sur scénarios identiques avant toute bascule du gameplay.
