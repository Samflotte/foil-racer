# Fiche de test – Version v2-23 (une musique par lieu)

Version du 09.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester), ou `foil-racer-v2-23.zip`. Extraits à écouter : `ecoute-lac.mp3`, `ecoute-port.mp3`, `ecoute-lagon.mp3` (1 min 30 chacun). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait jusqu'à la v2-22d.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-23 Une musique par lieu – 09.12.2026 »**.

## Tes demandes du 09.12 → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Ajouter tes 3 musiques Incredibox au jeu | Pas fait, comme tu l'as choisi : ce sont des morceaux protégés, ils ne sont ni dans le jeu ni sur GitHub |
| « T'inspirer de ce genre de mixtape et produire une musique propre à chaque map » | Fait : 3 morceaux originaux, fabriqués par le jeu, tout « à la bouche » : beatbox, basse chantée, chœurs, mélodie fredonnée, petites voix |
| « Tu peux améliorer le style » | Fait : chaque morceau se construit comme un vrai mix. Le beat seul, puis la basse, les chœurs, la mélodie et les voix. Ensuite une pause avec un souffle qui monte, puis tout le groupe revient. La boucle dure 32 mesures |
| Coupe du monde + 6 % : « pas trop dure » | Rien à changer |

| Lieu | Morceau | Style |
|---|---|---|
| Lac de montagne | « Brume du matin » | Hip-hop tranquille et chaloupé, 88 battements par minute (comme ton 1er mix), voix douces en « ou » |
| Port d'Annecy | « Ricochets » | Funk léger, 115 battements par minute, basse « dom » sautillante, chœurs « ya » sur les contretemps, mélodie sifflée, « hé ! » |
| Lagon de Bora Bora | « Vague turquoise » | Tropical et joyeux, 115 battements par minute, grosse caisse à chaque temps, shaker, marimba, appel « yo-ho » |

Les menus sont au lagon : on y entend « Vague turquoise ». En course, le morceau du lieu repart du début.

**Important :** je ne peux pas écouter de son. J'ai seulement mesuré le tempo de tes mixes et vérifié les niveaux de mes morceaux (pas de saturation, la pause plus calme comme prévu). C'est à toi et à Maël d'écouter les extraits et de me dire ce qui ne va pas (voix trop « robot », trop fort, trop lent…).

## Ce qui change dans le vol

Rien : la musique n'a aucun effet sur la course. Le robot fait les mêmes temps au centième près (course 1 de Bora Bora, lac 1, Annecy 1).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir ou entendre |
|---|---|---|
| 1 | Écoute `ecoute-lac.mp3`, `ecoute-port.mp3` et `ecoute-lagon.mp3` | 3 morceaux différents qui se construisent couche par couche |
| 2 | Ouvre `index-test-lac-ouvert.html`, appuie sur une touche à l'accueil | « Vague turquoise » (le son démarre après la 1re touche) |
| 3 | Course libre → Lac – course 1 → Partir ! | « Brume du matin » |
| 4 | Course libre → Annecy – course 1 | « Ricochets » |
| 5 | Touche M en course | Le son se coupe et revient |

## Pour régler

Dans `CONFIG.son.morceaux` : `tempo`, `swing` (0 = droit, 0,2 = chaloupé) et `volume` de chaque morceau ; `CONFIG.son.volumeMusique` pour toute la musique.
