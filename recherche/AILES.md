# Deux ailes de pump foil – sources et réglages (29.11.2026)

Recherche pour la version 1j (cahier des charges F12 : une aile débutante, stable et pardonnante ; une aile récente à fort allongement, plus efficace mais plus exigeante). Noms inventés, caractéristiques réelles (décision Q8 de Sam).

## Sources

| Code | Source | Ce qui sert |
|---|---|---|
| W1 | Real Watersports, fiche Axis Pump & Glide (PNG) – https://www.realwatersports.com/products/axis-pump-glide-png-front-wing | PNG 1310 : envergure 1 310 mm, surface projetée 2 011 cm² (réelle 2 080), allongement 8,53 ; « décolle facilement », très bon au dockstart, à l'aise à basse vitesse, vitesse de pointe limitée (tableau en partie lu dans un résumé de la page) |
| W2 | Duotone, ailes de pump – https://www.duotonesports.com/en/foiling/foils/front-and-backwings/pump-foil | Débutant : plus de 2 000 cm², « très basse vitesse de décrochage » ; pompeurs avancés : ≈ 1 750 cm² |
| W3 | Mackite, « High aspect vs low aspect foils » (2020) – https://www.mackiteboarding.com/news/high-aspect-vs-low-aspect-foils/ | Fort allongement : glisse exceptionnelle, plage de vitesse plus large, accélère moins vite ; on pompe plus longtemps et plus facilement |
| W4 | Surf-Magazin, « High, mid & low aspect » (2026) – https://www.surf-magazin.de/en/wingsurfing/how-to/tips-and-tricks/high-mid-and-low-aspect-what-the-aspect-ratio-means-for-foils-and-how-it-is-calculated/ | Allongement = envergure² / surface ; fort 8,5 à 10, super fort au-delà de 10, « exigeant au décollage et en manœuvre » |
| W5 | Mackite, test des Code Kanga (2026) – https://www.mackiteboarding.com/news/code-kanga-foils-review/ | Petite aile à fort allongement : le foil sort de l'eau de quelques centimètres en virage, pour pompeurs expérimentés ; grande aile : dockstart le plus facile, mais lente à engager un virage |
| V1 | `VITESSES-PUMPFOIL.md` : Axis Fireball 1350 (nzsailing) | 1 309 cm², allongement 13,9 |

Remarque : toutes les ailes de pump du marché sont déjà à fort allongement (8,5 et plus). L'aile « débutante » du jeu est donc une grande aile d'allongement moyen-fort, pas une aile à faible allongement.

## Les deux ailes du jeu

| | Aile Découverte 2100 | Aile Course 1350 |
|---|---|---|
| Modèle réel de référence | Axis PNG 1310 (W1) | Axis Fireball 1350 (V1) |
| Surface, envergure, allongement | 2 080 cm², 1 310 mm, 8,5 | 1 309 cm², 1 350 mm, 13,9 |
| Décrochage (calcul) | ≈ 9 km/h | ≈ 11 km/h (valeur du jeu depuis la 1f) |
| Glisse | Freine ≈ 20 % de plus (W3, W4 : moins de glisse) | Glisse plus loin (W3) |
| Vitesse max | 17 km/h (20 sur une vague) | 19 km/h (22 sur une vague) |
| Hauteur | Revient vite à sa hauteur de croisière (stable) | Revient plus lentement : il faut corriger avec ↑ ↓ (exigeante, W4) |
| Virage | Un peu moins vif (W5 : grande aile lente à engager) | En virage serré, l'aile remonte et peut sortir de l'eau (W5) |
| Départ en eau profonde | Décolle vers 10 km/h | Décolle vers 12 km/h |

Calcul du décrochage : la portance vaut ½ × masse volumique de l'eau × vitesse² × surface × coefficient de portance. Avec le décrochage du jeu calé à ≈ 11,5 km/h pour 1 309 cm², une aile de 2 080 cm² décroche à 11,5 × √(1 309 / 2 080) ≈ 9,1 km/h, à coefficient égal (même rider, profil comparable : **hypothèse**).

Les écarts de freinage (≈ 20 %), de stabilité et de virage sont **mes estimations**, réglées pour que la différence se sente ; les sources ne donnent aucun chiffre. À faire juger par les testeurs.

# Deux ailes de plus pour le garage – v2-13 (08.12.2026, R26 et R27 de Sam)

Noms inventés, chiffres de vraies ailes de pump foil.

## Sources

| Code | Source | Ce qui sert |
|---|---|---|
| W6 | Takoon, aile avant Foil Pump – https://takoon.com/en-eu/products/foil-pump-front-wing | 1700 : 1 700 cm², envergure 1 330 mm, allongement 10,4 ; « jusqu'à 80 kg, ou plus lourd qui progresse en pompe » (page lue le 08.12.2026) |
| W7 | Sroka, aile avant Pump foil 1500 – 1750 – 2200 – https://srokacompany.com/en/products/pump-foil-front-wing-1500-1750-2200 | PF 1750 : « l'aile à tout faire », tourne bien et garde de la puissance à basse vitesse ; PF 1500 : vitesse et virages serrés, pour riders légers |
| W8 | NZ Sailing, Axis Fireball – https://nzsailing.com/axis-fireball-1595387 | Fireball 1160 : 996 cm², allongement 13,52 (envergure calculée : √(13,52 × 996) ≈ 1 160 mm) ; « moins de traînée, pomper plus vite » |
| W9 | Armstrong APF (Windlounge) – https://en.windlounge.de/products/armstrong-pump-foil-frontwing | Pour comparer : APF 1675 = 1 675 cm², 1 202 mm, 8,6 |

## Les deux ailes du jeu

| | Aile Polyvalente 1700 | Aile Fusée 1000 |
|---|---|---|
| Modèle réel de référence | Takoon Pump 1700 (W6) | Axis Fireball 1160 (W8) |
| Surface, envergure, allongement | 1 700 cm², 1 330 mm, 10,4 | 996 cm², 1 160 mm, 13,5 |
| Décrochage (même calcul que plus haut) | 11,5 × √(1 309 / 1 700) ≈ 10 km/h | 11,5 × √(1 309 / 996) ≈ 13,2 km/h |
| Vitesse max (avant le × 1,264 du jeu) | 18,2 km/h (21,2 sur une vague) | 19,6 km/h (22,6 sur une vague) |
| Caractère | Entre la Découverte et la Course (W7 : « à tout faire ») | Plus rapide, décroche tôt, revient lentement à sa hauteur (exigeante) |
| Étoiles (R26) | 4 | 8 |
| Médailles (R27) | × 1,05 | × 1 |

Réglage au robot (12 courses par aile, course 1) : Course 65,5 s, Polyvalente 68,6 s (+ 4,7 %), Fusée 63,7 s (− 2,7 %), Découverte 72,4 s. En course 3 (calme), la Fusée fait tomber le robot plus souvent (7 chutes sur 12 courses, contre 2 avec la Course).

Les vitesses, freinages et rappels de hauteur sont **mes estimations** entre les deux ailes existantes, réglées au robot ; les sources ne donnent que les surfaces, envergures et le caractère.
