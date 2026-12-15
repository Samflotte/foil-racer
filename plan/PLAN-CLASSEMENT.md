# Plan : classement en ligne de Foil Racer (v2-43)

**15.12.2026 : Sam « ok pour tes recos » (C1-C13). v2-43a, b et c livrées le même jour.** Seul écart : C5, le bouton « Classements » est un onglet à côté de « Démo » (un 6e bouton sous Garage sortait de l'écran d'un téléphone en largeur).

Demande de Sam du 15.12.2026 : « comment enregistrer les scores des personnes et faire un tableau ? une base de données ? ». Option A choisie (« oui ») : tableau sur Vercel avec une petite base gratuite (Upstash Redis), pseudo seul.

## 1. Le principe en 4 lignes

– Aujourd'hui, les records restent dans le navigateur de chaque joueur (`save.records`). Personne ne voit ceux des autres.
– À l'arrivée, le jeu envoie ton temps à une petite « boîte aux lettres » sur le site du jeu (`foil-racer.vercel.app/api/scores`).
– Cette boîte range les temps dans une base gratuite (Upstash Redis, branchée à Vercel) et renvoie le classement.
– Si internet ne marche pas, le jeu fonctionne comme avant : seul le classement manque.

## 2. Ce que ça coûte (vérifié le 15.12.2026)

| Service | Gratuit jusqu'à | Notre besoin estimé |
|---|---|---|
| Vercel Hobby (déjà ton compte) | 1 000 000 appels de fonction par mois | ≈ 2 appels par course jouée |
| Upstash Redis Free | 500 000 commandes par mois, 250 Mo, 1 base, sans carte bancaire | ≈ 6 commandes par course : plus de 50 000 courses par mois |

Si une limite était dépassée, le classement s'arrêterait jusqu'au mois suivant : le jeu, lui, continue. Aucun paiement possible tant que tu n'entres pas de carte bancaire.
Sources : [vercel.com/docs/plans/hobby](https://vercel.com/docs/plans/hobby), [upstash.com/pricing/redis](https://upstash.com/pricing/redis), [vercel.com/docs/redis](https://vercel.com/docs/redis) (Vercel KV n'existe plus, remplacé par Upstash).

## 3. Les versions

| Version | Contenu | Qui |
|---|---|---|
| v2-43a | La boîte aux lettres (`api/scores.js`, sans npm, sans aucun secret dans le dépôt) + `.vercelignore` qui la laisse publier + essais avec une fausse base | Moi |
| — | Activer la base sur Vercel (§ 5, environ 7 clics) | Toi |
| v2-43b | Dans le jeu : envoi du temps à l'arrivée, ta place sur l'écran d'arrivée, écran « Classements », réglage dans Options | Moi |
| v2-43c | Effacer un score (gros mot, triche) : petite page protégée par un code | Moi + toi (le code) |

Le vol, le PC et le tactile ne changent pas : contrôle avec le robot et les images avant/après, comme d'habitude.

## 4. Questions (toutes en une fois, avec mes recos)

| # | Question | Ma reco | Autre choix |
|---|---|---|---|
| C1 | Quelles courses ? | Les 10 : entraînement, Lac 1-3, Annecy 1-3, Bora Bora 1-3. Carrière et course libre comptent. La démo jamais. Course abandonnée ou 3 vies perdues : rien n'est envoyé | Seulement les 9 courses (sans l'entraînement) |
| C2 | Combien de lignes ? | Une ligne par joueur et par course (son meilleur temps). On voit le top 10, plus ta place si tu es plus loin (« Toi : 37e sur 120 ») | Top 20, ou tous les temps |
| C3 | Ailes et niveaux mélangés ? | Un seul classement par course ; l'aile et le niveau s'affichent à côté du temps (les ailes se gagnent au garage, c'est la récompense) | Un classement par aile (4 × 10 tableaux, plus vide) |
| C4 | Météo (en course libre elle est tirée au hasard ; calme ≈ 3 % plus lent) | Le temps réel, avec la petite icône météo à côté | Ne compter que les courses jouées avec la météo de la carrière |
| C5 | Où voir le classement ? | 1) écran d'arrivée : « 12e au classement mondial » + le top 5 ; 2) bouton « Classements » sur l'accueil (sous Garage), avec les 10 courses ; 3) choix de la course : le meilleur temps mondial | Seulement le bouton de l'accueil |
| C6 | Pseudo et accord | Le pseudo du profil (déjà tapé au clavier ou au téléphone). La 1re fois, une question : « Mettre tes temps dans le classement mondial ? Ton pseudo sera visible de tous, n'utilise pas ton vrai nom. Oui / Non ». Modifiable dans Options. Pas de nom, pas d'e-mail, pas d'âge | Envoi automatique sans question |
| C7 | Gros mots | Liste de mots interdits (français + anglais, avec les variantes du type « c0n ») : le pseudo est refusé et le jeu dit « Choisis un autre pseudo ». Plus la page d'effacement de la v2-43c | Seulement l'effacement à la main |
| C8 | Effacer un score | Petite page `foil-racer.vercel.app/admin` : tu tapes ton code secret, tu vois les temps, tu cliques « Effacer ». Le code est rangé dans Vercel, jamais dans le dépôt (il est public) | Effacer toi-même dans l'onglet Storage de Vercel (plus technique) |
| C9 | Triche | Contrôles simples : temps de moins de 80 % du temps de l'or refusé, au plus 1 envoi toutes les 10 s par appareil, pseudo de 2 à 16 caractères. Pas de protection totale : le code du jeu est public, un tricheur malin peut envoyer un faux temps, tu l'effaces | Rejouer la course sur le serveur pour la vérifier : très gros travail, je le déconseille |
| C10 | Sans internet, ou fichier envoyé par mail et ouvert d'un double-clic | Le jeu marche comme avant. Le fichier ouvert d'un double-clic envoie aussi au site s'il y a internet. Sans connexion, ton meilleur temps attend et part au prochain lancement connecté | Ne rien envoyer hors du site Vercel |
| C11 | Remise à zéro | Si un jour tu changes le vol (comme les remises à zéro des records), on ouvre une nouvelle « saison » : l'ancien classement est gardé à part, pas mélangé | Jamais de remise à zéro |
| C12 | Règle « aucun appel réseau » de CLAUDE.md § 8 | La changer en : « un seul appel réseau, le classement, facultatif ; le jeu marche entièrement sans » | — (sans ce changement, pas de classement) |
| C13 | Enchaînement | Je fais la v2-43a dès ton OK, je te donne les étapes Vercel, puis la b et la c sans attendre ton OK entre chaque (comme le plan V2) | Attendre ton OK entre chaque version |

