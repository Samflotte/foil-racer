# Plan V2 – Foil Racer passe au niveau supérieur

Plan proposé le 07.12.2026. **Statut : VALIDÉ par Sam le 07.12.2026 à 21:02 (heure de Genève), « OK pour toutes tes recos » (Q1 à Q16).** Première étape : test de la 1t + mesure de 30 s (Q1), puis v2-01. **Suivi :** 1t testée, 1u et 1v livrées et mesurées (59,9 i/s, critère OK) ; v2-01 médailles livrée le 08.12.2026. Questions restantes R1-R33 (`QUESTIONS-V2-SUITE.md`) validées le 08.12.2026 à 13:51 : les versions s'enchaînent sans attendre d'OK. v2-02 pompe parfaite, v2-03 aspiration et v2-04 éclaboussures (mesure attendue) et v2-05 virage serré (touche ↑ à confirmer), v2-06 pump to wave, v2-07 météo, v2-08 choix de l'aile, v2-09 rivaux, v2-10 course 3, v2-11 championnat, v2-12 carrière, v2-13 garage, v2-14 reflets et v2-15 coraux et poissons (mesures attendues), v2-16 coucher de soleil, v2-17 spectateurs et v2-18 drone au départ (mesures attendues), v2-19 ralenti, v2-21a lac de montagne (le lieu, mesure attendue), v2-21b bateau de ski nautique livrées le 08.12.2026 ; v2-21c courses du lac (bois flotté, cygnes, canards) et v2-21d Championnat d'Europe (top 3 ouvre l'île suivante, Q9) livrées le 09.12.2026 : le lac est fini. Mesure du lac ratée (13,1 ms) → arrêt R1 : v2-21e lac plus léger + banc d'essai (touche B) livrée le 09.12.2026, v2-21f glisse plus courte (demande de Sam du 09.12) livrée le 09.12.2026 ; mesure du lac OK (10,8 ms), lagon raté (13,3 ms) → v2-21g lagon plus léger livrée le 09.12.2026 ; v2-21h pump un peu plus doux livrée le 09.12.2026 ; le 09.12 Sam a changé le port (Annecy) et l'ordre de la carrière (lac – Coupe du club, Annecy – Coupe d'Europe, Bora Bora – Coupe du monde), voir `PLAN.md` ; v2-22a vague du bateau plus près, v2-22b Annecy le lieu, v2-22c courses d'Annecy et v2-22d carrière dans le nouvel ordre livrées le 09.12.2026 ; v2-20 faite d'après les 2 films de Sam du 09.12.2026 : v2-20a geste de pompe et v2-20b sillage du bateau, livrées ensemble le 09.12.2026 (v2-20b) ; la musique par lieu (v2-23) abandonnée par Sam (« oublie la musique ») ; v2-24c petits défauts corrigés livrée le 09.12.2026 ; v2-25b qualité de l'image (coureurs reflétés, caustiques fines) livrée le 10.12.2026, mesure OK (58,8 i/s, 11,4 ms) ; v2-26a soleil qui descend à Bora Bora livrée le 10.12.2026 ; v2-27 musique enlevée et bruitages (ponton, pompes, vagues, oiseaux, bateaux, chutes) livrée le 10.12.2026 ; v2-28 nuances du soleil à Bora Bora (crépuscule en course 3) livrée le 10.12.2026 ; v2-29 plus aucun bip, seulement des sons naturels, livrée le 10.12.2026 ; v2-30 lac plus léger livrée le 10.12.2026 ; v2-31 Options et volumes livrée le 10.12.2026 ; v2-32 difficulté dans les Options livrée le 10.12.2026 ; v2-33 touches modifiables livrée le 10.12.2026 ; v2-34 personnages réalistes livrée le 10.12.2026 ; v2-35 bateaux réalistes livrée le 10.12.2026 ; v2-36 noix tortues raies réalistes livrée le 10.12.2026 ; v2-37 oiseaux et bois flotté réalistes livrée le 10.12.2026 ; v2-40 accueil peint, logo, visages et bateaux plus jolis livrée le 10.12.2026 ; v2-finale version finale livrée le 11.12.2026 ; v2-41c démo, profils, accueil livrée le 13.12.2026.

Point de départ : la dernière version livrée est la **1t** (course 2). Sam ne l'a pas encore testée, ne sait pas encore si elle s'ouvre bien chez lui, et la mesure de 30 s n'est pas refaite.

## 1. En bref

