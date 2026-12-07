# Cahier des charges de Sam (29.11.2026) – analyse et proposition de plan

Statut : **proposition**. Q1 tranchée par Sam le 29.11.2026 : « Sensations dans la V1, vent après » (plan du § 4). Q2 tranchée le 29.11.2026 : on garde Espace tapé (« la barre espace convient très bien ») ; F4 se lit « chercher le bon rythme », pas « sans touche ». Q3 tranchée le 29.11.2026 (Sam a corrigé sa carte : « non A ») : après une chute, on remonte sur la planche (environ 3 s), puis départ en eau profonde : quelques coups d'Espace rapides pour décoller, plus facile en niveau Découverte. Remplace la relance automatique avec élan (D3). Le 29.11.2026, Sam fixe la cible : **plaire aux connaisseurs** qui ont les vraies sensations du pumping. Il valide toutes les recos suivantes :
– Q4 : 2 pratiquants testeurs (un rider confirmé, un rider sur aile fine à fort allongement), à la fin du bloc « sensations » puis avant la V1.
– Q5 : départs du ponton, de la plage et en eau profonde ; élastique après la V1.
– Q6 : dockstart avec 3-4 pas de course sur le ponton et saut au bon moment ; mauvais timing = chute.
– Q7 : 3 niveaux (Découverte, Normal, Pratiquant) ; Pratiquant = vraies valeurs sans aide, jugé par les testeurs ; Découverte pour Maël.
– Q8 : ailes aux noms inventés, avec les vraies caractéristiques affichées (surface, allongement), tirées d'ailes du marché et sourcées.
– Q9 : rendez-vous Maël n° 1 après le bloc « sensations ».
– Angle mort à rediscuter avant l'étape 4 : obstacles arcade (noix de coco, tortues, raies) contre obstacles réels (bateaux, nageurs, hauts-fonds).

## 1. Le cahier des charges (texte de Sam, 29.11.2026)

Objectif : le jeu doit reproduire le pump foil tel que le vivent les pratiquants. Principe central : le joueur dépense de l'énergie en pumpant, et en gagne en utilisant la houle, les bateaux et le vent.

| N° | Exigence |
|---|---|
| F1 | Partir d'un ponton en lançant la planche, puis en sautant dessus |
| F2 | Plusieurs types de départs de pumping |
| F3 | Remonter sur la planche après une chute |
| F4 | Pumper en cherchant le bon rythme, sans taper répétitivement sur une touche |
| F5 | Alterner clairement les phases de pump et de glisse |
| F6 | Une fatigue qui limite la durée du pump |
| F7 | L'aile décroche si la vitesse est trop faible, sort de l'eau si elle monte trop haut |
| F8 | Surfer la houle, en sachant arrêter de pumper quand la vague porte |
| F9 | Attraper la vague d'un bateau qui passe, sans pumper |
| F10 | Remontée au vent difficile, descente facile, surtout avec vagues et vent |
| F11 | Lancer une parawing en l'air pour descendre le vent |
| F12 | Une aile débutante (stable, pardonnante) et une aile récente à fort allongement (plus efficace, plus exigeante) |
| F13 | Full straps pour sauter une bouée, avec un freinage qui complique la remontée au vent |
| F14 à F17 | Options à définir avec des pratiquants : fonds peu profonds (contact du mât), algues et déchets, autres usagers, froid et combinaison |
| F18 | Difficulté réglable (aide au rythme, fatigue, sévérité du décrochage) |

Critère de réussite : un pratiquant, après avoir joué, reconnaît ses sensations et dit que c'est juste.

## 2. Où on en est (version 1g du 29.11.2026)

