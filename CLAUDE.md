# CLAUDE.md – Foil Racer

Jeu vidéo de course en pump foil, conçu par Maël (fils de Sam) et Sam. La fiche de conception (novembre 2026) fait foi : ce fichier la résume et fixe la façon de travailler. En cas de contradiction ou de doute, demander à Sam.

## 1. Règles de travail (prioritaires)

– Toujours proposer un plan et attendre l'accord explicite de Sam avant d'écrire ou de modifier du code. Une étape du plan V1 à la fois.

– **Plan V2 (décision de Sam du 08.12.2026, R1 de `plan/QUESTIONS-V2-SUITE.md`)** : toutes les questions du plan V2 sont tranchées (Q1-Q16 et R1-R33). Les versions v2-02 à v2-22 s'enchaînent sans attendre l'OK de Sam entre chacune (fiche, zip, GitHub à chaque fois). Arrêt seulement si une mesure de 30 s rate le critère, si Sam dit qu'une version ne va pas, ou si une question surgit que ces réponses ne couvrent pas. `main` = dernière version livrée (R2).

– **Version finale V2 livrée le 11.12.2026** (Sam : « Fais la version finale. ») : `versions/etape-v2-finale` (= `main` sur GitHub) = la v2-40 avec le numéro « V2 version finale ». Pas encore mesurée sur le PC de Sam (dernière mesure : lac 12,1 ms en v2-29). Toute nouvelle demande part de cette version.

– **v2-41c livrée le 13.12.2026** (= `main`, = racine `index.html` pour Vercel) : accueil sans cadre ni aides de touches, onglet « Démo » (5 étapes, une touche à la fois, `CONFIG.demo`), bras du pumper peint relevé (`outils/bras-accueil.py`), plus de choix de la peau (`CONFIG.choixPerso.choixPeau`), un profil par joueur (`CONFIG.choixPerso.profils`, clé `foilracer.joueurs.v1`). Pas mesurée.

– **Classement en ligne, v2-43 (Sam du 15.12.2026, recos C1-C13 acceptées, `plan/PLAN-CLASSEMENT.md`)** : `api/scores.js` sur Vercel + base Upstash Redis gratuite (variables `KV_REST_API_*` remplies par Vercel, jamais de secret dans le dépôt public). Pseudo seul, une ligne par joueur et par course, 10 courses, saison 1 (à passer à 2 si le vol change, dans `api/_commun.js` et le jeu). **v2-43c livrée le 15.12.2026** (= `main`) : onglet « Classements » à côté de « Démo », question à l'arrivée sous « Rejouer », Options → « Classement mondial », page `/admin` (code `ADMIN_CODE` dans Vercel). Le numéro du joueur vient de `crypto`, jamais de `Math.random` (le hasard des courses ne bouge pas). Essais : `outils/classement/`.

– **Téléphone et tablette, v2-42a à v2-42c livrées le 15.12.2026** (= `main`, plan `plan/PLAN-MOBILE.md`, recos M1-M9 acceptées) : boutons tactiles qui appuient sur les mêmes touches que le clavier (`CONFIG.tactile`, `touchKeyDown`), affichage réduit dans `#ui` (`applyUiScale`), plein écran et largeur, niveaux « Léger » et « Très léger » réglés tout seuls (`CONFIG.qualiteTactile`). PC strictement inchangé (à garder ainsi). Appareils de test de Sam : Galaxy Tab S10 Lite et Galaxy A15. Pas encore mesurés. **v2-42d** (même jour) : plus de zoom de la page au doigt (balise viewport, `preventDefault` des événements `touch` en course, `resetPageZoom`).

– **Plus belle image sur PC, v2-44a à v2-44c (Sam du 15-16.12.2026, recos Q1-Q4 acceptées, `plan/PLAN-QUALITE-PC.md`)** : d'abord alléger à image égale (v2-44a : `niveaux.*.anisoEau` 8, eau dessinée après le décor), puis embellir selon la marge mesurée (v2-44b : rides fines, puis vagues plus rondes), « Qualité de l'image » dans Options sur PC (v2-44c, livrée le 16.12.2026 : `PC_QUALITIES`, `save.qualitePC`, `applyPcQuality`). **v2-44b** (après la v2-44c, même jour) : profondeur du lagon préparée au chargement (`bakeLagoonFloor`, `FLOOR_TEX`, `CONFIG.lagon.fondPrepare`). Banc de Sam (v2-44a, 1920 × 1200) : lagon 14,3 ms, lac 11,3, Annecy 11,3. **v2-44d** (Sam : « autant la laisser en Ultra », carte « Auto essaie Ultra partout ») : en Auto, tous les PC partent en Ultra, retour seul à Beau si < 55 i/s en course à la finesse la plus basse (`CONFIG.ultraAuto`, `ultraWatch`, `save.ultraLent`). Téléphone et vol inchangés. Le fil « deux courses par map » prend les numéros v2-45.