– Sam a gardé 17 idées le 07.12.2026 : 1, 2, 3, 6, 8, 9, 10, 12, 13, 15, 16, 18, 19, 20, 21, 22, 23. Refusées : 4, 5, 7, 11, 14, 17.
– Je les découpe en **22 versions**, avec un seul sujet par version, plus une étape « avant de commencer » sans code.
– 4 blocs dans cet ordre : **A. Petits plaisirs**, **B. Technique de glisse**, **C. Carrière au lagon**, **D. Beauté**, puis **E. Les 2 nouvelles îles** à la fin.
– Je change un point de l'ordre qu'on m'avait suggéré : la beauté (eau, coucher de soleil, caméra, gestes) passe **avant** les nouvelles îles. Sinon il faudrait refaire la belle eau 3 fois, une par île.
– Le gros morceau, ce sont les 2 nouvelles îles. Chacune demande à peu près autant de travail que tout le lagon (étape 2 : une dizaine de versions). Je les compte à 3 versions chacune, mais ça peut glisser.

## 2. Le risque n° 1 : la carte graphique

– Dernière vraie mesure : version 2b2, le 30.11.2026 : **11,5 ms par image** sur une limite de 12 ms. Il restait donc **0,5 ms**.
– Depuis, on a ajouté beaucoup de choses à dessiner sans jamais remesurer : cocotiers, hôtel, 5 vrais personnages, bateau, vagues à mousse, pontons de course, podium. **On ne sait pas s'il reste de la marge. Il se peut qu'on soit déjà au-dessus.**
– Donc : pas de nouvel effet visuel tant que la mesure de 30 s de la 1t n'est pas faite.
– Si la 1t dépasse 12 ms, je fais d'abord une version d'économies (`v2-00`) : image un tout petit peu moins fine, moins de détails loin. On vérifie que ça ne se voit pas, avec la caméra du jeu.
– Les chiffres de coût ci-dessous sont **mes estimations**. Seule ta mesure dans Chrome fait foi. Chaque version qui coûte quelque chose sera mesurée.

## 3. Avant de commencer (sans code)

