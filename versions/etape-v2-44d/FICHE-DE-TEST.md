# Fiche – Foil Racer, version v2-44d

Version du 16.12.2026. En bas à droite de l'accueil : **« V2-44d Ultra en Auto – 16.12.2026 »**. Contient la v2-45d (toutes les courses ouvertes) et toutes les versions d'avant. Fichiers : `index.html` (le jeu), `index-test-lac-ouvert.html` (tout ouvert + banc d'essai, touche B), ou `foil-racer-v2-44d.zip`. À ouvrir dans **Chrome**.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Ça fonctionne bien. Autant la laisser en Ultra. » + carte : « Auto essaie Ultra partout » | Fait : en Auto, tous les PC partent en Ultra |
| (carte) Retour tout seul à Beau si l'image saccade | Fait : en course, si l'image est déjà à sa finesse la plus basse et qu'il y a moins de 55 images/s pendant 2 bilans de 3 s de suite, le jeu passe en Beau et s'en souvient sur ce PC |

## Ce qui change

– **Options → Qualité de l'image → Auto** : Ultra sur tous les PC (avant : seulement sur une carte graphique puissante). Image Beau / Ultra à la caméra du jeu : `apercu-beau-ultra.png` (rides plus fines sur l'eau, vagues plus rondes, reflet du décor plus net).
– Si un PC n'arrive pas à suivre en course, il repasse en **Beau** tout seul et le garde aux lancements suivants. Pour redonner sa chance à Ultra : Options → Qualité de l'image → remets **Auto**.
– **Beau** et **Ultra** choisis à la main dans Options : imposés, sans retour automatique.
– Téléphone et tablette : rien ne change. Le vol non plus (le robot fait exactement les mêmes temps).

## Ce qu'il faut savoir sur ton PC pro

D'après ton banc, Ultra demande 3 à 4 ms de plus que Beau à ta carte graphique. Ton PC garde donc sûrement l'image un peu moins fine (85 %) pour rester fluide. La mesure de 30 s dira si c'est bon.

## Ce que tu fais (1 minute)

1. Ouvre `foil-racer-v2-44d-test.html` dans Chrome, puis appuie sur **F11**.
2. Options → Qualité de l'image : mets **Auto** (ou laisse Ultra), puis Retour.
3. Clique sur « Jouer », choisis **« Bora Bora – course 1 »**, puis Partir !
4. En course, appuie sur **I** et joue **30 secondes** sans quitter la fenêtre.
5. Prends en photo le panneau « Mesure sur 30 s : … » et envoie-la-moi.

C'est bon si la moyenne est d'au moins **58 images/s**. En Ultra, la carte graphique peut dépasser 12 ms : c'est le prix des détails, tant que les images par seconde tiennent.
