# Fiche de test – Version v2-06 (pump to wave : vagues prenables)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-06.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-05.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-06 pump to wave – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 6 : les vagues de houle qu'on peut prendre se voient mieux (ligne plus foncée, crête qui brille) | Fait. Sur une grosse vague de la série, près de toi (jusqu'à 140 m) : creux plus foncés, crêtes plus claires. Les petites vagues ne changent pas |
| Idée 6 : on peut passer d'une vague à la suivante sans pomper | Fait. Dans la face d'une vague prenable, dans son sens, tu freines 2,5 fois moins et tes jambes se reposent au bout de 0,6 s sans pomper (1,5 s sur une petite vague) |
| R11 : une vague prenable toutes les 6 à 8 s, 2-3 coups de pompe pour passer à la suivante | Fait, à peu près : la houle arrive par séries de 4 vagues, la moitié de chaque série est prenable. Selon ta direction, il en passe une toutes les 5 à 7 s. Message « Pump to wave : 2 vagues enchaînées ! » quand tu en attrapes une moins de 4 s après la précédente |
| R11 : la houle ne fait toujours qu'accélérer | Oui : rien ne freine en plus. Remonter une vague ne coûte toujours rien |
| R12 : les adversaires le font aussi, moins bien que toi s'ils ne sont pas doués, Nina Turbo le mieux | Fait. Sur une vague prenable, ils vont plus vite : Nina + 6 %, Max + 3,6 %, Léo + 3 %, Tom + 2,4 % |
| R3 : temps des médailles réglés à nouveau quand le vol change | Fait : courses 1 et 2, 1 s de moins (voir plus bas) |

## Ce qui change dans le vol

– **Le vol change**, mais seulement sur les grosses vagues de houle, dans leur sens. Ailleurs, rien ne change.
– Vérifié : en coupant les vagues prenables (`CONFIG.houlePrenable.actif = false`), le jeu fait exactement la même course que la v2-05, au centième (36 courses du robot sur 36, et 12 sur 12 avec une chute à 20 s).
– Le robot, qui ne cherche pas les vagues, va ≈ 0,9 s plus vite (course 1 : 65,4 s au lieu de 66,4 s). Toi, si tu enchaînes les vagues, tu peux gagner plus.
– Pour garder la course aussi serrée : adversaires + 0,8 % (Tom 19,75, Léo 18,45, Nina 18,66, Max 18,05) et course 2 + 4,5 % au lieu de + 3 %. Écart moyen du robot avec le meilleur adversaire sur 24 courses : course 1 − 0,3 s (avant − 0,4 s), course 2 + 1,6 s (avant + 1,2 s).
– Nouveaux temps des médailles (or / argent / bronze) : course 1 **1:06 / 1:14 / 1:23** (avant 1:07 / 1:15 / 1:24) ; course 2 **1:14 / 1:23 / 1:33** (avant 1:15 / 1:24 / 1:34) ; entraînement inchangé (44 / 49 / 55 s). Les records et médailles seront remis à zéro une seule fois, à la fin de la v2-07 (R3).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course 1, après la bouée 1 : regarde l'eau devant toi | Par moments, des vagues plus marquées : creux foncés, crêtes claires. Ce sont les vagues prenables |
| 2 | Quand tu arrives dessus, dans leur sens, arrête de pomper | « Vague prenable ! Arrête de pomper, elle te porte », puis « Vague prenable : tes jambes se reposent ». La vitesse baisse beaucoup moins |
| 3 | Quand elle te lâche, donne 2 ou 3 coups de pompe vers la vague suivante | « Pump to wave : 2 vagues enchaînées ! » |
| 4 | Regarde Nina Turbo sur les vagues | Elle en profite le plus |
| 5 | Dis-moi | Les vagues prenables se voient-elles assez ? Trop ? Enchaîner vaut-il le coup ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol avec les vagues prenables coupées | Identique à la v2-05 au centième (entraînement, course 1, course 2, avec et sans chute) |
| Temps du robot et écart avec les adversaires | Voir plus haut (24 courses par course) |
| Images avec la caméra du jeu (`comparaison-v2-06.png`) | Même instant de la course 1 (1:02), dessin coupé puis dessin actif : creux plus foncés et crêtes plus claires devant le coureur |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | La fluidité sur ton PC : le dessin ajoute un petit calcul à l'eau près de toi. Pas de mesure de 30 s demandée pour cette version (R5), mais dis-moi si ça saccade |
| **Défaut déjà connu, pas corrigé** | Deux messages peuvent encore se superposer (par exemple « Dernière ligne droite… » et « Vague prenable ! »), comme « Sur la vague ! » avant |

## Réglages

– `CONFIG.houlePrenable` : `actif`, `seuil` 0,6 (une vague est prenable si elle fait au moins 60 % de la plus grosse de la série), `alignement` 0,5 (au plus 60° d'écart avec le sens de la vague), `freinage` 0,4 (freinage × 0,4 sur la vague), `repos` 0,6 s, `enchainement` 4 s, `bonusAdversaires` 0,06, `dessin` (true = vagues mises en valeur).
– Talent de chaque adversaire sur les vagues : `vagues` dans `CONFIG.adversaires` (Tom 0,4, Léo 0,5, Nina 1,0, Max 0,6).
– Source : Naish, « Mastering SUP Foiling – Progression IV : Bump Connection » (https://www.naish.com/blogs/blog/mastering-sup-foiling-progression-iv-bump-connection) : relier les bosses de houle, en pompant pour passer de l'une à la suivante puis en se laissant porter. Les chiffres (0,4, 0,6 s, 6 %) sont des choix de jeu.
