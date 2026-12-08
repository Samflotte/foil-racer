# Fiche de test – Version v2-02 (pompe parfaite)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-02.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans la v2-01 (médailles).

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-02 pompe parfaite – 08.12.2026 »**.

## Ce que tu as validé → ce qui est fait

| Ta décision | Fait ? |
|---|---|
| Idée 18 : une petite lumière quand la salve est au bon rythme | Fait. Une lumière dorée s'allume sur le nez de la planche, 0,4 s |
| Les 3 points qui brillent | Fait. Chaque coup parfait rend son point doré (les points restent cachés en Pratiquant, comme avant) |
| Q4 : un coup parfait pousse 5 % de plus | Fait |
| R6 : coup parfait = 2e ou 3e coup d'une salve, 0,30 à 0,45 s après le précédent, tous niveaux, lumière aussi en Pratiquant | Fait. Le 1er coup d'une salve et le 4e ne sont jamais parfaits. Pendant la 1re seconde après le départ (« Glisse d'abord ») non plus |
| R7 : pas de bonus pour les adversaires, mais l'écart garde sa taille pour un joueur qui pompe parfaitement | Fait. Les 4 adversaires vont 1,3 % plus vite. Si tu pompes mal, tu perds donc un peu par rapport à avant |
| R3 : temps des médailles re-réglés | Fait. Course 1 : 1:07, 1:15, 1:24 (1 s de moins). Entraînement et course 2 : pas de changement net, temps gardés |

## Ce qui change dans le vol (règle « ne jamais changer le vol sans le dire »)

– Seul changement : les coups parfaits poussent 5 % de plus. La vitesse maximale ne change pas : tu l'atteins un peu plus vite, avec un peu moins de coups (le robot : 62 → 58 coups en course 1).
– Vérifié : en coupant le bonus (`CONFIG.glisse.pompeParfaite.actif = false`) et en remettant les anciennes vitesses des adversaires, 6 courses du robot donnent **exactement** les temps de la v2-01, au centième.
– Robot qui pompe parfaitement (12 courses) : course 1 ≈ 0,8 s plus rapide ; entraînement et course 2 : pas de différence nette.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course 1, niveau Normal. Après le départ, tape 3 coups d'Espace bien réguliers, environ 3 par seconde | Les points 2 et 3 deviennent dorés et brillent ; une lumière dorée s'allume sur le nez de la planche |
| 2 | Tape 3 coups lents (une seconde d'écart) | Points verts normaux, pas de lumière |
| 3 | Tape très vite | « Trop vite », pas de lumière |
| 4 | Joue toute la course | Les adversaires sont un tout petit peu plus rapides qu'avant |
| 5 | Dis-moi | La lumière est-elle assez visible ? Trop ? Le bon rythme est-il trop facile ou trop dur à trouver ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Vol sans le bonus | Identique à la v2-01 au centième (entraînement, course 1, course 2) |
| Coups parfaits | Salve à 0,33 s : coups 2 et 3 parfaits ; coups à 0,6 s : pas parfaits |
| Images avec la caméra du jeu (`comparaison-v2-02.png`) | Avant / après au même instant : seuls la lumière et les points dorés changent |
| Médailles et sauvegarde | Comme dans la v2-01 |
| Erreurs du jeu | Aucune |
| Vu mais pas corrigé (hors sujet) | Au début de la course 1, les messages « Un gros bateau va longer… » et « Sur la vague ! » se superposent (déjà le cas avant). Je le corrige dans une prochaine version si tu veux |
| **Pas vérifié** | Le coût de la lumière sur ta carte graphique (une seule petite image, ≈ 0) |

## Réglages

– `CONFIG.glisse.pompeParfaite` : `intervalleMin` 0,30 s, `intervalleMax` 0,45 s, `bonus` 1,05, `dureeLumiere` 0,4 s, `actif` (false = plus de pompe parfaite).
– Source du rythme : salves rapides des pumpers de Coupe du monde (tes vidéos de Traunsee et Tahiti). En croisière lente, les vrais riders pompent plutôt 1 coup par seconde (`recherche/ANALYSE-POMPAGE.md`) : ce bonus récompense la salve rapide, pas la croisière.