– **Deux courses par lieu, v2-45a à v2-45c (Sam du 15-16.12.2026, recos D1-D7 acceptées, `plan/PLAN-DEUX-COURSES.md`)** : 2 courses par lieu (`LAC`, `PORT`, `COURSES`), 6 parcours de 6 formes (lac : boucle, double banane ; Annecy : tour du quai, escargot ; Bora Bora : boucle du gros bateau, grand triangle vers la passe). Le lieu suivant s'ouvre quand les 2 courses du lieu ont été finies une fois dans les 3 premiers (`save.top3`, `stageUnlockAfter`, carrière ou course libre) ; la Coupe (2 courses à points) n'ouvre plus rien. Étoiles d'avant gardées (`save.etoilesAcquises`), classement saison 2 (7 courses). **v2-45a livrée le 16.12.2026**. **v2-45b livrée le 16.12.2026** : une lumière et une météo par course (`lumiere.parCourse`, `meteo.parCourse` ; nouvelles lumières `matin`, `midi` avec `brumeFois` ; nouvelles météos `ventLac`, `brise` (`pasAuHasard`), `grosseHoule` ; Bora Bora 2 re-réglé : adversaires × 1, or 80 s). **v2-45c livrée le 16.12.2026** : vagues des bateaux par course (`passages.*.hauteur/vagues` : lac 2 petites 0,6 m/4, Annecy 1 et Bora Bora 2 grandes 1,2 m/8, les autres moyennes 0,9 m/6 ; les 2 bateaux d'une course ont la même taille car `wakeShape` est unique) et vitesse maxi sur le sillage selon la taille (`bateau.bonusTaille` 5 % par 0,3 m, `wakeBoost`). **v2-45d livrée le 16.12.2026** (= `main`, Sam : « qu'on puisse tout de suite sélectionner sa course », choix « Course libre toute ouverte ») : dans « Jouer », les 7 courses ouvertes dès le départ (`CONFIG.carriere.courseLibreOuverte`, `courseOpen`) ; la Carrière garde la règle des 3 premiers. Reste : mesure 30 s (lac matin, Bora Bora crépuscule). Piège des essais : le robot (`harness.cjs`) coupe `renderer.render`, donc un changement de lumière y donne une image trop sombre (lumière du ciel vide) ; mettre `__doRender = true` autour de `startRace` pour les images. Numéros v2-44 = fil « plus belle image sur PC ».

– **Menus au style de l'accueil, v2-46a à v2-46c (Sam du 21.12.2026, « ok » aux recos Q1-Q7 de `plan/CRITIQUE-MENUS.md`, critique faite avec les règles d'Impeccable, puis « en totale autonomie, livre une version finie »)** : `CONFIG.menus` (`peints`, `icones`, `logoRond`), CSS sous `body.menus-peints #ecran:not(.accueil-peint)`, `iconize` (émojis → `HOME_ICONS`). **v2-46a livrée le 21.12.2026** : habillage. **v2-46b livrée le 21.12.2026** : fiches courtes (`courseSheet`, `sheet`, `CONFIG.menus.fiches`) et ligne d'aide des touches (`aideHtml`, `CONFIG.menus.aide`). **v2-46c livrée le 21.12.2026** : plus de petit podium dessiné à l'arrivée (`CONFIG.menus.podium2D`), note « ≈ » seulement si besoin. Le fil des personnages (v2-47 et suivants) ne touche pas aux menus. L'accueil peint, la course et le vol ne bougent pas.

– **Vrais personnages, v2-47 livrée le 21.12.2026** (Sam : « améliores du mieux que tu peux le graphisme par toi-même, sans moi, en totale autonomie, et que tu me livres une version finie ») : corps, visages, cheveux, casque et habits tirés des modèles MakeHuman (CC0), fabriqués par `outils/personnages/` dans `src/coureurs.json`, rangés par `outils/assembler.mjs` (repère `%%COUREURS%%`), posés sur les 15 os d'avant (`BODY_REST`, `poseRider` inchangés). `CONFIG.personnagesSculptes` (`actif: false` = anciens personnages). Public (`sculptSpectator`), gens des bateaux et skieur (`sculptPerson`), relief des montagnes du lac et d'Annecy (`CONFIG.decor.relief`), écume plus fine (`eclaboussures.mousseFine`). Pas mesurée sur le PC de Sam.

– **Météo et lumière au hasard, v2-50 livrée le 22.12.2026** (Sam : « changer à chaque fois les conditions météorologiques », choix A) : en course libre, une météo et une lumière tirées au hasard à chaque départ (« Rejouer » et « Recommencer » compris, jamais deux fois la même de suite) dans les 3 lieux : `CONFIG.meteo.auHasard`, `CONFIG.lumiere.auHasard`, `drawFreeConditions`, `replayRace`. Toujours tirées AVANT `startRace` (le hasard de la course ne bouge pas) et affichées avant le départ. Entraînement : eau toujours calme, seule la lumière change. Carrière (`parCourse`) et démo : fixes. Pluie, brouillard, orage : pas demandés. Essais : `outils/robot/hasard-libre.cjs`, `conditions.cjs` ; pour comparer deux versions, vider `game.meteoLibre` et `game.lumiereLibre`.

