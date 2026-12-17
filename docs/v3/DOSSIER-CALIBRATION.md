# Dossier de calibration physique — Foil Racer V3

**État : brouillon de préparation, non validé.** Le fichier `calibration-draft.json` accompagne ce document. Il inventorie ce que le dépôt sait déjà et ce qui doit encore être mesuré. Il ne peut pas être fourni à `enable({ calibration })` pour démarrer le pilote.

## Inventaire du matériel du rider

| Élément | Identification actuelle | État |
|---|---|---|
| Planche | Takoon Pump Carbon — version 80 cm | 80 × 39 × 3 cm ; 7 L ; masse constructeur 1,7 kg (sans pad/accessoires) |
| Mât | AXIS Power Carbon High Modulus — 820 mm | Carbone haut module monobloc ; compatibilité fuselages AXIS Red/Black ; résistance à la flexion annoncée +35 % vs mât aluminium AXIS 19 mm |
| Fuselage | AXIS Red Crazyshort Advance | 580 mm ; position du mât avancée de 40 mm ; masse et géométrie détaillée à obtenir/mesurer |
| Ailes avant | PNG 1310 ; Fireball 1350 ; Takoon Pump 1700 ; Fireball 1160 | Attention : plusieurs standards de fixation, non interchangeables |
| Stabilisateur | AXIS Skinny 358/30 | Modèle très performant ; recommandé aux pratiquants avancés |
| Poids équipé | Non renseigné | Pesée du rider avec équipement porté nécessaire |

### Fuselage AXIS Red Crazyshort Advance — 580 mm

