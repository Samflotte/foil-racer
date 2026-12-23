# Plan – Mode surf foil dans les tubes

Demande de Sam (22.12.2026) : un mode sans bateau. On part allongé sur la planche, on rame à la main pour attraper une vague, on se met debout, on surfe en foil une vague qui fait des tubes, et les figures donnent des points.

État : réponses de Sam reçues le 22.12.2026 (en bas). T1 (la vague seule) faite le 22.12.2026 dans une page d'essai à part ; mesurée par Sam le même jour : fluide (chiffres en bas) ; attend son avis sur la beauté avant T2. `src/jeu.html` n'est pas modifié.

## Ce que font les vrais surfeurs en foil

| Fait | Source | Conséquence dans le jeu |
|---|---|---|
| Le tube en foil existe, mais c'est un exploit : Matahi Drollet à Teahupo'o (Tahiti), novembre 2020, est crédité du premier tube en foil sur cette vague. | [The Inertia](https://www.theinertia.com/surf/watch-matahi-drollet-get-barreled-on-a-foil/), [Foiling Freaks](https://www.foilingfreaks.com/htm/records/first-publicly-credited-barrel-ever-on-a-foil-at-teahupo-o-r154.htm) (qui dit ne pas avoir pu vérifier le « premier » de son côté) | Le tube est la figure la plus difficile et la mieux payée. |
| Départ allongé : corps plus en avant que sur un surf, on attend que la planche soit stable, puis on se lève en appuyant sur le pied avant. Se lever trop tôt est la faute classique. | [Foil Surfing: How To Pop and Wave Selection](https://wolverine-amphibian-nlg6.squarespace.com/blog/foil-surfing-how-to-pop-and-wave-selection) | Il y a un bon moment pour se lever. Trop tôt, on tombe ; trop tard, la vague part sans toi. |
| En compétition, un passage = la vague du départ + une ou deux autres rejointes en pompant ; on garde les 2 meilleurs passages. | [Kernow Foil Classic](https://www.kernowfoilclassic.com/judging), [Crozon Foil Festival](https://crozonfoilfestival.com/en/rules-of-the-surf-foiling-2024-competition/) | Pomper pour rejoindre la vague suivante est un vrai geste de ce sport. |
| Les juges notent la difficulté, l'enchaînement, la vitesse et la fluidité, la variété, les sauts, les coups de planche dans la lèvre ou la mousse. | Kernow Foil Classic | Même logique pour nos points. |
| Les sangles aux pieds sont interdites dans ces deux compétitions. | Kernow Foil Classic, Crozon Foil Festival | Figures sans sangles, donc sauts bas, avec la main sur la planche. |

Pas trouvé : une source qui explique la technique dans le tube en foil (position, trajectoire). Les réglages du tube seront donc des choix de jeu, à faire juger par un pratiquant.

## Ce que le jeu sait déjà faire

| Morceau | État dans le code |
|---|---|
| Allongé et rame | Le dessin existe (arrivée des courses, `arrivalPose`). Il manque la commande au clavier et le geste pour se lever. |
| Saut avec la main sur la planche | Existe (Ctrl). |
| Vague qui porte | Existe (`vaguesMousse`), mais c'est une bosse de 0,40 m. |
| Vague en tube | N'existe pas. L'eau a une seule hauteur par point (`waterHeight`) : elle ne peut pas passer au-dessus du coureur. |

## Ce qui est difficile

1. **La vague en tube.** Il faut fabriquer une vague à part, avec une lèvre qui passe par-dessus le coureur, et la raccorder sans couture à l'eau du lagon. C'est le plus gros morceau et je ne peux pas garantir le résultat avant l'essai.
2. **La fluidité.** L'eau prend déjà ≈ 80 % du travail de la carte graphique, et le dernier banc au lagon donnait 14,3 ms (v2-44a, qualité Beau, 1920 × 1200) pour une limite de 12 ; la v2-44b l'a allégé (≈ − 1,6 ms), pas remesuré depuis. Une grande vague en plus peut faire saccader le PC de Sam. Remède : dans ce mode, enlever ce qui coûte et ne se voit pas (hôtel, public, bateaux, 4 adversaires).
3. **La caméra.** Dans le tube, la lèvre peut cacher le coureur. La caméra doit entrer dans le tube derrière lui.

Simplification prévue : le coureur ne roule que sur la partie basse et moyenne de la vague. La lèvre est un dessin plus une règle (« si elle te touche, tu tombes »). Le vol des courses ne change pas.

## Étapes

| Étape | Contenu | Ce que Sam vérifie |
|---|---|---|
| T1 | La vague seule, au récif de Bora Bora : elle monte, s'enroule, s'écrase. On la regarde, on ne joue pas. | Est-elle belle ? Mesure de 30 s. **Arrêt ici si elle est laide ou trop lente.** |
| T2 | Allongé, on rame, on attrape la vague, on se lève au bon moment. | Le geste est-il naturel et compréhensible pour Maël ? |
| T3 | Surfer la vague : monter, descendre, virages, revenir vers la mousse, rejoindre la vague suivante. | Les sensations. |
| T4 | Le tube : y entrer, y rester, en sortir debout ; la lèvre fait tomber. | La difficulté et la caméra. |
| T5 | Figures et score communs avec le mode bateau, écran des scores, menu. | Une partie complète. |
| T6 | Téléphone et tablette. | Essai sur la Tab S10 Lite et l'A15. |

Le mode bateau passe avant (choix de Sam) : il apporte les figures et le score, repris ici en T5. T1 peut démarrer sans l'attendre.

## Choix que je prends sauf avis contraire

– La vague déferle vers la droite du surfeur : nos coureurs ont le pied gauche devant, ils regardent donc la vague et le tube.
– Chaque vague a une partie lisse (figures) puis une partie qui s'enroule (tube).
– Mode ouvert dès le départ, sans rien à débloquer. Il ne donne pas d'étoiles et n'entre pas dans le classement en ligne au début.
– Pas d'obstacles (noix, tortues, raies) dans ce mode au début.

## Question en plus

– T-A Après une vague : **pomper pour rejoindre la suivante avec un bonus, ou se rallonger et ramer si on n'y arrive pas** (comme en compétition) / toujours se rallonger et ramer / la vague suivante arrive toute seule sous toi.

## Réponses de Sam

22.12.2026 : « OK pour toutes tes reco. » (questions 1 à 13 du chat du projet, réponse A partout).

– But : le plus de points en 2 minutes. Toutes les vagues prises comptent.
– Chute : on perd les points de la figure en cours et du temps.
– Touches : Ctrl pour sauter, puis une flèche en l'air choisit la figure.
– Style : de vraies figures, un peu exagérées. Trois figures de départ : saut avec grab, 360, salto arrière.
– Score : plus de points si on enchaîne des figures différentes.
– Seul sur sa vague, puis on compare les scores.
– Rame : ← et → en alternance, puis Espace pour se lever au bon moment.
– Tube : plus on reste dedans, plus on marque ; trop haut ou trop lent, la vague nous attrape.
– Lieu : une grande vague au récif de Bora Bora.
– Ordre : le mode bateau d'abord ; pour les tubes, un essai de la vague à part, pour vérifier la fluidité.

Système commun des figures et du score : `plan/PLAN-FREESTYLE-BATEAU.md`, § 2 et 3 (codé par le mode bateau).

Question T-A : recommandation retenue par défaut (rejoindre la vague suivante en pompant, avec un bonus ; sinon se rallonger et ramer). Choix facile à changer, pas encore confirmé par Sam.

## T1 : ce qui a été fait (22.12.2026)

– Fichiers : `essais/tube/vague-tube.js` (réglages en haut), `node essais/tube/assembler.mjs` → `essais/tube/sortie/essai-tube.html` (le jeu v2-52 + l'essai).
– Lieu : devant le récif à l'est, près de la passe. Vague ≈ 3,2 m à la crête, tube ≈ 2,7 m de haut, coureur ≈ 26 km/h.
– La forme est faite de coupes dessinées à la main (`KEYS`), rangées dans des images que la carte graphique lit. Même dessin de l'eau que le jeu, plus la lumière qui traverse la lèvre et l'écume.
– Coût, en rendu logiciel (comparaison relative seulement, 960 × 540) : 564 dans le tube, 445 au même endroit sans la vague, 525 à 657 dans une course à Bora Bora. Première version : 1 956 ; allégée en dessinant d'abord la forme seule et en ne calculant plus le fond de la mer derrière la paroi.
– Pas encore fait : la rame, les commandes, la chute, les points. Le coureur est posé dans le tube, il ne se pilote pas.

Mesure de Sam (22.12.2026, 17:26, PC de référence, fenêtre Chrome non plein écran 1280 × 559 à 150 %, soit ≈ 1920 × 839 points) :

| Qualité | Images/s | Ratées en 30 s | Carte graphique | Finesse la plus basse |
|---|---|---|---|---|
| Ultra | 60,0 | 1 | 10,7 ms | 90 % |
| Beau | 59,7 | 10 | 10,1 ms | 85 % (le plancher) |

Critère tenu (≥ 58 i/s, ≤ 12 ms), mais grâce à la finesse automatique : il reste peu de marge. En plein écran il y a ≈ 30 % de points en plus. À remesurer en plein écran quand le mode sera jouable ; piste si besoin : maillage et écume de la vague plus légers.

## État au 22.12.2026 (v2-55a livrée)

– Fait : allongé, rame, Entrée, pomper, 4 tailles de vagues, tube varié et progressif, côte, dauphins, points du tube.
– Entrée remplace Espace pour se lever (Sam, 22.12).
– Reste : sauts et figures (socle commun), rejoindre la vague suivante en pompant, mesure plein écran, vrai téléphone.

## État au 22.12.2026 au soir (v2-57 livrée)

– Fait : rame un bras après l'autre, dauphins qui nagent, effet de la pente, à genoux dans le tube (↓), sauts et figures.
– Mesure de Sam sur la v2-55a : 57,7 i/s, 12,2 ms, hors plein écran. Critère raté de peu : à alléger.
– Reste : alléger le tube ; trois autres surfeurs sur la même vague, chute à deux s'ils se touchent (Sam, 22.12, remplace « seul sur sa vague ») ; rejoindre la vague suivante en pompant ; vrai téléphone.

## État au 22.12.2026, 23 h (v2-63 livrée)

– Fait : tube allégé, trois autres surfeurs, chute à deux au contact, points à quatre.
– Reste : mesure plein écran de Sam ; son avis sur la pente et sur « à genoux obligatoire au fond du tube » ; rejoindre la vague suivante en pompant ; vrai téléphone.

## État au 23.12.2026 (v2-64)

– Fait : ramer en gardant une flèche, vitesse jamais négative.
– Mesure de Sam sur la v2-63 : 60,0 i/s, 8,4 ms, hors plein écran. Reste la mesure dans le tube, en plein écran.

## État au 23.12.2026 (v2-66)

– Fait : sept sortes de vagues, la géante façon Nazaré.
– Reste : avis de Sam sur le dosage de la géante ; mesure en plein écran.
