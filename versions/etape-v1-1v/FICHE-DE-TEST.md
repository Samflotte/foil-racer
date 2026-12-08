# Fiche de test – Version 1v (résolution auto + Plouf léger)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-etape-v1-1v.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans la 1u (jeu fluide) et dans la 1t (course 2).

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V1 bêta 1v – 08.12.2026 »**.

## Ce que tu as demandé → ce qui est fait

| Ta demande (08.12.2026, « 1v : résolution auto + Plouf léger ») | Fait ? |
|---|---|
| Image un peu moins fine si la carte graphique dépasse 11,5 ms | Fait. Elle baisse de 5 % à la fois, au plus toutes les 3 s, jusqu'à 85 % au minimum |
| 15 % au plus | Fait. Au plus bas, l'image fait 85 % de la largeur et 85 % de la hauteur |
| Image redevient nette dès qu'il y a de la marge | Fait. Elle remonte de 5 % dès que la carte graphique repasse sous 9,8 ms |
| Plouf plus léger | Fait. Les grosses gerbes (chute, plongeon) gardent 6 gouttes sur 10, et une goutte ne dépasse plus 40 points à l'écran, même tout près de la caméra |
| Le vol ne change pas | Vérifié : 9 courses du robot, chacune avec une chute volontaire à 20 s. Mêmes temps au centième pour toi et pour les adversaires |

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Lance une course 1, puis appuie sur **I** | La ligne « Finesse d'image (auto) » : 100 %, ou un peu moins si ta carte graphique est trop chargée |
| 2 | Joue sans quitter la fenêtre jusqu'à « Mesure sur 30 s » | **58 images/s ou plus** en moyenne |
| 3 | Tombe une fois (noix de coco) | Le « Plouf » a un peu moins de gouttes. Le jeu ne doit presque plus ralentir à ce moment-là |
| 4 | Envoie-moi une photo du panneau | La dernière ligne indique aussi la finesse d'image la plus basse pendant la mesure |
| 5 | Dis-moi | Est-ce que tu as vu l'image devenir floue à un moment ? |

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Résolution auto (carte graphique simulée à 12,5 ms, puis 10,5, puis 9) | 100 → 95 → 90 → 85 % ; ne bouge pas à 10,5 ms ; remonte jusqu'à 100 % à 9 ms |
| Vol et adversaires | Identiques au centième (9 courses avec une chute) |
| Images avec la caméra du jeu (`comparaison-1v.png`) | En vol : identiques. Au « Plouf » : un peu moins de gouttes |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Le gain réel sur ta carte graphique. Seule ta mesure le dira |

## Réglages

– `CONFIG.resolutionAuto` : `actif` (mettre false pour l'arrêter), `gpuMax` 11,5 ms, `gpuRemonte` 9,8 ms, `finesseMin` 0,85, `pas` 0,05, `attente` 3 s.
– `CONFIG.plouf` : `grossesGerbes` 0,6 (1 = autant de gouttes qu'avant), `tailleMaxPx` 40.
– Sur un PC où Chrome ne mesure pas la carte graphique, la résolution auto se règle sur les images ratées.
