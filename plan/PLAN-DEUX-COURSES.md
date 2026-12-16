# Plan – Deux courses par lieu, des courses qui ne se ressemblent plus

Demandes de Sam du 15.12.2026 :
1. deux courses par lieu au lieu de trois ;
2. un parcours de bouées différent pour chaque course ;
3. règle : être dans les 3 premiers des deux courses d'un lieu pour ouvrir le lieu suivant ;
4. des bateaux qui passent à des endroits différents, avec des vagues de taille différente (donc une accélération différente) ;
5. un ensoleillement et une météo différents d'une course à l'autre.

## Constat

– Les 9 parcours actuels sont presque la même boucle : on part vers l'est, on tourne en rond, on revient (`apercus/parcours-actuels.png`). La course 3 est la course 1 en plus grand.
– Le bateau longe toujours la ligne droite bouée 1 → 2, avec les mêmes vagues (hauteur 0,9 m, 6 vagues) dans les 9 courses. Seul le port a un 2e bateau.
– Météo : les 4 courses du lac sont toutes « calme » en plein jour ; Annecy : clapot, clapot, calme au coucher ; Bora Bora : houle, vent, calme au crépuscule.
– Aujourd'hui, le lieu suivant s'ouvre si tu finis dans les 3 premiers **au général de la Coupe** (3 courses à points).

## Ce que je propose

| Lieu | Course | Forme | Lumière | Météo | Bateau, vagues |
|---|---|---|---|---|---|
| Lac | 1 | la boucle (gardée) | **matin** (nouvelle) | calme, eau miroir | ski nautique, ligne droite 1 → 2, vagues moyennes |
| Lac | 2 | la double banane (nouvelle) | **midi** (nouvelle, soleil haut) | vent | ski nautique au 2e tour (bouées 5 → 6), petites vagues |
| Annecy | 1 | le tour du quai, devant la vieille ville (nouvelle) | jour | clapot | canot vernis bouées 2 → 3, grandes vagues |
| Annecy | 2 | l'escargot : grand tour puis petit tour à l'intérieur (nouvelle) | coucher de soleil | **brise du soir** (nouvelle, petit vent) | bateau de promenade bouées 3 → 4, vagues moyennes |
| Bora Bora | 1 | la boucle du gros bateau (gardée) | fin d'après-midi | houle | gros bateau, ligne droite 1 → 2, vagues moyennes |
| Bora Bora | 2 | le grand triangle vers la passe du récif (nouvelle) | crépuscule | **grosse houle** (nouvelle) + vagues à mousse de la passe | gros bateau sur le retour (bouées 3 → 4), grandes vagues |

Esquisse : `apercus/parcours-proposes.png` (bouées toujours à gauche ; les places exactes seront réglées autour du décor : pontons, passerelle, quai).

Tailles de vagues de bateau : petites ≈ 0,6 m (4 vagues), moyennes ≈ 0,9 m (6, comme aujourd'hui), grandes ≈ 1,2 m (8). À vérifier au robot avant de livrer : une vague plus grande doit porter plus vite et plus longtemps, sans faire sortir l'aile de l'eau.

Pour chaque nouveau parcours : obstacles replacés, vitesse des adversaires et temps des médailles réglés au robot (même écart qu'aujourd'hui : le lac reste le plus facile, Annecy + 3 %, Bora Bora + 6 %). Le vol ne change pas.

## Questions (recos en gras)

– **D1 Parcours** : **A. garder Lac 1 et Bora Bora 1 (records gardés), 4 nouveaux parcours de 4 formes différentes (tableau)** / B. 6 parcours tout nouveaux / C. garder les courses 1 et 2 actuelles (rapide, mais elles se ressemblent).
– **D2 Règle d'ouverture** : **A. top 3 dans chacune des 2 courses du lieu, en carrière ou en course libre ; une fois suffit (✔ à côté de la course, gardé) ; la Coupe (2 courses à points, trophée) reste mais n'ouvre plus rien** / B. top 3 aux 2 courses dans la même Coupe (une course ratée = refaire la Coupe) / C. top 3 aux 2 courses ET top 3 au général.
– **D3 Sauvegardes** : **lieux déjà ouverts restent ouverts ; étoiles déjà gagnées gardées (sinon le garage se refermerait) ; records et médailles des 4 nouveaux parcours remis à zéro ; Coupes en cours remises à zéro (3 manches → 2)**.
– **D4 Classement en ligne** : **7 courses (entraînement + 6) et saison 2 : tout le classement repart à zéro** / garder la saison 1 et n'effacer que les 4 parcours changés.
– **D5 Lumière et météo** : **le tableau ci-dessus (6 lumières et 6 météos toutes différentes, dont 2 lumières et 2 météos nouvelles)**. Course libre : la météo reste tirée au hasard.
– **D6 Bateaux** : **endroit et taille fixés par course (tableau)**, pour que les médailles et le classement restent justes / tirés au hasard à chaque départ.
– **D7 Livraison** : **3 versions enchaînées sans attendre ton OK entre chacune** (A parcours + 2 courses + règle, B lumière et météo, C bateaux), avec fiche, zip et GitHub à chaque fois ; une mesure de 30 s à la fin (lac matin et Bora Bora crépuscule).

Le fil « Plus belle image sur PC » change aussi le jeu en même temps : je repars de la dernière version de `main` avant chaque livraison.
