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