| N° | Quoi | Qui | Durée |
|---|---|---|---|
| P1 | Ouvrir la 1t dans Chrome (fichiers `telechargement/foil-racer-1t.html` ou `.zip`), vérifier « V1 bêta 1t – 06.12.2026 » en bas de l'accueil | Sam | 2 min |
| P2 | Mesure de 30 s (touche I, dans Chrome, sans quitter la fenêtre) pendant une course 1 | Sam | 1 min |
| P3 | Faire jouer Maël 15 min et noter ce qu'il dit (ce qu'il aime, ce qui l'énerve) | Sam + Maël | 15 min |
| P4 | Dépôt GitHub privé `foil-racer` sous ton compte Samflotte (je le crée et j'y range tout, tu cliques seulement sur « Connect GitHub ») | Sam + Claude | 5 min pour toi |

Pourquoi GitHub avant la carrière : la carrière touche à tout le jeu. Avec GitHub, chaque version est gardée avec ce qui a changé, et on peut revenir en arrière ligne par ligne. Aujourd'hui, la seule sauvegarde, c'est le dossier du projet.

## 4. Les versions, dans l'ordre conseillé

Légende du coût : **0** = rien de plus à dessiner. Les ms sont ajoutées au temps de la carte graphique par image, avec la caméra de course.

### Bloc A – Petits plaisirs

| Version | Sujet (n°) | Ce que tu verras | Coût carte graphique | Ce qui change dans le vol |
|---|---|---|---|---|
| v2-01 | Médailles bronze, argent, or (12) | 3 temps à battre affichés avant le départ ; médaille au podium ; médailles gardées dans la sauvegarde | 0 | Rien |
| v2-02 | Pompe parfaite (18) | Une petite lumière sur la planche et les 3 points qui brillent quand la salve est au bon rythme | ≈ 0,05 ms | Avec la reco Q4 : un coup parfait pousse 5 % de plus. Adversaires remis à niveau |
| v2-03 | Aspiration (19) | Fines traînées et mot « Aspiration » quand tu es juste derrière un coureur | 0 | Avec la reco Q5 : jusqu'à + 4 % de vitesse max, de 2 à 8 m derrière quelqu'un, en ligne. Les adversaires aussi |
| v2-04 | Éclaboussures, sillage du mât, écume (22) | Gerbe à chaque contact avec l'eau, petit V derrière le mât, écume aux chutes et aux départs | ≈ 0,3 à 0,8 ms (5 coureurs) | Rien |

### Bloc B – Technique de glisse

| Version | Sujet (n°) | Ce que tu verras | Coût carte graphique | Ce qui change dans le vol |
|---|---|---|---|---|
| v2-05 | Virage large ou serré (20) | Un virage large garde la vitesse ; un virage serré fait gagner de la distance mais coûte de la vitesse et de l'énergie | 0 | Oui : perte de vitesse et d'énergie selon le rayon du virage. Temps des courses et adversaires réajustés |
| v2-06 | Pump to wave (6) | Les vagues de houle qu'on peut prendre se voient mieux (ligne plus foncée, crête qui brille) ; on peut passer d'une vague à la suivante sans pomper | ≈ 0,1 à 0,2 ms | Oui : plus de vagues prenables, enchaînement possible, jambes qui se reposent. La houle ne fait toujours **qu'accélérer** (ta règle du 01.12) |
| v2-07 | Météo (15) | 3 temps : calme (eau lisse), houle (plus de vagues), vent (petites rides sur l'eau, drapeaux) | ≈ 0,1 à 0,3 ms | Oui : calme = presque pas de houle, il faut pomper ; houle = plus de vagues. Vent : voir Q7 |

### Bloc C – Carrière au lagon

| Version | Sujet (n°) | Ce que tu verras | Coût carte graphique | Ce qui change dans le vol |
|---|---|---|---|---|
| v2-08 | Choix de l'aile avant la course (21) | Un écran avant le départ avec les ailes, leurs chiffres et leur caractère (remplace la touche A au ponton) | 0 | Rien de nouveau (les 2 ailes existent déjà) |
| v2-09 | Rivaux à caractère (3) | Tom Tornade attaque puis faiblit, Nina Turbo gère son énergie, Max Requin coupe les virages, Rocket Léo reste régulier ; une phrase de chacun au départ et au podium | 0 | Vol du joueur : rien. Adversaires : nouvelle façon de courir, courses rééquilibrées |
| v2-10 | Course 3 du lagon | Un 3e tracé au lagon, pour avoir 3 courses par île | 0 (comme la course 2) | Rien |
| v2-11 | Championnat de 3 courses à points (13) | Courses 1, 2, 3 enchaînées, points après chaque course, classement général, coupe à la fin | 0 | Rien |
| v2-12 | Carrière sur 3 îles (1) – le cadre | Carte des 3 îles, lagon jouable, lac et port « bientôt » ; gagner le championnat du lagon ouvre le lac | 0 | Rien |
| v2-13 | Garage (2) | Ailes, planches et tenues à débloquer avec les médailles ; 2 nouvelles ailes (voir Q10) | ≈ 0 à 0,05 ms | Oui, mais seulement si tu choisis une nouvelle aile : chaque aile a son vol, tiré de vraies ailes (`recherche/AILES.md`) |

### Bloc D – Beauté

| Version | Sujet (n°) | Ce que tu verras | Coût carte graphique | Ce qui change dans le vol |
|---|---|---|---|---|
| v2-14 | Belle eau 1 : reflets et eau claire sur le sable (9) | L'île, l'hôtel et les cocotiers qui se reflètent ; sable bien visible sous l'eau peu profonde | ≈ 0,3 à 0,6 ms en « Beau » (reflet simplifié) ; vrai reflet seulement en « Ultra » | Rien |
| v2-15 | Belle eau 2 : coraux et poissons (9) | Patates de corail et bancs de poissons multicolores sous la planche | ≈ 0,3 à 0,6 ms | Rien (décor seulement, on ne les touche pas) |
| v2-16 | Coucher de soleil (16) | Une course au soleil couchant : ciel orange, reflets dorés, ombres longues | ≈ 0 à 0,1 ms | Rien |
| v2-17 | Spectateurs et drapeaux (23) | Du public sur le ponton de l'hôtel qui bouge et applaudit, des drapeaux qui flottent | ≈ 0,2 à 0,5 ms quand le ponton est à l'écran | Rien |
| v2-18 | Caméra télé 1 : vues de drone au départ (8) | 3 ou 4 s de vue de drone qui survole la ligne avant « 3, 2, 1 » ; Entrée pour passer | Pendant ces 4 s seulement : ≈ + 0,5 à 1,5 ms (on voit plus loin) | Rien |
| v2-19 | Caméra télé 2 : rediffusion au ralenti (8) | L'arrivée revue au ralenti sous 2 angles avant le podium ; Entrée pour passer | Comme une course | Rien |
| v2-20 | Gestes filmés (10) | Pompe, chute et célébration copiées sur de vrais gestes filmés (voir § 5) | 0 | Rien (dessin seulement, rejeu des touches pour le vérifier) |

### Bloc E – Les 2 nouvelles îles

| Version | Sujet (n°) | Ce que tu verras | Coût carte graphique | Ce qui change dans le vol |
|---|---|---|---|---|
| v2-21 | Île 2 : lac de montagne (1) | Décor, eau douce plus sombre sans corail, montagnes, ponton ; puis 3 courses et leur championnat (sans doute 3 versions : décor, eau, courses) | Le lac **remplace** le lagon : même budget (≤ 12 ms), à construire pour tenir dedans | Eau plate : peu de houle, beaucoup de pompe. Pas de vagues à mousse. Bateau : à décider |
| v2-22 | Île 3 : port en ville, Coupe du monde (1) | Quais, bateaux, immeubles, public ; 3 courses et la finale (sans doute 3 versions aussi) | Même budget que le lagon | Clapot du port, sillages de bateaux. À détailler avant de commencer |

Rendez-vous avec Maël conseillés : après le bloc B (les sensations), après le bloc C (la carrière), à la fin.

## 5. Gestes filmés (point 10) : d'où viennent les mouvements

Le personnage du jeu a déjà un squelette de 15 os. On peut donc lui donner des mouvements venus d'ailleurs, à condition d'avoir le droit de les utiliser.

| Solution | Licence | Accès depuis ici | Pour quoi | Avis |
|---|---|---|---|---|
| **A. Toi et Maël filmés au téléphone** (pompe mimée sur la terre ferme, chute, célébration, s'allonger sur une planche), puis un outil gratuit qui lit la position du corps image par image (MediaPipe de Google, licence Apache 2.0) | Les vidéos sont à vous : aucun problème de droits | MediaPipe se télécharge bien depuis ici | Tout ce qui n'est pas la vraie pompe sur l'eau | **Reco** : sûr, gratuit, et Maël joue dans son propre jeu |
| B. Bibliothèque « Universal Animation Library » de Quaternius (plus de 120 mouvements, licence CC0 = libre pour tout usage, à vérifier sur la page) | CC0 annoncée par l'auteur | Site **bloqué** ici : tu la télécharges sur ton PC (itch.io, gratuit), je la récupère dans ton dossier | Célébrations, chutes, nage | Bon complément |
| C. Base de mouvements de l'université Carnegie Mellon (CMU) | Libre, y compris dans un jeu vendu, mais interdit de revendre les fichiers eux-mêmes (selon mon souvenir de la page officielle, **bloquée ici : à vérifier**) | Une copie existe sur GitHub, accessible depuis ici | Chutes, sauts | Secours |
| D. Secours ultime : poses dessinées à la main d'après les vidéos de Coupe du monde, comme pour la pompe de Tahiti (1p) | Les vidéos servent seulement de modèle à regarder | Déjà fait | Tout | Toujours possible |

Aucune de ces sources ne contient de **vraie pompe sur un foil**. La pompe restera faite à la main d'après tes vidéos de Tahiti et de Traunsee, comme aujourd'hui, sauf si un pratiquant accepte d'être filmé sur l'eau.

## 6. Demande → prévu

| Demande gardée (07.12.2026) | Prévu dans | Remarque |
|---|---|---|
| 1. Carrière du lagon à la Coupe du monde, 3 îles | v2-12, v2-21, v2-22 | Les 2 îles sont le plus gros du travail |
| 2. Garage (ailes, planches, tenues), chaque aile change le vol | v2-13 | Débloqué par les médailles (Q10) |
| 3. Rivaux à caractère, phrases au départ et au podium | v2-09 | Les 4 noms actuels gardés (Q11) |
| 6. Pump to wave | v2-06 | – |
| 8. Caméra télé, drone au départ, ralenti à l'arrivée | v2-18, v2-19 | Toujours passable avec Entrée |
| 9. Belle eau : reflets, eau claire, coraux, poissons | v2-14, v2-15 | Plus coûteux : version simplifiée en « Beau » si besoin (Q15) |
| 10. Gestes copiés sur de vrais gestes filmés | v2-20 | Sources au § 5 (Q14) |
| 12. Médailles bronze, argent, or | v2-01 | – |
| 13. Championnat de 3 courses à points | v2-11 (+ v2-10 course 3) | Il manque une 3e course au lagon |
| 15. Météo : calme, houle, vent qui ride | v2-07 | Effet du vent : Q7 |
| 16. Course au coucher du soleil | v2-16 | – |
| 18. Bonus de pompe parfaite + lumière | v2-02 | – |
| 19. Aspiration derrière un adversaire | v2-03 | Pas de source réelle trouvée (Q5) |
| 20. Virage large ou serré | v2-05 | – |
| 21. Choix de l'aile avant la course | v2-08 | – |
| 22. Éclaboussures, sillage du mât, écume | v2-04 | – |
| 23. Spectateurs et drapeaux | v2-17 | – |
| Refusés : 4, 5, 7, 11, 14, 17 | – | Pas prévus |
| Pas de réponse : GitHub, test de la 1t | § 3 | Q1 et Q2 |

## 7. Ce qui change dans les fichiers de règles (après ton OK)

– `CLAUDE.md` § 7 (périmètre) : la V2 devient le périmètre en cours ; le reste du § 7 est gardé pour mémoire.
– `PLAN.md` § 9 (courses 2 à 5 au lagon) : remplacé par la carrière sur 3 îles.
– Sauvegarde : courses débloquées et records gardés quand on passe à la carrière.

## 8. Questions (avec mes recos)

| N° | Question | Ma reco |
|---|---|---|
| Q1 | On teste la 1t avant de coder ? | Oui : ouvrir la 1t + mesure de 30 s (5 min) avant la v2-01 ; avis de Maël avant le bloc C |
| Q2 | GitHub privé sous Samflotte ? | Oui, maintenant. Je crée le dépôt privé, tu cliques seulement sur « Connect GitHub » |
| Q3 | Médailles : au temps ou à la place ? | Au temps : 3 temps à battre (or, argent, bronze). La place compte déjà pour le podium et les points |
| Q4 | Pompe parfaite : lumière seule ou lumière + bonus ? | Lumière + 5 % de poussée par coup parfait |
| Q5 | Aspiration : quelle force ? | + 4 % de vitesse max, de 2 à 8 m derrière, adversaires aussi (choix de jeu, pas de source réelle) |
| Q6 | Virage serré : combien il coûte ? | − 10 % de vitesse et un peu d'énergie ; Max Requin s'en sert |
| Q7 | Vent de la météo : effet sur le vol ? | Non, visuel seulement (rides, drapeaux), puisque tu as refusé le vent comme moteur (point 7) |
| Q8 | Météo : fixée ou au hasard ? | Fixée par course en carrière, au hasard en course libre |
| Q9 | Carrière : comment elle s'organise ? | 3 îles × 3 courses ; chaque île = un championnat ; top 3 au général ouvre l'île suivante ; lagon = club, lac = championnat d'Europe, port = Coupe du monde |
| Q10 | Garage : on débloque avec quoi ? Quelles nouvelles ailes ? | Avec les médailles. 2 nouvelles ailes tirées de vraies ailes : une polyvalente (entre les deux) et une très rapide qui décroche tôt (pratiquants) |
| Q11 | Rivaux : on garde les 4 noms ? | Oui, avec le caractère du § 4 ; phrases courtes relues par Maël |
| Q12 | Lieux des 2 îles ? | Lac inspiré du lac d'Annecy, port inspiré de la rade de Genève (jet d'eau), sans nom de club ni logo |
| Q13 | Ordre des blocs ? | A, B, C, D (beauté), puis E (îles), pour faire la belle eau une seule fois |
| Q14 | Gestes filmés : d'où ? | A : toi et Maël filmés au téléphone, lus par MediaPipe ; B (Quaternius) en complément ; D à la main en secours |
| Q15 | Si la belle eau coûte trop ? | Version simplifiée en « Beau », complète en « Ultra » |
| Q16 | Coucher de soleil : quelle course ? | La 3e course de chaque championnat (la finale) |

## 9. Sources

– Mesures de Sam : `PLAN.md` (2b2, 30.11.2026) et `CLAUDE.md` § 8.
– Ailes réelles : `recherche/AILES.md`.
– Quaternius, Universal Animation Library : https://quaternius.com/packs/universalanimationlibrary.html et https://quaternius.itch.io/universal-animation-library (licence à relire sur la page avant usage).
– MediaPipe Pose Landmarker (Google) : https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker
– CMU Graphics Lab Motion Capture Database : https://mocap.cs.cmu.edu/ (conditions à relire, site bloqué depuis ici).
– Aspiration en pump foil : aucune source trouvée le 07.12.2026 (recherche web). L'effet proposé est un choix de jeu, pas une règle réelle.
