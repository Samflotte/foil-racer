# Étape 2 – Lagon de Bora Bora : plan détaillé

Proposition du 29.11.2026. Statut : **validé par Sam le 29.11.2026 (« OK, toutes tes reco »)** : E1 B inspiré, E2 A fin de matinée, E3 B ≈ 600 × 400 m, E4 A fonds peu profonds = décor seulement, E5 A ordre du § 3, E6 B avis de Maël après 2b.

Base : `PLAN.md` § 5 étape 2 (2.1 à 2.7), décisions du 29.11.2026 (rendu le plus beau possible, marge de la carte graphique gardée pour le décor), cahier des charges (Q5 : départ de la plage ; F14 en option : fonds peu profonds).

## 1. Ce qu'on vise

Un lagon qu'un pratiquant ou un joueur reconnaît comme Bora Bora : eau turquoise transparente, sable clair, montagne centrale, îlots plantés de cocotiers, bungalows sur pilotis, barrière de corail au loin. Sans perdre en fluidité : **au moins 58 images/s et au plus 12 ms pour la carte graphique** en « Beau » sur la machine de référence (critère de l'étape 0).

Le décor s'inspire du lieu réel, jamais d'un jeu existant.

## 2. Budget de fluidité (le point dur)

| Poste | Aujourd'hui (1n, mesure de l'étape 0) | Budget de l'étape 2 |
|---|---|---|
| Carte graphique par image | ≈ 8 ms (eau, ciel, coureur) | 12 ms au maximum, donc ≈ 4 ms pour tout le décor |
| Méthodes prévues | – | Objets répétés dessinés en une fois (« instances ») pour les cocotiers, bungalows et poissons ; objets lointains simplifiés (montagne et îlots en formes simples avec un dégradé de brume) ; ombres seulement près du coureur ; aucune image chargée depuis internet (tout fabriqué dans le code) |

Risque principal : l'eau transparente qui laisse voir un fond détaillé coûte cher. Si le budget explose, on garde la beauté de l'eau et on simplifie le fond. Je mesurerai à chaque version, et tu feras une mesure de 30 s dans Chrome sur 2b et 2f.

## 3. Découpage en versions (une version = un test court de ta part)

| Version | Contenu | Ce que tu testes |
|---|---|---|
| 2a | **Eau du lagon par zones** : sable très clair près des îlots (eau turquoise pâle), chenal plus profond (bleu soutenu), lagon moyen ; fond de sable visible avec rides et quelques taches de corail ; écume blanche qui déferle sur la barrière au loin | Une capture au ponton, une en pleine glisse. C'est beau ? |
| 2b | **Île centrale et îlots** : montagne centrale (silhouette à deux sommets, pentes vertes), 3 à 5 îlots de sable avec cocotiers (palmes qui bougent un peu), barrière de corail claire à l'horizon | Mesure de fluidité 30 s (critère) + avis sur le décor |
| 2c | **Hôtel, ponton et plage** : bungalows sur pilotis reliés par une passerelle, beau ponton en bois à la place du ponton simple, petite plage de sable en pente douce pour le futur départ de plage | Le départ du ponton marche toujours comme en 1n |
| 2d | **Vie sous l'eau** (décor seulement) : bancs de petits poissons qui s'écartent quand le foil passe, quelques patates de corail | Les poissons ne gênent pas la lecture de la surface |
| 2e | **Limite du plan d'eau** : en approchant du bord, message discret puis demi-tour automatique en douceur (pas de mur invisible) | Partir tout droit vers le large : retour sans bug |
| 2f | **Niveaux de qualité** : réglage final de « Beau » (60 images/s sur la machine de référence) et « Ultra » (plus de cocotiers, reflets et ombres plus fins) | Mesure de fluidité 30 s dans Chrome + 2 captures ; avis de Maël sur le décor |

Chaque version suit les règles habituelles : fiche de test, zip, ancienne version rangée dans `versions/archives/`, `PLAN.md` mis à jour.

## 4. Ce qui n'est PAS dans l'étape 2 (pour ne pas mélanger)

