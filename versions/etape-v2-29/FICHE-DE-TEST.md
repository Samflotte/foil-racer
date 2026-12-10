# Fiche de test – Version v2-29 (seulement des sons naturels)

Version du 10.12.2026. Fichiers : `index.html` (le jeu, pour Maël) et `index-test-lac-ouvert.html` (pour tester : tout ouvert), ou `foil-racer-v2-29.zip`. À ouvrir dans **Chrome**, **avec le son allumé**. Elle contient tout ce qu'il y avait jusqu'à la v2-28.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-29 Seulement des sons naturels – 10.12.2026 »**.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Enlève tous les bips sonores » | Fait : plus de bips au compte à rebours, plus de signal de départ, plus de son de bouée passée ou ratée, plus de clics dans les menus, plus de fanfare au podium, plus de klaxon du bateau, plus de « toc » de l'aide au rythme |
| Garder le moteur du bateau | Gardé |
| Garder le départ du ponton | Gardé : les pas, l'appel du saut, la planche qui claque |
| Garder le pump | Gardé |
| Garder le sillage | Gardé : le coup de vague quand le sillage t'attrape, et le souffle quand tu le surfes |
| Garder le vent | Gardé : le souffle de la glisse, qui monte avec la vitesse |
| Garder la vague | Gardé : le ressac, le clapot, le souffle sur la vague |
| Chutes, oiseaux, applaudissements | Pas dans ta liste : **gardés pour l'instant**, dis-moi si tu veux les enlever |

Le compte à rebours « 3, 2, 1, partez » se voit toujours à l'écran, mais il ne s'entend plus. Si tu veux remettre les bips un jour : `CONFIG.son.bips = true`.

**Le jeu ne change pas** : le robot fait exactement les mêmes temps qu'en v2-28 (6 courses) ; l'image est identique (`comparaison-v2-29.png`).

## Le test (2 minutes)

| N° | Fais ceci | Tu dois entendre |
|---|---|---|
| 1 | Ouvre `index-test-lac-ouvert.html`, bouge dans les menus | Aucun clic ; seulement l'eau |
| 2 | Une course : compte à rebours puis Entrée | Aucun bip ; les pas sur le ponton, le saut, la planche qui claque |
| 3 | Passe une bouée | Aucun son de bouée |
| 4 | Le bateau arrive | Pas de klaxon ; le moteur qui approche |
| 5 | Arrivée | Les applaudissements, pas de fanfare |
