# Fiche – Foil Racer, version finale (V2)

Version du 11.12.2026. Fichiers : `index.html` (le jeu de Maël), `index-test-lac-ouvert.html` (tout est ouvert, pour tester et mesurer) ou `foil-racer-v2-finale.zip`. À ouvrir dans **Chrome**.

En bas à droite de l'écran d'accueil : **« V2 version finale – 11.12.2026 »**.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Faire la version finale | Fait : c'est la v2-40 (accueil peint, logo, visages, bateaux), avec le numéro « version finale ». Rien d'autre n'a changé dans le jeu |
| Ranger les versions | Fait : `versions/` ne garde que la version finale ; la v2-40 et toutes les autres sont dans `versions/archives/` |
| PLAN.md et GitHub | Fait : PLAN.md à jour ; sur GitHub, `main` = version finale (dossier `versions/etape-v2-finale`) |

**Le jeu ne change pas** par rapport à la v2-40 : le robot fait exactement les mêmes temps sur 6 courses (lac, Annecy, Bora Bora).

## ⚠ Pas encore mesurée sur ton PC

La fluidité de cette version n'a pas été mesurée sur ton PC. La dernière mesure date de la v2-29 : au lac, 59,7 images/s et carte graphique 12,1 ms (raté de 0,1 ms). Le lac a été allégé juste après (v2-30), mais ce n'est pas mesuré. Les versions suivantes ne coûtent pas plus cher d'après mes essais (même nombre de dessins), mais seul ton PC peut le dire.

## Ce que contient le jeu

– **3 lieux** : lac de montagne (Coupe du club), port d'Annecy (Coupe d'Europe), lagon de Bora Bora (Coupe du monde), 3 courses chacun, plus l'entraînement.
– **Carrière** (top 3 au général = la coupe suivante s'ouvre) et **course libre** (bouton « Jouer »).
– **Garage** : étoiles gagnées avec les médailles, 3 ailes, planches et tenues.
– **4 rivaux** à caractère, médailles, pompe parfaite, aspiration, virage serré, vagues à attraper, sillage des bateaux.
– **Options** : 3 volumes, difficulté, 6 touches modifiables, effacer la sauvegarde.
– Météo et soleil qui changent selon la course, drone au départ, ralenti à l'arrivée, podium en 3D.
– Sons naturels seulement (pas de musique, pas de bips).

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index.html` | La page d'accueil peinte, les 5 boutons, l'icône ronde dans l'onglet |
| 2 | « Mon personnage » : tape un pseudo, Valider | « Salut (pseudo) ! » en haut à droite |
| 3 | « Jouer » → Entraînement → Partir ! | Le lac, le ponton, le compte à rebours |
| 4 | Finis l'entraînement | Le podium, puis « Carrière » s'ouvre à l'accueil |
| 5 | Options → Volume, Difficulté, Touches | Tout se change ; Échap revient |
| 6 | Ferme Chrome, rouvre le fichier | Ton pseudo et tes courses sont gardés |

## La mesure de 30 s, si tu veux (3 × 1 minute)

1. Ouvre `index-test-lac-ouvert.html` dans Chrome, **en plein écran (touche F11)**.
2. Clique sur « Jouer », choisis la course **« Lac – course 1 »** (← → pour changer), puis Partir !
3. Pars du ponton et joue normalement. Après quelques secondes, appuie sur **I** : la mesure commence.
4. Continue de jouer **30 secondes sans quitter la fenêtre**.
5. Quand le panneau affiche « Mesure sur 30 s : … », **prends une photo de l'écran** et envoie-la-moi.
6. Recommence les étapes 2 à 5 avec **« Annecy – course 1 »**, puis **« Bora Bora – course 1 »**.

C'est bon si la moyenne est d'au moins **58 images/s** et la carte graphique d'au plus **12 ms**.

## Retour en arrière possible

`CONFIG.accueilPeint.actif = false` remet l'ancien accueil ; `CONFIG.visagesJolis.actif = false` et `CONFIG.bateauxRealistes.formes / passagers = false` remettent les anciens dessins. Toutes les anciennes versions sont dans `versions/archives/`.