## 5. Ce que tu feras sur Vercel (quand je te le dirai, après la v2-43a)

Les noms des boutons peuvent varier un peu : si tu ne trouves pas, envoie-moi une capture.

1. Va sur vercel.com et connecte-toi.
2. Clique sur ton projet « foil-racer ».
3. En haut, clique sur l'onglet « Storage ».
4. Clique sur « Create Database » (ou « Connect Database »).
5. Choisis « Upstash for Redis », puis « Continue ».
6. Choisis le plan « Free », la région « Frankfurt » (Europe), le nom « foil-racer-scores », puis « Create ».
7. À la question du projet, choisis « foil-racer », laisse les cases cochées, puis « Connect ».
8. Écris-moi « base créée ».

Pour la v2-43c (C8), une étape de plus : Settings → Environment Variables → nom `ADMIN_CODE`, valeur = un code que tu inventes (au moins 12 caractères, ne me le donne pas) → Save.

## 6. Données personnelles (à lire, pas un avis juridique)

– Ce qui est gardé : le pseudo, le temps, la course, l'aile, le niveau, la météo, la date, et un numéro tiré au hasard par appareil (pour garder une seule ligne par joueur). Rien d'autre : ni nom, ni e-mail, ni adresse IP gardée (elle sert seulement quelques secondes à bloquer les envois trop rapides).
– La base sera en Europe (Francfort). Vercel garde ses journaux techniques 1 heure sur le plan gratuit.
– Droit suisse (nLPD, ton site est géré depuis Genève) et français (RGPD, joueurs en France) : un pseudo n'est une donnée personnelle que s'il permet de reconnaître l'enfant, d'où le conseil « n'utilise pas ton vrai nom » et le bouton Non (C6). À vérifier si le jeu devient public à grande échelle.

## 7. Risques

– Le classement rend le dépôt public plus intéressant pour les tricheurs : réponse C9 + effacement C8.
– Un enfant peut taper un pseudo blessant qui passe le filtre : effacement C8.
– Si Upstash change son offre gratuite, le classement peut s'arrêter : le jeu continue.