| N° | État | Ce qui existe / ce qui manque |
|---|---|---|
| F1 | ✅ Fait (1g) | Ponton, « 3, 2, 1, Partez ! », lancer et saut, faux départ. Manque : la course de 3-4 pas sur le ponton (vu dans la vidéo de Hadou, V2) |
| F2 | ❌ À faire | Un seul départ (ponton) |
| F3 | ⚠️ Contraire à l'existant | Aujourd'hui, après une chute, on repart tout seul dans l'eau avec de l'élan (décision D3). Pas réaliste : en eau profonde, sans ponton, on ne repart pas en pompant |
| F4 | ⚠️ Contraire à l'existant | Aujourd'hui, 1 appui sur Espace = 1 coup de pompe. Il faut changer la commande |
| F5 | 🟡 En partie | Salves puis glisse, 3 points d'aide. À rendre plus visible et plus « senti » |
| F6 | ✅ Fait | Jauge d'énergie, « jambes lourdes » |
| F7 | ✅ Fait | Décrochage sous 11 km/h (calcul pour une aile d'environ 1 300 cm², `recherche/VITESSES-PUMPFOIL.md`), aile qui sort au-dessus de 0,72 m |
| F8 | ✅ Fait (1g) | Houle en séries, une vague porte 10 à 20 s. À faire juger par un pratiquant |
| F9 | ❌ À faire | Pas de bateau. Le plan prévoyait seulement le sillage des adversaires, « plus tard » |
| F10 | ❌ À faire | Le plan prévoyait le vent à la course 2 seulement |
| F11 | ❌ À faire | Nouveau : c'est presque un deuxième mode de jeu (aile dans les mains, puis rangée pour pomper) |
| F12 | ❌ À faire | Contraire à D8 (« le matériel ne change pas la vitesse »). Facile à brancher : les réglages de l'aile sont déjà dans `CONFIG` |
| F13 | 🟡 En partie | Le saut (Ctrl, 1 m) existe. Manquent les straps et leur contrepartie. Le freinage dû aux straps est **à vérifier** auprès de pratiquants : je n'ai pas de source |
| F14 à F17 | ❌ Options | À définir avec des pratiquants |
| F18 | 🟡 En partie | L'aide au rythme se coupe dans `CONFIG`, mais il n'y a pas de niveaux de difficulté |

Bilan : 5 points faits, 4 en partie ou contraires à l'existant, 9 nouveaux.

## 3. Angles morts et risques

| N° | Risque | Pourquoi c'est important | Ma reco |
|---|---|---|---|
| R1 | **Pour qui est le jeu ?** La fiche de départ visait un jeu de course pour Maël (12 ans). Ce cahier vise un pratiquant qui juge le réalisme | Les deux tirent dans des sens opposés : le réalisme rend le jeu plus dur, Maël veut s'amuser vite | Garder les deux grâce à F18 : un niveau « Découverte » pour Maël, un niveau « Pratiquant » réaliste |
| R2 | **Taille du travail.** Vent, parawing et straps font chacun l'équivalent d'une étape entière | La première vraie course avec Maël (rendez-vous 2) recule de plusieurs semaines si tout passe avant | Faire le cœur des sensations dans la V1, vent, parawing et straps juste après |
| R3 | **F4 change les commandes.** Toutes les versions testées utilisent Espace tapé | Le rendez-vous Maël 1 n'a pas encore eu lieu : c'est le bon moment pour changer | Voir la question Q2 |
| R4 | **F3 et le refus de nager.** Après une chute en eau profonde, un vrai pratiquant remonte sur sa planche mais ne peut pas repartir en pompant sans aide | « Remonter sur la planche » oblige à dire comment on repart ensuite | Voir la question Q3 |
| R5 | **Le critère de réussite demande un vrai pratiquant.** Sans lui, je règle d'après des vidéos et des articles | Je peux me tromper sur les sensations : c'est la limite de mes sources | Trouver 1 ou 2 pratiquants testeurs (club, école de foil). Voir la question Q4 |
| R6 | **Fluidité.** Bateaux, vent, parawing et décor ajoutent du dessin | La marge de la carte graphique est gardée pour le décor (décision du 29.11.2026) | Mesure à chaque version, comme aujourd'hui |

## 4. Proposition de plan

Principe : d'abord ce que le pratiquant sent à chaque seconde (pompe, fatigue, aile, houle, départ), puis le décor et la course, puis le vent.

| Bloc | Quand | Exigences | Contenu |
|---|---|---|---|
| 1. Cœur des sensations | Fin de l'étape 1 (versions 1h à 1k), avant le rendez-vous Maël 1 | F2, F3, F4, F5, F12, F18 | Nouvelle commande de pompe (Q2), phases pompe et glisse bien visibles, deux ailes, 3 niveaux de difficulté, nouveaux départs et remontée sur la planche (Q3) |
| 2. Lagon | Étape 2 | F14 (option) | Plage pour le départ depuis la plage, zones peu profondes |
| 3. Bateau | Étape 4 (obstacles) | F9, F16 (en partie) | Un bateau de l'hôtel traverse le lagon : son sillage se surfe, le bateau lui-même est à éviter |
| 4. Course | Étapes 3, 5 et 6, sans changement | – | Parcours, adversaires, podium |
| 5. Vent | Juste après la V1, avant la course 2 (étapes 13 à 15) | F10, F11, F13 | Vent et clapot, parawing, straps et saut de bouée |
| 6. Options de réalisme | Après avoir fait jouer des pratiquants | F15, F16, F17 | À définir avec eux |

Chaque nouvelle règle cite une source réelle (vidéo, article, fiche de fabricant), comme pour le pompage. Les chiffres que j'estime seront marqués « à vérifier ».

## 5. Questions pour Sam (une à la fois)

| N° | Question | Ma reco |
|---|---|---|
| Q1 | Où placer ce cahier des charges par rapport au plan ? | Cœur des sensations dans la V1, vent, parawing et straps juste après (bloc 5) |
| Q2 | Quelle commande pour pumper sans taper (F4) ? | À proposer après une petite recherche : par exemple Espace maintenu = flexion, relâché = extension, avec le bon rythme qui vient du temps d'appui |
| Q3 | Après une chute en eau profonde, comment repart-on (F3) ? | À proposer : remonter sur la planche, puis un départ « en eau profonde » difficile, ou retour au ponton le plus proche |
| Q4 | Qui sera le pratiquant testeur (critère de réussite) ? Toi, un membre de la SNG, une école ? | 1 ou 2 testeurs dès la fin du bloc 1 |
| Q5 | Quels départs pour F2 ? | À proposer après recherche (ponton, plage, eau profonde…) |

## 6. Ordre proposé pour le bloc « sensations » (proposition du 29.11.2026, attend l'OK de Sam)

| Version | Contenu | Exigences | Recherche avant de coder |
|---|---|---|---|
| 1h | Chute : remonter sur la planche (≈ 3 s), puis départ en eau profonde (coups d'Espace rapides pour décoller) | F3, F2 | Technique réelle du départ en eau profonde en pump foil (vidéos, articles) |
| 1i | Dockstart complet : 3-4 pas de course sur le ponton, saut au bon moment, chute si mauvais timing | F1 | Vidéos de dockstart (dont V2, Hadou) : nombre de pas, vitesse de course, timing |
| 1j | Deux ailes : « Découverte » (grande, stable, décroche tard) et « Course » (fine, glisse loin, décroche plus tôt, plus instable) ; choix au ponton avec une touche | F12, F7 | Fiches de fabricants : surface, allongement, plage de vitesse |
| 1k | 3 niveaux de difficulté (Découverte, Normal, Pratiquant) et phases pompe et glisse plus lisibles | F18, F5 | Aucune : réglages des versions précédentes |
| Test | 2 pratiquants testeurs, puis rendez-vous Maël n° 1 | Critère de réussite | – |

Le départ depuis la plage attend la plage de l'étape 2.
