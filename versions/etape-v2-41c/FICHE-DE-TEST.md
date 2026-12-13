# Fiche – Foil Racer, version v2-41c

Version du 13.12.2026. Fichiers : `index.html` (le jeu de Maël), `index-test-lac-ouvert.html` (tout est ouvert, pour tester et mesurer) ou `foil-racer-v2-41c.zip`. À ouvrir dans **Chrome**. C'est aussi la version mise en ligne sur Vercel.

En bas à droite de l'écran d'accueil : **« V2-41c Démo en 5 étapes – 12.12.2026 »**.

## Tes demandes → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Enlever le cadre en haut à droite (« Salut… », étoiles) | Fait |
| Enlever les aides de touches en bas à droite | Fait (il reste le petit numéro de version) |
| Un onglet « Démo » au-dessus de « Jouer » | Fait |
| La démo : une touche après l'autre, l'effet sur le pumper | Fait, en 5 étapes : 1 Entrée (il saute du ponton), 2 Espace (il pompe), 3 ↑ puis ↓ (la planche monte puis descend), 4 ← puis → (virages), 5 Ctrl (saut). La touche est montrée en gros pendant le geste |
| Ne rien superposer, simple et clair | Fait : le pumper est seul (pas d'adversaires, de bouées ni d'obstacles), eau calme, caméra de côté, rien d'autre à l'écran |
| Bouger un peu le bras du pumper de l'accueil | Fait : l'avant-bras est relevé, plié au coude |
| Enlever le choix de la peau | Fait : chacun garde la peau déjà choisie |
| Un score propre à chaque joueur | Fait : un profil par joueur sur le PC (ligne « Joueur » de Mon personnage). Ta progression actuelle reste au joueur déjà enregistré |

**Les courses ne changent pas** : le robot fait exactement les mêmes temps sur 6 courses (lac, Annecy, Bora Bora). La démo ne compte jamais : pas de record, pas de médaille, pas d'étoile.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre `index.html` | L'accueil sans cadre en haut à droite, sans aides en bas, l'onglet « Démo » au-dessus de « Jouer » |
| 2 | ↑ puis Entrée (Démo) | Les 5 étapes, une grosse touche à la fois, puis le retour à l'accueil (environ 22 s). Entrée ou Échap revient plus tôt |
| 3 | « Mon personnage » | Plus de ligne « Peau » ; en haut, la ligne « Joueur » avec ton pseudo |
| 4 | ↑ (ligne Joueur), puis → | « ➕ Nouveau joueur » : tape un autre pseudo, Valider. Le Garage montre 0 étoile pour lui |
| 5 | Reviens dans Mon personnage, ligne Joueur, ← | Ton joueur revient avec ses étoiles |
| 6 | Ferme Chrome, rouvre le fichier | Le dernier joueur choisi est là ; l'autre est toujours dans la liste |

À savoir : les volumes, le son coupé et les touches sont les mêmes pour tous les joueurs. « Effacer la sauvegarde » (Options) n'efface que le joueur en cours.

## Retour en arrière possible

`CONFIG.demo.actif = false` enlève la démo ; `CONFIG.demo.cameraCote = false` garde la caméra de derrière ; `CONFIG.accueilPeint.badge = true` et `aidesTouches = true` remettent le cadre et les aides ; `CONFIG.choixPerso.choixPeau = true` remet la peau ; `CONFIG.choixPerso.profils = false` revient à un seul joueur. L'image d'accueil d'avant est dans `versions/archives/etape-v2-finale/`.
