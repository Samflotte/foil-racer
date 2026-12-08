# Fiche de test – Version v2-09 (rivaux à caractère)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-09.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-08.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-09 rivaux à caractère – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| R16 : **Tom Tornade** attaque fort puis faiblit et tombe souvent | Fait. + 7 % de vitesse jusqu'au tiers de la course, puis il faiblit jusqu'à − 5 % à l'arrivée. Il tombe de plus en plus (1,8 fois plus souvent à la fin qu'au départ) |
| R16 : **Rocket Léo** part le premier | Fait. Il réagissait déjà le plus vite au signal ; en plus, il a + 12 % de vitesse sur les premiers 8 % de la course, puis il est régulier |
| R16 : **Nina Turbo** gère son énergie et rate rarement une bouée | Fait. − 3 % au départ, puis elle accélère jusqu'à + 5 % à la fin. Elle rate toujours très peu de bouées (2 %) et reste la meilleure sur les vagues (v2-06) |
| R16 : **Max Requin** serre les bouées avec des virages serrés | Fait. Il passait déjà le plus près des bouées ; maintenant, quand il doit beaucoup tourner, il fait un virage serré comme toi avec ↑ : il tourne 1,5 fois plus vite, sa planche penche plus, une gerbe part du bord, et il perd un peu de vitesse |
| R17 : 3 phrases par rival (départ, s'il gagne, s'il perd), écrites par Claude, relues par Maël plus tard | Fait. Au départ : une bulle à gauche avec la phrase de chacun, jusqu'à « Partez ! ». Au podium : le rival qui gagne dit sa phrase, et celui qui finit juste derrière toi aussi |

Les phrases (à faire relire par Maël) :

| Rival | Au départ | S'il gagne | S'il perd contre toi |
|---|---|---|---|
| Tom Tornade | « Je vais tout donner dès le début ! » | « Personne n'arrête la Tornade ! » | « J'ai tout donné trop tôt… La prochaine fois, je garde des forces. » |
| Rocket Léo | « Le premier à l'eau, ce sera moi ! » | « Parti premier, arrivé premier ! » | « Bien parti… mais tu as fini plus fort. Bravo ! » |
| Nina Turbo | « Doucement au début : le turbo, c'est pour la fin. » | « Le turbo s'est allumé au bon moment ! » | « Joli rythme, tu m'as eue ! » |
| Max Requin | « Les bouées, je les rase comme un requin. » | « Virage serré, victoire assurée ! » | « J'ai serré mes virages, mais tu as été plus fort. Bien joué ! » |

## Ce qui change dans le vol

– **Ton vol : rien.**
– **Les adversaires** courent autrement, comme prévu. Vérifié : en coupant les caractères (`CONFIG.rivaux.actif = false`), les courses 1 et 2 sont identiques à la v2-08 au centième (24 courses du robot).
– Équilibre : l'écart moyen entre le robot et le meilleur adversaire reste dans le même ordre, et le bruit du hasard est grand. Mêmes 12 graines, courses sans chute du robot : course 1 + 0,5 s (avant − 0,4 s), course 2 + 1,9 s (avant + 2,1 s). Un premier essai sur 24 graines donnait − 0,1 s (avant + 0,1 s) et + 1,1 s (avant + 1,5 s). Les vitesses de base ne changent donc pas.
– Ce qui change : le meilleur adversaire n'est plus presque toujours Nina. Selon les courses, c'est Max, Nina, Tom ou Léo.
– À savoir : sans toi, un adversaire qui ne rate rien met 65 à 67 s en course 1 ; ce sont surtout les bouées ratées et les chutes, tirées au hasard, qui font les écarts.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course 1 : regarde le ponton avant « Partez ! » | La bulle à gauche avec les 4 phrases, qui disparaît au signal |
| 2 | Au départ, regarde devant | Léo part vite devant. Tom aussi est devant au début |
| 3 | Au milieu de la course | Tom faiblit, il tombe plus souvent. Max serre les bouées : sa planche penche, une gerbe part |
| 4 | Fin de course | Nina revient fort |
| 5 | Au podium | La phrase du rival gagnant (si ce n'est pas toi) et celle du rival juste derrière toi |
| 6 | Dis-moi (et Maël) | Les caractères se voient-ils ? Les phrases vous plaisent-elles ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol du joueur | Inchangé |
| Adversaires avec caractères coupés | Identiques à la v2-08 |
| Images avec la caméra du jeu (`comparaison-v2-09.png`) | Ponton de la course 1 et podium, avant / après |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Si on « sent » les caractères en jouant : ton avis |

## Réglages

– `CONFIG.rivaux` : `actif`, `phrases`.
– Dans `CONFIG.adversaires` : `allure` (liste [part de la course, × vitesse]), `chuteFatigue` (Tom), `virageSerre` (Max), `phrases` (`depart`, `gagne`, `perd`).
