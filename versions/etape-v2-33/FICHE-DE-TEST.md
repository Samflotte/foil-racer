# Fiche de test – Version v2-33 (touches modifiables)

Version du 10.12.2026. Fichiers : `index.html`, `index-test-lac-ouvert.html`, ou `foil-racer-v2-33.zip`. À ouvrir dans **Chrome**. Elle contient tout jusqu'à la v2-32.

En bas de l'écran d'accueil : **« V2 v2-33 Touches modifiables – 10.12.2026 »**.

## Ta demande → ce qui est fait

| Ta demande (avec mes recos) | Fait ? |
|---|---|
| Changer les touches | Fait : Options → ⌨️ Touches, 6 actions (pomper, gauche, droite, pied arrière, pied avant, sauter) |
| Une touche par action, une touche déjà prise est échangée | Fait : le message dit l'échange (ex. « Sauter : S. Pomper prend Ctrl ») |
| Bouton « Touches d'origine » | Fait |
| Entrée, Échap et les flèches des menus restent fixes | Fait : Entrée, Échap, P, M, I et C sont refusées pour une action ; dans les menus et la pause, les flèches marchent toujours |
| Les textes du jeu suivent | Fait : aide de l'accueil, panneau des commandes de l'entraînement, astuces (« Ctrl pour sauter » devient « S pour sauter »), « Trop haut » |

**Le jeu ne change pas** avec les touches d'origine : le robot fait exactement les mêmes temps qu'en v2-32.

## Image

`ecran-touches.png` : à gauche, on attend la nouvelle touche ; à droite, pomper sur Ctrl, gauche sur Q, sauter sur S.

## Le test (2 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Accueil → Options → Touches → Pomper → Entrée, puis tape **S** | Pomper : S |
| 2 | Sauter → Entrée, puis tape **S** | Sauter prend S, Pomper prend Ctrl (échange) |
| 3 | Lance l'entraînement | Le panneau en bas à gauche montre tes touches ; S saute, Ctrl pompe |
| 4 | Options → Touches → « Touches d'origine » | Tout revient : Espace, ← → ↑ ↓, Ctrl |
| 5 | Ferme et rouvre le jeu | Tes touches sont gardées |
