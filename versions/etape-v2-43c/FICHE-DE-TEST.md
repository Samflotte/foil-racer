# Fiche – Foil Racer, version v2-43c

Version du 15.12.2026. En bas à droite de l'accueil : **« V2-43c Classement mondial – 15.12.2026 »**. Contient la v2-42d (téléphone et tablette, sans zoom au doigt).

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Comment enregistrer les scores des personnes et faire un tableau ? Une base de données ? » | Fait : classement mondial en ligne, une petite base gratuite branchée sur ton site Vercel |
| Option A : Vercel + base gratuite, pseudo seul | Fait : seulement le pseudo, le temps, l'aile, le niveau, la météo et la date. Ni nom, ni e-mail |
| C1 : les 10 courses, carrière et course libre | Fait. La démo ne compte jamais ; une course perdue (3 vies) n'envoie rien |
| C2 : une ligne par joueur, top 10 + ta place | Fait : on garde ton meilleur temps par course |
| C3 : ailes et niveaux mélangés, affichés à côté | Fait |
| C4 : le vrai temps, avec l'icône de la météo | Fait |
| C5 : arrivée, bouton Classements, choix de la course | Fait, avec un changement : **Classements est un onglet à côté de « Démo »**, pas un 6e bouton sous Garage. Sur un téléphone en largeur, un 6e bouton sortait de l'écran (Options coupé). Les 5 grands boutons ne bougent pas |
| C6 : question la 1re fois, conseil « pas ton vrai nom », Options | Fait : la question est sous « Rejouer » (Entrée = Rejouer, on ne dit pas oui par erreur). Options → « Classement mondial » pour changer d'avis. Chaque joueur du PC a son propre choix |
| C7 : filtre de gros mots | Fait : français et anglais, avec les variantes du type « c0nnard ». « Conrad », « Hercule », « Technique »… passent |
| C8 : page pour effacer un score | Fait : foil-racer.vercel.app/admin, avec ton code secret (à régler, voir plus bas) |
| C9 : triche | Fait : temps de moins de 80 % de l'or refusé, 1 envoi toutes les 10 s par appareil. Pas de protection totale |
| C10 : sans internet | Fait : le temps attend dans la sauvegarde et part au prochain lancement connecté |
| C11 : saisons | Fait : saison 1. Si un jour le vol change, on passe à la saison 2 |
| C12 : règle « aucun appel réseau » | Changée dans CLAUDE.md : un seul appel, le classement, facultatif |
| PC, téléphone et vol inchangés | Fait : robot identique sur 6 courses (lac 1, Annecy 1, Bora Bora 1, 2 graines), image de course identique au pixel près. Seuls l'accueil (onglet) et l'écran d'arrivée (lignes du classement) changent |

## À faire sur Vercel (une seule fois)

**1. La base** (si ce n'est pas déjà fait) : les 8 étapes que je t'ai envoyées (Storage → Upstash for Redis → Free → Frankfurt → foil-racer-scores → Connect).

**2. Le code secret de la page d'effacement** :
1. Sur vercel.com, ouvre ton projet « foil-racer ».
2. Clique sur « Settings », puis à gauche sur « Environment Variables ».
3. Dans « Key », écris `ADMIN_CODE`.
4. Dans « Value », écris un code que tu inventes, d'au moins 12 caractères (garde-le pour toi, ne me l'envoie pas).
5. Clique sur « Save ».
6. Dis-moi « code réglé » : je relance le site pour qu'il le prenne.

## Le test

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Ouvre foil-racer.vercel.app (recharge la page) | « V2-43c » en bas à droite ; un onglet « Classements » à côté de « Démo » |
| 2 | Clique sur Classements | « Classement mondial », puis « Aucun temps pour l'instant » (ou « pas encore ouvert » si la base n'est pas encore créée) |
| 3 | Joue une course jusqu'à l'arrivée | Sous « Rejouer » : « Mettre mes temps dans le classement mondial » et « Ne pas les mettre », avec le conseil sur le pseudo |
| 4 | Choisis « Mettre mes temps… » | En bas de la carte : « Classement mondial : 1er sur 1 » et la liste (fais défiler la carte si besoin) |
| 5 | Accueil → Classements, ← → pour changer de course | Ton temps, ton aile, ton niveau et la météo |
| 6 | Jouer → choisis la même course | « Record mondial : … par <ton pseudo> » |
| 7 | Options | La ligne « Classement mondial » : « mes temps y vont » ou « non » |
| 8 | Sur ton téléphone | Les 5 boutons et les 2 onglets visibles en entier |
| 9 | Après le code secret : ouvre foil-racer.vercel.app/admin | Tape ton code : la liste des temps, avec « Effacer ce temps » et « Effacer le joueur » |

## Ce qui reste à savoir

– Tant que la base n'est pas créée, le jeu dit « pas encore ouvert » et garde tes temps : ils partiront tout seuls ensuite.
– Un petit tricheur malin peut encore envoyer un faux temps (le code du jeu est public) : efface-le avec la page /admin.
– Images : `apercu-classement.png` (accueil, question à l'arrivée, ta place, écran Classements), `apercu-telephone-accueil.png`, `apercu-page-effacer.png`. Ces images viennent d'essais avec une fausse base (les pseudos sont inventés).
