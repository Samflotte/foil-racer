# Fiche de test – Version v2-21d (le Championnat d'Europe au lac)

Version du 09.12.2026. Fichier : `index.html` (ou `foil-racer-v2-21d.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-21c.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-21d Championnat d'Europe – 09.12.2026 »**.

Avec cette version, **le lac de montagne est fini** : le lieu (v2-21a), le bateau de ski nautique (v2-21b), les 3 courses avec leurs obstacles (v2-21c) et le Championnat d'Europe (v2-21d).

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| « Lac de montagne – Championnat d'Europe » sur la carte (R24) | Fait. Le lac n'est plus « bientôt » : on le choisit sur la carte de la carrière |
| Chaque île = un championnat de 3 courses (Q9) | Fait : les 3 courses du lac à la suite, avec les mêmes points que la Coupe du club (10, 8, 6, 4, 2 ; R19). 3 vies perdues = 0 point (R20). C'est sauvegardé entre deux courses (R21) |
| Coupe dorée et classement général à la fin (R22) | Fait, sur le podium du lac |
| « Top 3 au général ouvre l'île suivante » (Q9) | Fait : Coupe du club dans les 3 premiers → le lac s'ouvre ; Championnat d'Europe dans les 3 premiers → le port s'ouvre (il est encore « bientôt », c'est la v2-22) |

## Une erreur corrigée

Depuis la v2-12, il fallait **gagner** la Coupe du club pour ouvrir le lac. Ta réponse Q9 disait « top 3 au général ». C'est corrigé. Si ta sauvegarde a déjà une Coupe du club finie dans les 3 premiers, le lac s'ouvre tout seul au prochain lancement.

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Sur la carte, chaque étape montre où tu en es : « à jouer », « course 2 sur 3 », « meilleur : 3e » ou « 🏆 gagné ». Une étape encore fermée montre un cadenas.
– La Coupe du club et le Championnat d'Europe ont chacun leur sauvegarde. Recommencer l'un n'efface pas l'autre.
– Les courses du championnat débloquent aussi les courses du lac dans « Course libre » : finir dans le top 3 d'une course ouvre la suivante, comme au lagon.
– Le fichier `index-test-lac-ouvert.html` (dans le zip) ouvre le lac sans jouer la Coupe du club, pour tester. Ne le donne pas à Maël.

## Ce qui change dans le vol

**Rien.** Vérifié : le robot fait l'entraînement et les courses 1, 2 et 3 du lagon. Ses temps sont les mêmes au centième que dans la v2-21c. Le lac n'a pas changé non plus : seuls les menus et la carrière changent.

## Image avant / après

Dans `comparaison-v2-21d.png` :
– la carte avec une Coupe du club finie 3e : avant, le lac restait fermé ; maintenant, il s'ouvre ;
– l'écran de départ du Championnat d'Europe ;
– le podium final au lac, avec la coupe, vu par la caméra du podium du jeu ;
– le championnat fini, puis la carte : le lac est gagné et le port ouvert.

## Le test (15 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html`, puis Carrière | Le lac est en couleur, avec « à jouer » |
| 2 | Lac de montagne, Entrée | « 🏆 Championnat d'Europe », Lac de montagne, les 3 courses en eau calme |
| 3 | Commencer : course 1 | L'écran des ailes indique « Championnat d'Europe · course 1 sur 3 », puis la course au lac |
| 4 | Finis la course | Les points gagnés et le classement général |
| 5 | Fais les courses 2 et 3 | Après la 3e : podium du classement général au lac, avec la coupe. Si tu finis dans les 3 premiers : « Port du Léman ouvert ! » |
| 6 | Retour à la carte | Lac : « 🏆 gagné » ou « meilleur : 2e »… ; Port du Léman : « ouvert · bientôt » |
| 7 | Lagon de Bora Bora | La Coupe du club, avec ses propres points |
| 8 | Dans `index.html` (le vrai jeu), avec ta sauvegarde | Si tu as fini la Coupe du club dans le top 3, le lac est ouvert |

## Mesure de 30 s (R5 : une mesure pour chaque île)

Toujours demandée pour le lac. Appuie sur la touche **I** pendant une course du lac, puis envoie-moi la photo du panneau.

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot au lagon (entraînement, courses 1, 2 et 3) | Les mêmes temps au centième que la v2-21c |
| Championnat d'Europe joué au clavier par le robot (`outils/robot/championnat-europe.cjs`) | 3 courses au lac. Points 10 + 8 + 10 = 28. Coupe sur le podium du lac. « Tu es champion d'Europe ! ». Port ouvert. Sauvegarde relue juste |
| Sauvegardes anciennes | Coupe finie 3e → lac ouvert. Coupe finie 4e → lac fermé. Lac déjà ouvert avant (Coupe gagnée) → « 🏆 gagné » sur la carte |
| La Coupe du club reste à part | Ses points ne bougent pas pendant le Championnat d'Europe |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC : la mesure de 30 s au lac |

## Réglages

– `CONFIG.championnat.lac` : nom et courses du Championnat d'Europe.
– `CONFIG.championnat.ouvre` (3) : la place qu'il faut atteindre au classement général pour ouvrir l'étape suivante.
– `CONFIG.carriere.etapes` : le lac est maintenant `pret: true`.

## La suite

La v2-22 : le port du Léman (R32 : clapot, 2 bateaux inventés, jet d'eau, public sur les quais, adversaires + 6 %). Toujours en attente : les 6 films de la v2-20 et les mesures de 30 s.