– Le **geste** du départ de la plage (courir dans l'eau peu profonde, poser la planche, monter dessus) : la plage est construite en 2c, le geste va à l'étape 3 avec les autres départs de course. Il faut d'abord une recherche sourcée : aujourd'hui je n'ai **aucune source sur la technique** (`recherche/DEPARTS.md`).

– Les **fonds peu profonds dangereux** (F14 : le foil touche le sable ou le corail et on tombe) : réalistes, mais c'est une règle de jeu. Le décor de 2a prépare les zones ; la règle se décide avec les pratiquants testeurs (F14 est une option).

– Les bouées et le parcours (étape 3), les obstacles et le bateau (étape 4).

## 5. Questions (toutes en une fois, avec mes recommandations)

| N° | Question | Choix possibles | Ma recommandation et pourquoi |
|---|---|---|---|
| E1 | Fidélité au vrai Bora Bora | A. Carte fidèle (vraies positions de la montagne, des îlots, de l'hôtel). B. Inspiré : on reconnaît la montagne et l'ambiance, mais je place les éléments pour le jeu | **B**. Le plan d'eau de course doit être pratique (ponton, plage, bouées), et une carte fidèle demande des données géographiques précises que je devrais sourcer une à une |
| E2 | Heure de la journée | A. Fin de matinée, soleil haut. B. Fin d'après-midi, lumière dorée. C. Choix dans le menu plus tard | **A**. Le soleil haut éclaire le fond de sable, l'eau paraît plus turquoise et transparente (constat de photographes, pas une source mesurée). B pourra devenir une option à l'étape 11 |
| E3 | Taille du plan d'eau | A. Petit (≈ 300 × 200 m). B. Moyen (≈ 600 × 400 m). C. Grand (> 1 km) | **B**. Assez pour un parcours de 6 bouées sans se sentir enfermé ; plus grand = plus de décor à dessiner et à faire tenir dans le budget |
| E4 | Zones peu profondes en 2a | A. Décor seulement (pas de danger) pour l'instant. B. Danger tout de suite (le foil touche → chute) | **A**. On garde la règle pour les testeurs pratiquants (F14), et on ne change pas le vol que tu viens de régler |
| E5 | Ordre des versions | A. Celui du § 3 (eau → île → hôtel → poissons → limite → qualité). B. Autre ordre | **A**. L'eau est 80 % de ce qu'on voit à l'écran : on la soigne d'abord, et la mesure de fluidité de 2b dit tout de suite si le budget tient |
| E6 | Avis de Maël | A. À la fin (2f). B. Après 2b, sur ses idées de décor | **B**. Il voit le lagon tôt ; ses idées hors fiche vont dans la liste « Plus tard » |

Réponds « OK toutes tes recos », ou donne tes choix par numéro.

## 6. Ce que tu fais toi-même pendant l'étape 2

– Tes tests (5 minutes par version) et 2 mesures de fluidité de 30 s (2b et 2f).

– En parallèle, toujours ouverts : test de la 1n, « étape 1 validée », 2 pratiquants testeurs, rendez-vous Maël 1, dépôt GitHub privé `foil-racer`.

**Je ne commence l'étape 2 qu'après ton « étape 1 validée » et ton OK sur ce plan.**

## 7. Décor plus joli (décisions de Sam du 30.11.2026, « ok pour tes reco »)

Après la 2b (mesure OK : 60 i/s, carte graphique 11,2 ms ; avis de Sam : « trop grossier, doit être plus joli ») :

| N° | Décision |
|---|---|
| G1 | Tout le décor est repris, en commençant par la montagne |
| G2 | Style réaliste, le plus proche des photos du vrai lagon |
| G3 | Montagne en grand bloc de roche à parois verticales, plus massive, forêts au pied (l'esprit du mont Otemanu), même taille |
| G4 | Rester sous 12 ms (finesse par les couleurs, la lumière et les ombres) ; baisser la netteté en « Beau » seulement avec l'accord de Sam, mesure à l'appui |
| G5 | Photos réelles de Bora Bora (sources citées) comparées côte à côte avec le jeu |
| G6 | Une version par sujet : 2b2 montagne, 2b3 cocotiers et îlots, puis 2c |