Référence identifiée par l'utilisateur et confirmée sur la fiche constructeur AXIS. Il s'agit de la version Red Advance en longueur Crazyshort, annoncée à 580 mm. La configuration Advance déplace le mât de 40 mm vers l'aile avant par rapport au fuselage Red standard ; AXIS précise que la longueur effective derrière le mât augmente donc de 40 mm. La PNG 1310 d'origine est une aile Red compatible. En revanche, les Fireball 1350 et 1160 appartiennent à la plateforme Black actuelle : elles ne se montent pas sur ce fuselage Red. AXIS précise que les ailes avant doivent correspondre à la plateforme du fuselage, même si les mâts et stabilisateurs arrière sont compatibles entre Red et Black. La masse et la géométrie détaillée restent à mesurer ou obtenir. Source : [AXIS — FAQ compatibilité Red/Black](https://axisfoils.com/pages/faq). Source : [AXIS — Red Crazyshort Advance Fuselage](https://axisfoils.com/collections/red-fuselages/products/red-crazyshort-advance-fuselage).

### Mât AXIS Power Carbon High Modulus — 820 mm

Référence confirmée par l'utilisateur. AXIS décrit une construction monobloc en carbone haut module, un profil renforcé près de la platine et une connexion fuselage agrandie. Le fabricant annonce 35 % de résistance à la flexion supplémentaire par rapport à son mât aluminium de 19 mm. Compatibilité annoncée avec les fuselages AXIS Red et Black ; fixation au fuselage par deux vis M8 de 30 mm, montage en engageant d'abord le bord d'attaque puis en faisant pivoter le mât. Ces données ne donnent ni la masse réelle, ni les inerties, ni la rigidité torsionnelle chiffrée du mât : ces valeurs restent à mesurer ou à obtenir dans une fiche d'ingénierie. Source : [AXIS — Power Carbon High Modulus 820 mm](https://axisfoils.com/collections/all-surf/products/power-carbon-high-modulus-foil-mast-base-plate-82).

### Planche Takoon Pump Carbon — fiche constructeur

La fiche Takoon donne deux variantes :

| Variante | Longueur | Largeur | Épaisseur | Volume | Masse annoncée |
|---|---:|---:|---:|---:|---:|
| 80 | 80 cm | 39 cm | 3,0 cm | 7 L | 1,7 kg |
| 90 | 90 cm | 42 cm | 3,9 cm | 10 L | 1,8 kg |

Masse annoncée sans pad ni accessoires, tolérance constructeur ±5 %. La version du rider est confirmée : 80 cm. La masse constructeur de 1,7 kg est une référence sans pad ni accessoires, avec tolérance ±5 % ; la planche réelle devra être pesée. Source : [Takoon — Pump Carbon](https://takoon.com/products/pump-carbon).

### Stabilisateur arrière AXIS Skinny 358/30

Référence confirmée par l'utilisateur : **AXIS Skinny 358/30** (358 mm d'envergure, 30 mm de corde). AXIS le destine aux pratiquants très avancés en pumping et downwind. Il est explicitement proposé comme option arrière dans le pack officiel Fireball 1350. Les ailes arrière AXIS standard sont compatibles avec les fuselages Red et Black. La masse et les polaires propres ne sont pas publiées dans les sources consultées. Sources : [AXIS — guide de taille et de montage](https://axisfoils.com/pages/foil-size-and-setup-guide) ; [pack AXIS Fireball 1350](https://axisfoils.com/products/axis-pump-foil-package-fireball-1350) ; [compatibilité AXIS](https://axisfoils.com/pages/axis-foil-compatibility).

### Vérification des ailes par les fabricants

- **Axis Fireball 1350** : 1 309 cm² ; allongement 13,93 (source fabricant).
- **Axis Fireball 1160** : 996 cm² ; allongement 13,52 (source fabricant). L'envergure n'est pas fournie dans cette source ; ne pas la traiter comme une mesure confirmée.
- **Takoon Pump 1700** : 1 700 cm² ; envergure 133 cm ; corde 182 mm ; épaisseur 24 mm ; allongement 10,4 (source fabricant).
- **Axis PNG 1310** : le dossier interne indique 2 080 cm² de surface réelle et 2 011 cm² projetée ; cette différence de convention doit être conservée et vérifiée avant de figer la géométrie.

Sources fabricant : [AXIS — Fireball 1160/1250/1350](https://axisfoils.com/blogs/news/fireball-1160-1250-1350) ; [Takoon — Foil Pump Carbon](https://takoon.com/en-eu/products/foil-pump-carbon).

## Évaluation rapide du montage

Le montage est cohérent pour un pratiquant avancé, mais il faut distinguer deux configurations :

- **PNG 1310** : compatible avec ton fuselage AXIS Red Crazyshort Advance 580 mm.
- **Fireball 1350 / 1160** : plateforme Black ; elles ne se montent pas sur ton fuselage Red. Pour la Fireball 1350, AXIS propose officiellement le Black Crazyshort Advance+ 600 mm avec le Skinny 358/30 (ou 358/25).
- **Mât 820 mm** : compatible Red et Black. 82 cm se situe dans la plage AXIS 72–82 cm pour pump/dockstart ; 75 cm est leur valeur de référence pour apprendre.
- **Skinny 358/30** : adapté à la configuration Fireball performance, mais réservé aux pratiquants très avancés.
- **Takoon Pump 1700** : montage avec AXIS non confirmé ; ne pas présumer la compatibilité.
- **Planche Takoon 80** : 80 cm et 7 L, donc très compacte. Son adéquation au poids du rider reste à évaluer avec la pesée réelle.

Conclusion : pour exploiter toutes tes ailes AXIS, il te faut probablement conserver le fuselage Red pour la PNG et disposer d'un fuselage Black pour les Fireball. Le mât carbone et le stabilisateur standard peuvent être partagés entre les deux plateformes. Sources : [compatibilité officielle AXIS](https://axisfoils.com/pages/axis-foil-compatibility), [pack Fireball 1350](https://axisfoils.com/products/axis-pump-foil-package-fireball-1350), [guide de montage](https://axisfoils.com/pages/foil-size-and-setup-guide).

### Ailes avant — dimensions consignées

| Aile du jeu | Référence catalogue | Surface | Envergure | Allongement |
|---|---|---:|---:|---:|
| Découverte 2100 | Axis PNG 1310 | 2 080 cm² | 1 310 mm | 8,5 |
| Course 1350 | Axis Fireball 1350 | 1 309 cm² | 1 350 mm | 13,9 |
| Polyvalente 1700 | Takoon Pump 1700 | 1 700 cm² | 1 330 mm | 10,4 |
| Fusée 1000 | Axis Fireball 1160 | 996 cm² | 1 160 mm | 13,5 |

Attention : la source interne signale pour la PNG 1310 une surface projetée de 2 011 cm² et une surface annoncée/réelle de 2 080 cm². Il faut vérifier la fiche fabricant et retenir une convention unique. Les références et chiffres ci-dessus sont des données catalogue, pas des mesures des exemplaires physiques. Les ailes avant Red et Black ne sont pas interchangeables.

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
