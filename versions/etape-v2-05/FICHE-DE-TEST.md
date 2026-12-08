# Fiche de test – Version v2-05 (virage large ou serré)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-05.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-04.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-05 virage serré – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 20 : un virage large garde la vitesse | Fait. ← ou → seuls : le virage d'avant, sans changement |
| Idée 20 et Q6 : un virage serré fait gagner de la distance mais coûte de la vitesse et de l'énergie | Fait. On tourne 1,5 fois plus vite ; on perd 10 % de la vitesse par seconde de virage serré (3 % pour un large) et un peu d'énergie |
| R10 : touche du virage serré, après avoir cherché une source | **Changé par rapport à R10 (question posée sur la carte)** : ← ou → **avec ↑** (pied arrière), car « le pied avant donne la direction ; le pied arrière resserre ou élargit le virage » (Uni Foil). Si tu préfères ↓, c'est une ligne à changer |
| Q6 : Max Requin s'en sert | Prévu dans la v2-09 (les rivaux à caractère, R16) |
| R3 : temps des médailles | Pas changés : sans ↑, le vol est le même qu'avant |

## Ce qui change dans le vol

– Sans ↑ pendant un virage : **rien**. Vérifié : 6 courses du robot (avec une chute à 20 s), mêmes temps au centième que la v2-04.
– Demi-tour mesuré à 24 km/h : large = 1,6 s, cercle de 6 m, 11 % de vitesse perdue ; serré = 1,1 s, cercle de 4 m, 18 % de vitesse perdue et 3 % d'énergie.
– ↑ garde son effet habituel : la planche monte un peu (jusqu'à 0,57 m sur un demi-tour serré, l'aile sort à 0,72 m) et freine un peu. Un virage serré trop long peut donc te faire sortir l'aile, comme en vrai avec une aile fine.
– Le robot qui serre ses virages dès qu'il est à plus de 34° de sa cible ne gagne rien (course 1 : 67,1 s au lieu de 66,3 s) : il suit toujours le même chemin. Le virage serré sert à **toi**, pour couper plus près d'une bouée.
– Dessin : dans un virage serré, la planche penche 30 % de plus et une gerbe part du bord de la planche.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Entraînement : à la 1re bouée, tourne avec ← seul | Le virage d'avant |
| 2 | À la bouée suivante, tourne avec ← **et ↑** en même temps | Tu tournes plus court, la planche penche plus, une gerbe part du bord, la vitesse baisse plus |
| 3 | Fais un très long virage serré | La planche monte : surveille la jauge de hauteur, l'aile peut sortir |
| 4 | Regarde le panneau des commandes (entraînement) et l'accueil | « ← → + ↑ : virage serré » |
| 5 | Dis-moi | Le virage serré vaut-il le coup autour des bouées ? Trop cher ? Pas assez ? Et la touche ↑ te va-t-elle ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol sans ↑ | Identique à la v2-04 au centième (entraînement, course 1, course 2) |
| Demi-tour large / serré | Voir les chiffres plus haut |
| Images avec la caméra du jeu (`comparaison-v2-05.png`) | Même instant, → et ↑ tenus 0,55 s : avant, virage normal (↑ ne faisait que monter) ; après, virage plus court, planche plus penchée, gerbe |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Si le réglage est juste pour un vrai joueur : ton avis et celui de Maël |

## Réglages

– `CONFIG.glisse.virageSerre` : `actif`, `touche` ('ArrowUp' = ↑ ; 'ArrowDown' pour ↓), `rotation` 1,5, `perte` 0,10 par seconde, `energie` 0,03 par seconde, `inclinaison` 1,3, `gerbe`.
– Sources : Uni Foil, « The Foiler's Footwork Guide » (le pied arrière resserre le virage) ; Seabreeze, « The Foil Jibe » (un rayon serré fait perdre la vitesse dont l'aile a besoin). Les chiffres (1,5 et 10 %) sont des choix de jeu (Q6).