– **Petites corrections, v2-51 livrée le 22.12.2026** (Sam : « Oui, corrige les défauts. ») : les messages en course se rangent l'un sous l'autre (`stackMessages`, `MESSAGE_STACK` : conseil, vague, grand message ; un message qui s'efface compte encore 0,35 s) ; col net (`fabriquer.py` : l'ourlet finit sous la peau ; dans le jeu, pas de plis calculés sur l'ourlet) ; skieur et gens des bateaux à bords nets (≈ 2 750 triangles au lieu de 1 550). Essai : `MSG=1 node outils/robot/chevauchements.cjs`.

– **Chocs entre coureurs, v2-52 livrée le 22.12.2026** (Sam : « quand deux joueurs se croisent, ils tombent les deux », choix « Vrai choc, 1 vie perdue ») : `CONFIG.chocs`, `crashRacers`, `separateRacers`. À moins de 1 m en vol, les deux tombent (joueur et adversaires) ; pas de choc pendant les 3 premières secondes de vol ni en sautant par-dessus. L'écartement invisible reste, 3 fois plus faible en vol (`forceVol`) : à 0, les adversaires se font tomber ≈ 3 fois par course et on gagne trop facilement. Essai : `outils/robot/chocs.cjs`.

– **Planche après « Rejouer », v2-53 livrée le 22.12.2026** (bug signalé par Sam) : `startRace` range d'abord le podium (`hidePodium`), sinon la planche et le foil des 3 premiers restent cachés. Essai : `outils/robot/rejouer.cjs`.

– **Mode freestyle derrière le bateau, v2-54a (version A) livrée le 22.12.2026** (= `main` ; Sam : « attraper une vague derrière un bateau et d'en faire des figures freestyle », « OK pour toutes tes reco » aux 13 questions, puis « Version A, puis vous testez » ; plan `plan/PLAN-FREESTYLE-BATEAU.md`) : Jouer → Mode. Au lac, 2 min, sans bouées ni vies, seul. `CONFIG.freestyle`, `CONFIG.figures` et `CONFIG.figuresScore` (communs avec le futur mode « tubes »), `race.free`, `freeRide` (la vague porte le coureur, ↑ = vers la crête), `freeTrick`, `figurePoints`, `save.freestyle`. Rien de tout cela n'agit hors de `race.free` : la compétition reste identique. **Attendre l'essai de Sam et Maël avant les versions B** (autres figures, gestes) **et C** (4 adversaires, podium, téléphone). Essai : `outils/robot/freestyle.cjs`.

– **Freestyle à 5, v2-54b livrée le 22.12.2026** (Sam : « On voit tous les joueurs en même temps […] la vague de gauche et la vague de droite. Limite à 1 minute le run […] des vagues avec des sillons […] plus facile […] un rodéo […] un tuto ») : remplace les 2 minutes et les passages répétés de la v2-54a. Un seul long passage, `CONFIG.freestyle.vague` (deux crêtes en V propres à ce mode : `wakeFreeOne` dans le code = `wakeFree` dans le dessin de l'eau, coupées en course par `wakeShape.libre = null`), `freeRide` (la vague tient le joueur par rapport au bateau : `boatSpot`, `boatPoint`), `freeBack` (retour sur la vague après une chute), `freeOpponent` et `freeRanking` (4 adversaires, points), `freeCamera`, rodéo (Ctrl puis ↓), tuto (`TUTO_STEPS`, `save.tutoFreestyle`, panneau de la démo `showKeyPanel`). Pas de chocs dans ce mode. Pas mesurée sur le PC de Sam. Essais : `outils/robot/freestyle.cjs`, `tuto-freestyle.cjs`.

– **Vagues du freestyle refaites, v2-54c livrée le 22.12.2026** (Sam : « Lorsqu'on a loupé la vague, on n'a pas la possibilité de revenir dessus […] Refais la forme des vagues, et celles de devant doivent être plus grosses que celles de derrière ») : `CONFIG.freestyle.vague`, `wakeProfile` et `wakeSide` (même calcul dans `wakeFree` du dessin de l'eau, à garder identiques) : 4 crêtes, chacune moitié moins haute que celle de devant ; mousse en dentelle calculée (`foamLace`). Vague ratée : `retour.ratee` 2 s, `freeBoat`. Pas mesurée sur le PC de Sam. Essai : `outils/robot/vague-ratee.cjs`.

– **Foil derrière bateau plus difficile, v2-59 livrée le 22.12.2026** (= `main` ; Sam : « l'image doit rester sur mon personnage. Et ça ne doit pas être possible de remonter la vague une fois qu'on l'a perdue. Les personnes restent derrière. Et on doit pouvoir louper la vague. Non, c'est trop facile. ») : annule le retour automatique de la v2-54c (gardé dans le tuto seulement, `retourTuto`). `CONFIG.freestyle.prise`, `coup`, `recule`, `marge`, `piedAvant`, `camera` ; `freeRide`, `freeLost`, `crestOf` : `race.free.n` = numéro de la vague (0 à 2), il ne redescend jamais ; adversaires pareil (`f.n`, `f.out`). Plus de vague : Entrée ou « RECOMMENCER » (`canRestart`). Pas mesurée sur le PC de Sam. Essais : `outils/robot/freestyle.cjs`, `vague-ratee.cjs`, `tuto-freestyle.cjs`.

– **Mode Surf dans les tubes, v2-55a livrée le 22.12.2026** (= `main` ; Sam : « La forme du tube ne doit pas rester constante […] se lève avec la touche Entrée, et après, la possibilité de pomper. Ajoute des dauphins […] une côte avec un paysage qui défile […] Plus progressif », « de petites, moyennes, grandes à gigantesques. Plus la vague est grande, plus le jeu va vite » ; plan `plan/PLAN-TUBES.md`) : Jouer → Mode → Surf. 2 min, seul, à Bora Bora. Code à part dans `src/surf.js` (repère `%%SURF%%`, `outils/assembler.mjs`), réglages `CONFIG.surf`, `race.surf`. La forme de la vague est calculée deux fois à l'identique : `vary` et `face` dans le code, `TUBE_VERTEX` dans le dessin (à garder pareils). `toWave` tient déjà compte de l'avance de la vague : ne pas l'enlever une 2e fois dans `surfRide`. Rien n'agit hors de `race.surf` : compétition et freestyle identiques. Pas encore de sauts ni de figures (étape suivante, socle `CONFIG.figures`). Pas mesurée sur le PC de Sam. Essai : `outils/robot/surf.cjs`.

– **Les trois modes dès l'accueil, v2-55b livrée le 22.12.2026** (Sam : « Fais apparaître tout de suite dans le menu déroulant : surf foil, pumping foil et foil derrière bateau. ») : liste toujours dépliée à droite de « Jouer » et trois onglets en haut de l'écran suivant, avec les mots de Sam (`CONFIG.modes`, `modeList`, `MODE_SLOTS`). « Pumping foil » = la compétition autour des bouées (`game.mode = 'course'`). Menus seulement. Essai : `outils/robot/modes-accueil.cjs`.

– **Chutes rigolotes, v2-56 livrée le 22.12.2026** (Sam : « OK pour tout. » aux choix J1-J5 de `plan/PLAN-CHUTES.md`) : 6 chutes selon la cause (coulé debout, plat, ricochet, roue, chapeau, course dans le vide), notées par un canard, une mouette et une tortue ; option « Chutes rigolotes » (`save.chutesRigolotes`). Jamais de points ni d'étoiles. Code à part dans `src/chutes.js` (repère `%%CHUTES%%`), réglages `CONFIG.chutes`. `fall(raison, type)` : tout nouvel appel donne son type. Seul le dessin change : durée (5 s), vie, vol et classement identiques. `race.chute = { type, note, t }` garde la dernière chute (le commentateur est abandonné, 22.12.2026). Pas encore dans le surf ni le freestyle. Le foil ne touche jamais le coureur (Le Chapeau). Pas mesurée sur le PC de Sam. Essai : `outils/robot/chutes.cjs`.

– **Surf foil : pente, tube à genoux, figures, v2-57 livrée le 22.12.2026, en ligne avec la v2-60 (v2-57 + v2-59)** (Sam : « le rameur rame un bras devant l'autre […] lorsqu'il rame, il doit avancer. Et les dauphins ne doivent pas sauter. Ils doivent juste nager », « je dois sentir une vraie différence quand je monte dans la vague : je ralentis, quitte à tomber, à m'arrêter, et quand je descends, plus j'accélère avec la pente », « Je dois pouvoir m'agenouiller sur la planche comme un vrai surfeur pour faire le tube ») : `surfSlope` (vitesse = `S.base`, donnée par la vague, + `S.elan`, donné par la pente ; seul compte le déplacement DANS la vague), `surfTuck` et `surfTuckPose` (↓ gardé ; debout au fond du tube, la lèvre fait tomber ; pas de pompe à genoux), `surfJump` et `surfLand` (Ctrl puis une flèche, figures et points communs `CONFIG.figures`, × la taille de la vague), dauphins qui nagent (`surfSwim`), sillage de la rame (`surfPaddleV`). Compétition identique (robot). Mesure de Sam sur la v2-55a : 57,7 i/s, 12,2 ms (critère raté de peu) : alléger le tube. Trois autres surfeurs : v2-63. Essai : `outils/robot/surf.cjs`.

– **Trois vagues derrière le bateau, v2-62 livrée le 22.12.2026** (= `main` ; Sam : « un tout petit peu trop difficiles à attraper », « si je n'arrive pas à attraper la première vague, je dois pouvoir surfer la deuxième petite, voire même la troisième […] Si jamais j'ai loupé la troisième vague, mon foil s'arrête et je tombe à l'eau », et « La sentir plus fort » pour l'accélération en descendant) : `CONFIG.freestyle.attente` (bateau et adversaires partent plus tard), `priseSuivantes`, `coupSuivantes`, `debutVague`, `devant`, `pente`, `fond`, `derniere`. Troisième vague perdue : chute (`fall`, type `coule`) puis fin de partie (`S.over`), choix de Claude pas confirmé par Sam. Une vague perdue ne se reprend toujours pas. Pas mesurée sur le PC de Sam. Essais : `outils/robot/vague-ratee.cjs`, `freestyle.cjs`.

– **Surf foil à quatre, v2-63 livrée le 22.12.2026** (Sam : « Et ajoute trois autres surfeurs sur la même vague. Si les surfeurs se touchent, ils tombent tous les deux. ») : `CONFIG.surf.surfeurs` (`actif: false` = seul), `surfCrew`, `surfCrewRide`, `surfCrewTouch`, `surfRanking` ; Tom, Nina et Max = 3 des `opponents`, leur état du surf est dans `o.sf`, leur place est comptée dans le repère de la vague. Ils ne rentrent pas tout seuls dans le joueur (`garde`, `cote`) : il y a choc quand on les rattrape. Hasard : `fxRand`. Tube allégé (`CONFIG.surf.reflet`, `finesseMin`, `lighten`, passe de profondeur d'abord), rouleaux du récif cachés dans ce mode (voile blanc). Rien n'agit hors de `race.surf`. Pas mesurée sur le PC de Sam. Essai : `outils/robot/surf.cjs`.

– **Ramer en gardant la flèche, v2-64 livrée le 23.12.2026** (mesure de Sam du 23.12 sur la v2-63 : « -1 km/h » et vague ratée) : `CONFIG.surf.rame.garde` (un coup de bras toutes les 0,6 s tant que ← ou → est appuyée ; taper reste plus rapide), vitesse affichée jamais négative. Mesure de Sam : 60,0 i/s, 8,4 ms, hors plein écran, tube pas forcément mesuré. Essai : `outils/robot/surf-rame.cjs`.

– **Rotation au doigt, v2-65 livrée le 23.12.2026** (= `main` ; Sam : « on doit pouvoir gérer la rotation pour ne pas toujours retomber dans l'axe. La rotation s'arrête quand le joueur enlève son doigt, pas avant », puis « ok » : presque dans l'axe = tous les points, un peu de travers = moins de points, trop de travers = chute ; derrière le bateau, une figure ratée ramène sur la vague suivante) : commun au freestyle et au surf. `CONFIG.rotation` (`axe` par niveau), `figures[].tourne`, `rider.trick = { def, a, w }` (a = tours faits), `trickStep`, `trickAngle`, `trickDone`, `spinHud` (rond vert et orange), `rider.settle` (la planche se remet dans l'axe). Les adversaires gardent l'ancien `trick` à durée fixe (`t0`, `duree`). `CONFIG.freestyle.retourFigure` (`S.back`, `f.back`), `apresSaut`. Choix de Claude pas confirmés : deux tours comptent (720, doubles), adversaires ramenés aussi. Pas mesurée sur le PC de Sam. Essais : `freestyle.cjs`, `surf.cjs` (option `lache`), `tuto-freestyle.cjs`.

– **Surf foil : sept sortes de vagues et la géante, v2-66 livrée le 23.12.2026** (Sam : « Surf foil fait en sorte que chaque vague soit différente. On doit avoir plus de différences. Avec aussi des vagues gigantesques comme à Nazaré ») : `CONFIG.surf.tailles` (une entrée = une sorte de vague : `coupe` « tube » ou « pic », `forme`, `defile`, `rythme`, `varie`, `teinte`, `camera`), tirage `S.deck` (première `facile`, `geante` une fois par partie en 2e ou 3e), deuxième jeu de coupes `KEYS_PIC` (sans tube), avalanche `slideAt`, points de descente `surfDrop` et `CONFIG.surf.points.descente`. `stretch` et `shapeAt` (code) = `uForm` (dessin) : à garder pareils. Géante une seule fois et sans tube : choix de Claude, pas confirmés par Sam. Pas mesurée sur le PC de Sam. Essai : `outils/robot/surf.cjs` (`size` 0 à 6, `zig`).

– **Pente plus forte et virages serrés, v2-67 livrée le 23.12.2026** (= `main` ; Sam : « derrière le bateau tracté et en surf foil, on doit plus sentir l'accélération avec la pente. Et on aura la possibilité de faire des virages plus serrés ») : Foil derrière bateau et Surf foil seulement. `CONFIG.viragesSerres`, `carveStep`, `rider.carve` (0 = appui court, 1 = flèche gardée) ; `CONFIG.freestyle.pente`, `reponse`, `glisseSerree`, `freinBas`, `camera.champ` (84° au plus : le coureur ne rapetisse pas) ; `CONFIG.surf.glisse.pente` ([en montant, en descendant]), `vive`, `poids`, `frein`, `elanMax`, `serre`, `monte`. Adversaires inchangés. Compétition identique (robot, 7 courses). Appui court doux et flèche gardée serrée : proposition de Claude, pas confirmée. Pas mesurée sur le PC de Sam.

– **Album des chutes enlevé, v2-68 livrée le 23.12.2026** (Sam : « Enlève les plus belles chutes. ») : plus de bouton « Chutes » ni d'album à l'accueil, plus de « Ta plus belle chute » à l'arrivée, plus de `save.chutes` ni d'images dans `src/chutes/`. Restent les 6 chutes animées, le jury et l'option « Chutes rigolotes ». Ne pas remettre l'album sans demande de Sam.

– Ne jamais trancher seul un point marqué « décision en attente » ou « à préciser » : poser la question à Sam, une question à la fois.

– Rester dans le périmètre V1 (§ 7). Toute idée hors fiche est proposée, jamais codée d'office.

– Jeu 100 % original : aucun nom, personnage, logo, image, son, musique, niveau ou tracé repris d'un jeu existant, y compris Hydrofoil Generation, qui n'inspire que la sensation de glisse et la qualité visuelle.

– À la fin de chaque étape : dire en quelques lignes ce qui a changé et comment le tester (quoi faire, quoi vérifier).

– Échanges, textes du jeu et commentaires du code en français. Tutoyer Sam.

– **Contrôle avant chaque livraison** (règle de Sam du 29.11.2026, « arrête de faire des erreurs ») :
  1. relire le message de Sam mot par mot et mettre en tête de la réponse un tableau avec chaque demande : fait, pas fait ou pas compris ;
  2. comparer l'avant et l'après **avec la caméra du jeu**, côte à côte, et pas seulement avec une caméra de près ;
  3. si une demande peut se lire de deux façons, poser une question avant de coder ;
  4. un seul sujet par version quand c'est possible ;
  5. rejouer les touches (vol) pour vérifier que seul ce qui était demandé a changé.

## 2. Le jeu en bref

| Élément | Contenu |
|---|---|
| Genre | Course en pump foil, sans figures, environ 2 minutes |
| Coureurs | Le joueur contre 4 adversaires pilotés par l'ordinateur : Tom Tornade, Rocket Léo, Nina Turbo, Max Requin |
| Lieu | Lagon de Bora Bora, départ depuis le ponton d'un hôtel. Carrière (v2-12) : lac de montagne (v2-21, `CONFIG.lac`, `applyPlace`) et port d'Annecy (v2-22, `CONFIG.port`). **Ordre décidé par Sam le 09.12.2026** : 1. Lac de montagne – Coupe du club (entraînement au lac, le plus facile), 2. Port d'Annecy – Coupe d'Europe (+ 3 %), 3. Lagon de Bora Bora – Coupe du monde (+ 6 %, finale). Top 3 au général d'une coupe = la suivante s'ouvre (Q9). Annecy : eau turquoise, pontons bois à poteaux blancs, falaises calcaires, vieille ville colorée, pas de jet d'eau ; clapot, canot vernis et bateau de promenade ; course 3 au coucher du soleil. Bateaux : leur vague arrive ≈ 17 m derrière eux (v2-22a, tous les bateaux) |
| Rendu | Le plus beau et réaliste possible (décidé par Sam le 29.11.2026) : eau turquoise, houle, reflets, soleil. Personnages, bateaux et animaux réalistes « à l'image de la mer » (Sam, 10.12.2026), dessinés par le code, détail de près seulement (v2-34 à v2-37 ; v2-34 : peau et tenue mouillées, lustre du tissu, lumière renvoyée par l'eau, contre-jour, `CONFIG.personnagesRealistes` ; v2-35 : bateaux vernis, ligne de flottaison mouillée, reflets de l'eau sur la coque, `CONFIG.bateauxRealistes` ; v2-36 : noix de coco fibreuses à 3 arêtes, tortue verte à écailles et carapace à plaques, raie léopard tachetée au ventre blanc, `CONFIG.animauxRealistes`, formes remodelées par `deform` sans créer d'objet ; v2-37 : cygnes, canards, mouettes, grèbes avec yeux, plumes et corps en goutte, bois flotté tordu à écorce fendue et algues, bouées d'amarrage brillantes, `CONFIG.oiseauxRealistes`, surface par morceau `aKind`). 2 niveaux de qualité choisis automatiquement : « Beau » (machine de référence, § 8) et « Ultra » (PC plus puissant) ; v2-39 visages : sourcils en poils, cils, lèvres, peau qui diffuse la lumière, `CONFIG.visagesJolis` ; v2-40 bateaux : banquettes, coussins et toits arrondis, passagers avec épaules, bras et tête ovale, `CONFIG.bateauxRealistes.formes/passagers` |
| Caméra | Derrière le personnage, qui le suit. Avant chaque course (sauf « Rejouer »), vue de drone de 4 s sur la ligne de départ ; à l'arrivée, ralenti de 6 s sous 2 angles avant le podium. Entrée passe les deux (v2-18, v2-19, R29) |
| Plateforme | PC, navigateur, clavier uniquement |

## 3. Commandes

| Touche | Action |
|---|---|
| Entrée | Au départ : lancer la planche à l'eau et sauter dessus (décidé par Sam le 29.11.2026). Avant « partez » : faux départ |
| Espace | Pomper |
| ← → | Tourner. Avec ↑ (pied arrière) : virage serré, plus court mais qui coûte de la vitesse et un peu d'énergie (v2-05, R10 de Sam du 08.12.2026, source Uni Foil) |
| ↑ | Pied arrière : la planche monte, en freinant un peu (décidé par Sam le 29.11.2026) |
| Ctrl | Sauter (saut simple, environ 1 m) pour passer un obstacle. Chaque saut fait perdre un peu de vitesse (décidé par Sam le 29.11.2026 : le saut quitte ↑) |
| ↓ | Appuyer sur le pied avant : fait redescendre le foil (décidé par Sam le 29.11.2026). La vitesse, elle, le fait monter |
| Échap | Pause : reprendre, recommencer, quitter |

– **Écran tactile (v2-42a, Sam du 15.12.2026)** : croix sous le pouce gauche (← → ↑ ↓, diagonale = deux flèches), gros bouton POMPE (GO au ponton = Entrée), SAUT (Ctrl), ❚❚ (Échap), PASSER ▶ (Entrée, drone et ralenti). Les menus se touchent. Les boutons apparaissent au premier toucher et se cachent à la première touche du clavier.

– **Touches modifiables (v2-33, Sam du 10.12.2026)** : Options → Touches change les 6 touches de la glisse (pomper, gauche, droite, pied arrière, pied avant, sauter). Une touche déjà prise est échangée ; « Touches d'origine » remet tout. Entrée, Échap, P, M, I, C et les flèches des menus ne bougent pas (`CONFIG.touches`, `save.touches`). En course, la touche choisie devient la touche d'origine (`remapCode`) : le reste du code ne change pas.

## 4. Règles de glisse

– **Pompage en salves (décidé par Sam le 29.11.2026, remplace la « cadence idéale continue » du 25.11.2026)** : 2 ou 3 coups rapides, puis on laisse glisser, puis 2 ou 3 coups rapides, comme dans les tutos. Pomper fait accélérer, pas monter. Plus on va vite, plus on glisse longtemps. Un coup isolé rapporte un peu moins qu'une salve ; au-delà de 4 coups d'affilée (« Laisse glisser ») ou en tapant trop vite (« Trop vite », la planche fait le « dauphin »), les coups rapportent peu et fatiguent.

– Si on arrête de pomper, la planche ralentit petit à petit, descend, touche l'eau et on tombe : on perd une vie, comme pour un obstacle (§ 5). **v2-21f (demande de Sam du 09.12.2026, « sinon trop facile »)** : frein × 1,5 (`multiplicateurFreinage`), de la vitesse max à la chute ≈ 14 s au lieu de 19 s (aile Course) ; chaque coup de pompe fatigue × 0,4 (`economieEnergie`), sinon on n'a plus de jambes en course 3. Source : formules du simulateur lsegessemann.github.io/foilphysics (un foil complet avec son pumper freine plutôt × 1,8). **v2-21h (Sam, 09.12.2026 : « un tout petit peu trop difficile »)** : frein × 1,4 (≈ 14,3 s de vol sans pomper) et fatigue × 0,35.

– Aide au rythme, très discrète (décidé par Sam le 29.11.2026) : 3 petits points qui s'allument à chaque coup de la salve, une barre de réserve de glisse (la vitesse), et quand il faut relancer, les points clignotent (le petit « toc » est coupé depuis la v2-29).

– Tous ces seuils (écart entre deux coups d'une salve, nombre de coups, poussée, freinage) sont des réglages de `CONFIG`.

– Sources réelles (`recherche/ANALYSE-POMPAGE.md`, validé par Sam le 29.11.2026) : juste après le départ, on glisse d'abord ; rester haut sur le mât freine moins. Le personnage plie et se redresse à chaque coup (buste penché en avant, dos droit, grande flexion des genoux, bras presque tendus en balancier, talon arrière qui se lève, regard loin devant ; v2-20a, film 1 de Sam du 09.12.2026 : bras qui montent coudes à hauteur d'épaules à la montée, accroupi plus bas au repli, planche qui pique et lève le nez ≈ ± 10°). Toute nouvelle règle de pompage ou de geste doit citer sa source réelle.

– **Hauteur du foil (décidé par Sam le 29.11.2026, simplifiée le même jour)** : une jauge montre la hauteur de vol. Avec assez de vitesse, la planche se place d'elle-même à une bonne hauteur ; trop lente, elle descend. ↓ (pied avant) la fait descendre, ↑ (pied arrière) la fait monter. Trop haut, l'aile sort de l'eau et on tombe. Trop bas, la planche touche l'eau et freine.

– **Énergie (décidé par Sam le 29.11.2026)** : une jauge de fatigue des jambes baisse quand on pompe et se recharge quand on glisse sur une vague. Vide : « jambes lourdes », les coups de pompe rapportent beaucoup moins (décidé par Sam le 29.11.2026).

– **Houle (décidé par Sam le 29.11.2026, revu en 1g le 29.11.2026)** : petites vagues visibles. Vraie physique de la pente : on gagne en descendant, on perd autant en remontant, donc rouler au hasard sur la houle ne rapporte rien. Mais on peut « attraper » une vague de la grande houle (≈ 15,6 km/h, venant de 12°) : en restant dans sa face, on la surfe sans pomper et les jambes se reposent. La houle arrive en séries : une vague porte 10 à 20 s puis s'essouffle. **Météo (v2-07, R13 de Sam du 08.12.2026)** : entraînement calme (houle × 0,3, pas de vague prenable), course 1 houle, course 2 vent (visuel seulement : rides, moutons, drapeaux, cocotiers ; il ne pousse pas), course 3 calme au coucher du soleil (lumière seulement, v2-16). **v2-26a (Sam, 10.12.2026)** : à Bora Bora le soleil descend de course en course : course 1 fin d'après-midi, course 2 soleil bas, course 3 coucher. **v2-28 (Sam, 10.12.2026)** : soleil devant les coureurs au départ, nuances plus fortes, course 3 au crépuscule (soleil déjà couché, `crepuscule`), eau toujours transparente (`hauteurLampe`). En course libre, la météo des courses 1 à 3 est tirée au hasard et écrite avant le départ ; les temps des médailles suivent la météo (calme × 1,03, v2-12).

– Les jauges sont présentées une par une à l'entraînement.

– Plus tard, pas en V1 : sillage des adversaires, vent et clapot (course 2). Refusé : nager jusqu'au ponton après une chute.

## 5. Règles de course

| Situation | Effet |
|---|---|
| Départ (décidé par Sam le 29.11.2026) | Coureurs debout sur le ponton, planche dans les mains. Compte à rebours « 3, 2, 1, partez ». À « partez », Entrée : on lance la planche à l'eau et on saute dessus, puis Espace et flèches. Entrée avant « partez » : faux départ, 2 s bloqué (réglage `CONFIG`, à baisser à 1 s si frustrant) |
| Bouées | 6 par course, contournées toujours par la gauche. Une flèche à l'écran indique la suivante |
| Bouée manquée | Ratée dès qu'on la dépasse sans l'avoir contournée par la gauche (décidé par Sam le 25.11.2026). Coureur bloqué 5 secondes sur place, puis il continue vers la bouée suivante sans revenir |
| Obstacle touché | Chute à l'eau, perte d'une vie, on repart 2 mètres derrière le point de chute |
| Chute par arrêt du pompage | Comme un obstacle touché : perte d'une vie, on repart 2 mètres derrière (décidé par Sam le 25.11.2026) |
| 3 vies perdues (joueur) | Course terminée, à recommencer |
| Collision entre coureurs | Ils tombent tous les deux ; le joueur perd une vie (Sam, 22.12.2026, v2-52, `CONFIG.chocs`). Avant : ils se repoussaient un peu |
| Arrivée | Le premier à passer la ligne gagne. Podium des 3 premiers avec les temps |
| Adversaires | Peuvent eux aussi tomber et rater une bouée, mais n'ont pas de vies : ils finissent toujours la course (décidé par Sam le 25.11.2026) |

Obstacles : noix de coco qui flottent, tortues et raies qui se déplacent. Sous l'eau : petits poissons tropicaux (décor seulement). Au lac (v2-21c, choix de Sam du 09.12.2026) : bois flotté qui dérive, cygnes et canards qui nagent. À Annecy (Sam, 09.12.2026) : cygnes, mouettes, bouées d'amarrage fixes et grèbe huppé (il plonge et ressort plus loin).

## 6. Progression, personnage, son, écrans

– **Garage (v2-13, R25-R27 de Sam du 08.12.2026)** : chaque course rapporte des étoiles selon la meilleure médaille (or 3, argent 2, bronze 1), jamais dépensées. Aile Polyvalente 4 étoiles, Aile Fusée 8, planches Or 3 et Étoile 6, tenues Médaille 2 et Champion 5. Seules les ailes changent le vol (chiffres de vraies ailes, `recherche/AILES.md`).

– **Carrière (v2-22d, Sam du 09.12.2026)** : entraînement au lac, puis Coupe du club (lac), Coupe d'Europe (Annecy), Coupe du monde (Bora Bora, adversaires + 6 % en carrière) ; top 3 au général ouvre l'étape suivante ; gagner la Coupe du monde : « Champion du monde ! » et confettis. Course libre : les courses d'un lieu s'ouvrent avec le lieu, puis top 3 = la suivante.

– **2 courses par lieu (v2-45a)** : dans les 3 premiers des 2 courses d'un lieu = le lieu suivant s'ouvre (remplace « top 3 au général » ci-dessus et les 3 courses par lieu).

– Progression : course d'entraînement (apprendre à pomper, tourner, sauter), puis 5 courses de plus en plus difficiles (plus d'obstacles, adversaires plus rapides, parcours plus tordus). Finir dans les 3 premiers débloque la course suivante. Les courses débloquées sont sauvegardées.

– Personnage : le joueur tape son pseudo, choisit garçon ou fille (plus de choix de la peau depuis la v2-41b, Sam du 12.12.2026), la tenue (combinaison ou maillot de bain) et la planche. Casque et cheveux tirés au hasard. 3 ou 4 choix soignés par élément.

– Son : **pas de musique** (Sam, 10.12.2026, v2-27). Bruitages : ponton (pas, appel, planche qui claque), pompes, vagues (ressac selon le lieu, clapot, souffle sur la vague, coup du sillage), oiseaux là où il y en a (lac, Annecy), bateaux (moteur, étrave, Doppler), chutes (toi et adversaires proches), applaudissements. **v2-29 (Sam, 10.12.2026 : « enlève tous les bips, ne garde que des sons naturels »)** : plus de bips (compte à rebours, départ, bouées, menus, fanfare, klaxon, « toc » du rythme), `CONFIG.son.bips = false`. Chutes, oiseaux et applaudissements gardés en attendant sa réponse. Les bruits des autres viennent de leur place (`spot`). Réglages dans `CONFIG.son`.

– Écrans : accueil, création du personnage, choix de la course, course, podium. **Accueil peint (v2-38, Sam du 10.12.2026)** : l'image de Sam en fond (`src/accueil-fond.jpg`, rangée dans le fichier par `outils/assembler.mjs`, repère `%%IMAGE_ACCUEIL%%` ; anglais et faux score effacés de l'image), titre peint « FOIL RACER », « Championnat de pump foil », boutons Jouer (course libre), Carrière, Garage, Mon personnage, Options (« Effacer la sauvegarde » est dans Options), badge pseudo + étoiles et aides de touches enlevés en v2-41 (`CONFIG.accueilPeint.badge/aidesTouches`). **Démo (v2-41c, Sam du 12.12.2026)** : onglet au-dessus de « Jouer » ; le pumper seul, vu de côté, eau calme, 5 étapes une touche à la fois (Entrée, Espace, ↑ puis ↓, ← puis →, Ctrl), la touche en gros pendant le geste ; ne compte jamais. **Profils (v2-41b)** : un profil par joueur sur le PC (ligne « Joueur » de Mon personnage) ; volumes, son et touches communs. Logo rond du foiler qui saute, dessiné par le code (`logoSvg`, `CONFIG.logo`) : icône de l'onglet et titre des écrans Options, Touches et « Tout effacer ». **Options (v2-31 à v2-33, Sam du 10.12.2026)** : depuis l'accueil et la pause (`game.sub = 'options'`) : volumes Général, Bruitages, Ambiance (0 à 10, `save.options`), son coupé.

– Affichage en course : chrono, position, vies, vitesse, aide au rythme (salves), jauge de hauteur du foil, jauge d'énergie, flèche vers la bouée suivante.

## 7. Périmètre V1

| Inclus | Exclu (après les tests de la V1) |
|---|---|
| Course d'entraînement et course 1, création du personnage, son, pause, podium, sauvegarde | Courses 2 à 5, mise en ligne, manette, écran tactile |

## 8. Choix techniques

Validés par Sam le 25.11.2026, avec un ajustement : le travail se fait sur 2 fichiers (le jeu et Three.js), assemblés par un simple script en un seul `index.html` livré à Maël. Pas de npm.

– Un seul fichier `index.html` qui s'ouvre d'un double-clic et marche hors ligne : aucune ressource externe (CDN, police, image en ligne). **Un seul appel réseau permis (C12, Sam du 15.12.2026) : le classement en ligne (`api/scores.js` sur Vercel, `plan/PLAN-CLASSEMENT.md`)**, facultatif : le jeu marche entièrement sans.

– 3D avec Three.js (licence MIT), copié minifié dans le fichier avec sa mention de licence. Pas d'autre bibliothèque sans l'accord de Sam. Pas de npm, pas d'étape de compilation.

– Sauvegarde dans le navigateur (`localStorage`), sous une seule clé versionnée `foilracer.v1` : pseudo, personnage, courses débloquées. Le jeu démarre proprement si la sauvegarde est absente ou illisible.

– Son généré par code (Web Audio API), sans aucun fichier son. Le son tire son hasard à part (`aRand`) pour ne jamais changer une course. Le son ne démarre qu'après une première touche (règle des navigateurs).

– Clavier : empêcher Espace et les flèches de faire défiler la page. Touches gérées : Espace, flèches, Entrée, Échap, P.

– Physique calculée selon le temps écoulé, pas selon le nombre d'images, pour que le jeu tourne à la même vitesse sur tous les PC.

– Navigateur cible : Chrome, sur le PC de Maël (confirmé par Sam le 25.11.2026). Y tester la sauvegarde avec le fichier ouvert en local. Le PC relié aux sessions Claude (`porto-lpt01`) est le PC pro de Sam, pas celui de Maël : ne rien y installer pour Maël. Les versions sont transmises par mail (en `.zip` si le `.html` est bloqué).

– **Mise en ligne sur Vercel (Sam, 11.12.2026)** : `index.html` à la racine du dépôt = copie de la dernière version livrée ; `.vercelignore` ne laisse publier que ce fichier. À chaque nouvelle version, recopier `versions/etape-<tag>/index.html` à la racine avant de pousser `main`.

– **Téléphone et tablette (v2-42, Sam du 15.12.2026)** : détectés par `(pointer: coarse)` ; qualité « Léger » au départ, puis réglée selon les images par seconde (cible : 30 au moins, 60 si possible) ; pas d'anticrénelage. Tout ce qui est propre au tactile ne doit rien changer au PC (vérifier les images du PC avant/après et le robot).

– **Machine de référence (décidé par Sam le 29.11.2026)** : rapport `chrome://gpu` du 29.11.2026. AMD Radeon intégrée (puce Renoir, 0x1636), Chrome 158, Windows 10 (19045), WebGL2 et WebGPU accélérés, 6 cœurs, 15 Go de mémoire, écran 1920 × 1080 à 60 Hz, pas de carte graphique dédiée. Très probablement le PC pro de Sam. La qualité « Beau » doit y tenir 60 images par seconde. « Ultra » n'est choisie que sur un PC nettement plus puissant. Le PC de Maël reste à tester.

## 9. Conventions de code

– Toutes les valeurs de réglage (vitesse max, perte au saut, 5 s de blocage, 2 m de recul, 3 vies, 6 bouées…) dans un seul objet `CONFIG` en haut du script, commentées en français, pour que Sam et Maël puissent les ajuster.

– Script découpé en sections commentées, dans cet ordre : réglages, clavier, glisse, course (bouées, vies, chutes), obstacles, adversaires, décor, affichage et menus, son, sauvegarde, boucle principale.

– Noms de variables et de fonctions en anglais, commentaires en français. Unités : mètres et secondes.

– Code simple et lisible plutôt que malin : pas d'optimisation prématurée, pas de fonctionnalité non demandée.

## 10. Plan V1

Le plan détaillé, validé par Sam le 25.11.2026 et complété par ses décisions du 29.11.2026, est dans `PLAN.md` : 13 étapes (0 à 12), sous-tâches, tests, décisions D1 à D10, ajouts A1 à A10, organisation O1 à O3. Il fait foi pour l'ordre des étapes et les décisions de jeu. Chaque étape démarre sur l'OK de Sam (PLAN.md § 3).

Validation finale : tester la V1 sur le PC où Maël jouera, avec lui et un copain qui ne connaît pas le jeu.
