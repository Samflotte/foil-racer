# Robot de course (outil de réglage, pas dans le jeu)

– `node build.mjs ../../src/jeu.html /tmp/j.html` : assemble le jeu pour le test.
– `node bot.cjs /tmp/j.html 771,772,773 '{"keys":["course1"]}' | python3 cmpadv.py` : un robot joue sans faute (guide de la flèche, salves de 3 coups sous vitesseMax − 2,2 km/h sauf sur une vague, saut si un obstacle est sur sa trajectoire dans les 0,35 s) ; donne son temps, l'écart avec le meilleur adversaire et sa place.
– Options JSON : f (facteurVitesse), v (vitesses des 4 adversaires), level, aile, fall (chute forcée à N s), trace.
– Repère 1j : robot sans chute course 1 ≈ 70,7 s, écart avec le meilleur adversaire ≈ − 0,9 s ; avec 1 chute, le plus souvent 4e.
– Besoin : Node + Playwright (Chromium). Hasard à graine fixe, re-semé avant chaque course.
– 1r : `node bateau-camera.cjs /tmp/j.html /tmp/b` : course 1 jouée par le robot, une ligne par seconde (distance du bateau, visible ou non avec la caméra du jeu, hauteur de vague sous toi) + images. `node arrivee-images.cjs /tmp/j.html /tmp/a` : images de l'arrivée (caméra du jeu et de côté). cmpadv.py lit maintenant les adversaires à 3 champs (nom, temps, chutes ponton).
– 1s : `node shots1s.cjs /tmp/j.html /tmp/b 1` : images caméra du jeu de la course 1 (le robot va chercher la vague du bateau) ; `node boatmin.cjs /tmp/j.html` : distance minimale bateau-coureurs sur 10 courses ; `python3 carte.py sortie.png` : carte vue du ciel des tracés (à mettre à jour à la main).
– v2-01 : `node medailles.cjs /chemin/absolu/index.html /tmp/m` : captures caméra du jeu des médailles (menu avant/après, ponton, arrivée, podium or / sans médaille / argent) et contrôle de la sauvegarde (médailles inconnues ignorées).
– v2-02 : option `"parfait": false` de bot.cjs (sans le bonus de pompe parfaite). `node pompe-parfaite.cjs /chemin/index.html /tmp/p` : une salve de 3 coups à 0,33 s (coups 2 et 3 parfaits) puis 2 coups lents, images parfait.png et normal.png.
– v2-03 : bot.cjs : option `"aspi": false`, et chaque ligne donne `aspi` = [s d'aspiration du robot, s des 4 adversaires]. `python3 stat.py s v1 v2` résume des fichiers s_<version>_<course>.txt de /tmp/prof (12 graines, courses sans chute). `node aspiration.cjs /chemin/index.html /tmp/a 8` : place Nina 4,5 m devant toi à 6,8 s et prend une image à 8 s.
– v2-04 : bot.cjs option `"eclab": false`. `node eclaboussures.cjs /chemin/index.html /tmp/e 30` : images vol.png (V du mât), contact.png (planche qui touche), chute.png (écume) à 30 s de la course 1.
