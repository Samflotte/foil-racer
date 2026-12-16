# Plan – Plus belle image sur PC (qualité « Beau »)

Demande de Sam (15.12.2026) : « Plus belle image sur PC : passer la qualité « Beau » au-dessus, comme prévu en fin de projet » (PLAN.md, étape 11.3, décision du 29.11.2026 : monter « Beau » en fin de projet s'il reste de la marge).

## Constat

– La marge a déjà été dépensée une fois : v2-25b (10.12.2026), « Beau » a pris les reflets des coureurs et les reflets fins du fond. Mesure de Sam : 58,8 i/s, carte graphique 11,4 ms, mais l'image était calculée à 85 % de sa finesse (la finesse auto baisse dès que la carte graphique dépasse 11,5 ms). Lac v2-29 : 12,1 ms (raté de 0,1 ms).
– Donc ajouter de la beauté tout de suite = saccades ou image moins fine sur le PC de référence.
– L'eau fait ≈ 80 % du travail de la carte graphique (banc du 09.12 : lagon 17,5 ms, sans eau 3,9 ms).
– Ce qui se voit le plus à la caméra du jeu pour le moins cher (banc du 10.12) : rides fines (+ 0,5 à 1,3 ms), puis vagues plus rondes (+ 1,7 à 2,3 ms). Le reflet du décor plus net est presque invisible.

## Plan (un sujet par version)

1. **Même image, moins de travail** : l'eau dessinée après l'île, l'hôtel, les pontons et les coureurs (la carte graphique ne calcule plus l'eau cachée, image identique au pixel) ; profondeur du lagon lue dans une image préparée au chargement au lieu d'être recalculée deux fois par point à chaque image (contrôle côte à côte à la caméra du jeu). Banc B avec une ligne avant/après. Effet attendu : l'image reste à 100 % de finesse en course (plus nette).
2. **Plus beau** : dépenser la marge gagnée, dans l'ordre de ce qui se voit le plus (rides fines d'abord, vagues plus rondes seulement s'il reste assez). Avant/après à la caméra du jeu.
3. **Qualité dans Options sur PC** (si Sam le veut) : Auto / Beau / Ultra, comme sur tablette, pour le PC de Maël s'il est plus puissant.

Toujours : vol identique (robot), téléphone et tablette inchangés, « Ultra » inchangé, pas de flou. Mesures de Sam : banc B + 30 s au lagon après la version 1, puis 30 s lagon, lac, Annecy à la fin.

## Questions (recos en gras)

– Q1 Ordre : **alléger d'abord (même image), puis embellir** / embellir tout de suite (image moins fine ou saccades sur ton PC).
– Q2 Quoi monter en premier : **rides fines** / vagues plus rondes / reflet du décor plus net.
– Q3 Profondeur du lagon lue dans une image : **oui si aucune différence visible à la caméra du jeu** / non, seulement l'ordre de dessin (gain plus petit).
– Q4 Qualité dans Options sur PC (Auto / Beau / Ultra) : **oui, Auto par défaut** / non.
