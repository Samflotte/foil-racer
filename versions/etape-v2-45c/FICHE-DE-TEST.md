# Fiche – Foil Racer, version v2-45c

Version du 16.12.2026. En bas à droite de l'accueil : **« V2-45c Vagues des bateaux par course – 16.12.2026 »**. Contient la v2-45b (lumière et météo par course), la v2-45a (deux courses par lieu) et les v2-44a à v2-44c.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Que les bateaux passent à différents endroits et pas tout le temps au même endroit du parcours » | Fait dans la v2-45a : un endroit différent dans chacune des 6 courses (tableau ci-dessous) |
| « Que la taille des vagues, et donc de l'accélération, change d'une course à l'autre » | Fait (D6) : petites, moyennes ou grandes vagues selon la course. Une grande vague pousse plus fort, porte plus vite et plus longtemps |
| Vol inchangé ailleurs | Fait : robot identique au centième sur lac 1 et Bora Bora 1 (vagues moyennes, comme avant) ; Annecy 2 a les mêmes vagues qu'avant |

## Les 6 courses

| Course | Bateau, endroit | Vagues |
|---|---|---|
| Lac 1 | ski nautique, bouée 1 → 2 | moyennes (0,9 m, 6 vagues), comme avant |
| Lac 2 | ski nautique, bouée 5 → 6 (2e aller) | **petites** (0,6 m, 4 vagues) |
| Annecy 1 | canot, bouée 2 → 3, puis bateau de promenade, bouée 4 → 5 | **grandes** (1,2 m, 8 vagues) |
| Annecy 2 | canot, bouée 1 → 2, puis bateau de promenade, bouée 3 → 4 | moyennes, comme avant |
| Bora Bora 1 | gros bateau, bouée 1 → 2 | moyennes, comme avant |
| Bora Bora 2 | gros bateau, bouée 3 → 4 (retour en biais) | **grandes** (1,2 m, 8 vagues) |

## Ce que ça change sur la vague (mesuré au robot)

| Vagues | Poussée de la pente | Vitesse maxi sur la vague | Exemple mesuré |
|---|---|---|---|
| Petites | 1/3 plus faible | 26,4 km/h (− 5 %) | Lac 2 : 25,0 km/h, 5 s sur la vague |
| Moyennes | comme avant | 27,8 km/h | Lac 1 : 26,7 km/h, 7,5 s |
| Grandes | 1/3 plus forte | 29,2 km/h (+ 5 %) | Annecy 1 : 29,2 km/h, 20,6 s ; Bora Bora 2 : 29,2 km/h, 16,6 s |

– La poussée vient de la pente de la vague : une vague 1/3 plus haute a une face 1/3 plus raide (vraie physique, déjà dans le jeu). La vitesse maxi un peu plus haute sur une grande vague est un réglage nouveau : `CONFIG.bateau.bonusTaille` (0,05 par tranche de 0,3 m).
– Aucune chute « aile hors de l'eau » sur les grandes vagues (24 courses au robot par parcours).
– Temps du robot sur une course entière : changements plus petits que le hasard d'une course à l'autre (± 0,5 s), car on ne reste sur le sillage que 5 à 20 s. Adversaires et médailles gardés.
– Écart à mon plan : à Annecy, les 2 bateaux d'une même course font la même taille de vagues. Le jeu ne dessine qu'une forme de sillage à la fois : deux tailles différentes dans la même course se mélangeaient.

## Comment tester (5 minutes)

1. Ouvre `index-test-lac-ouvert.html` dans Chrome (tous les lieux ouverts).
2. Joue **Lac 2** : au 2e aller (après la bouée 5), le bateau de ski nautique passe sur ta droite ; ses vagues sont petites, la planche accélère peu (≈ 25-26 km/h).
3. Joue **Annecy 1** : sur la grande ligne droite (bouée 2 → 3), le canot ; ses vagues sont nettement plus hautes, la planche monte à ≈ 29 km/h sans pomper.
4. Compare avec **Lac 1** (vagues moyennes, ≈ 27 km/h).

## Aperçu

– `apercu-vagues-avant-apres.jpg` : sur le sillage avec la caméra du jeu, avant (vagues moyennes partout) et après (Lac 2 petites, Annecy 1 et Bora Bora 2 grandes).
