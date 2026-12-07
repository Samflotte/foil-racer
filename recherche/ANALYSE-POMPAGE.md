# Analyse du pompage réel – proposition de réglages (29.11.2026)

Statut : **proposition, rien n'est modifié dans le jeu** tant que Sam n'a pas dit oui.

## Sources lues

| Code | Source | Ce qui a été lu |
|---|---|---|
| V1 | Sup Passion // Foil Magazine, « Technique du Pumping Foil, 13 conseils », avec le rider Arthur – https://www.youtube.com/watch?v=-JzF52nDEw8 | Transcription complète (6 min 50). Images : cadence non mesurable (les plans de pompage sont des incrustations courtes ou figées) |
| V2 | Hadou Brunner, « Débuter en pumpfoil – tuto dockstart » – https://www.youtube.com/watch?v=H7PBqXUFFvA | Transcription complète (16 min) + mesure image par image de 2 plans de pompage |
| A1 | Duotone, « Pump Foil in 10 Minutes » | Page lue : le contenu technique est seulement dans la vidéo intégrée, pas dans le texte. Rien d'exploitable |
| A2 | REAL Watersports, Oskar Johansson, 01.12.2022 | 4 conseils : rester haut sur le mât (moins de frein), pieds rapprochés (plus de puissance), reculer le pied avant, planche à plat (meilleure glisse) |
| A3 | SUPboarder Mag, Trev Tunnington, 14.07.2025 | Page lue : seulement un résumé de la vidéo. Rien d'exploitable |
| A4 | MACkite, « Ticket to Glide Ep 07 », 04.01.2019 | Glisser d'abord, gestes doux ; rythme de glisse lent, « environ un coup par seconde » chez certains ; rythme plus rapide quand la vitesse baisse ; genou avant vers le ventre puis genou arrière pour remettre à plat |
| A5 | Tonic Mag, Brian Finch, 20.08.2022 | Page lue : seulement « ça dépend du matériel et de la technique ». Rien d'exploitable |

## Mesure de la cadence (V2)

Méthode : la vidéo est avancée image par image (1/30 s) et on mesure la position du corps du rider (t-shirt orange, puis combinaison noire). Un cycle complet = une flexion + une extension.

| Plan | Minutage | Durée d'un cycle | Coups par seconde |
|---|---|---|---|
| Rider de face, t-shirt orange, après le départ du ponton | 9:25 – 9:29 | 1,04 à 1,13 s (4 cycles) | ≈ 0,95 |
| Rider de profil, combinaison noire | 13:45 – 13:46 | ≈ 1,1 s (1,5 cycle) | ≈ 0,9 |

Limites : un seul rider (Hadou, 62 kg, aile 1450 cm², spécialiste des longues distances), plans courts. A4 confirme l'ordre de grandeur (« environ un coup par seconde »). Le jeu demande aujourd'hui **2 coups par seconde**, soit 2 fois plus vite que la réalité mesurée.

## Ce que les sources disent des gestes

– Pieds : écartés de la largeur des hanches, pas de grand écart (V1 2:09–2:26) ; pieds rapprochés = plus de puissance (A2) ; pied avant un peu reculé (A2).

– Corps : position basse, genoux bien fléchis, dos droit, bras légèrement tendus (V1 2:26–2:43).

– Cycle : la flexion (compression) donne la puissance, l'extension pousse la planche en avant et la fait remonter, mouvement fluide et continu (V1 2:43–3:10). Genou avant vers le ventre, puis genou arrière pour remettre la planche à plat (A4).

– Tronc : suit le mouvement avec une légère rotation et flexion (V1 3:10–3:26).

– Pied arrière : légère pression quand la planche décolle pour que le nez ne monte pas (V1 3:43–3:55) ; talon arrière qui se soulève à l'extension pour alléger la planche (V1 5:08–5:16).

– Planche : oscillation plate et horizontale, pas de « dauphin » haut-bas ; trop fort = perte de vitesse, trop doux = pas assez de portance = chute (V1 4:01–4:26 ; V2 13:35–13:43 ; A2 conseil 4).

– Bras : balancier pour l'équilibre et le rythme, au moins au début (V1 4:35–5:00). Image V2 13:44 : bras vers l'avant pendant la flexion.

– Regard : loin devant, jamais sur l'avant de la planche (V1 5:46–6:01 ; V2 7:46–8:02).

– Départ : glisser quelques mètres avant de pomper, puis pomper doucement avec petite amplitude, et plus fort quand la planche accélère ; erreur fréquente : pomper trop tôt (V2 9:51–10:30).

– Hauteur : rester haut sur le mât pour moins de frein (A2 conseil 1) ; si on est trop bas, remonter les pieds pour « recaler » la hauteur (A4).

## Contradictions entre sources

– Pression sur le pied arrière (V1 3:43) contre talon arrière soulevé (V1 5:08) : pas une vraie contradiction, ce sont deux moments différents du cycle (décollage / extension).

– « Ne pas pomper de façon agressive » (V1 4:01) contre « appuyer plus fort quand la planche accélère » (V2 10:12) : compatibles, V2 parle de la progression au départ ; les deux refusent le pompage brutal.

– Bras : V1 4:35 dit lui-même qu'il y a « plusieurs écoles » ; il conseille les bras au début.

– Départ ponton : A4 (2019) le réserve aux confirmés avec une très grande aile ; V1 et V2 (récentes) l'enseignent aux débutants. Sans effet sur le jeu.

– La vraie contradiction est entre **le jeu et la réalité** : 2 coups/s dans le jeu contre ≈ 1 coup/s mesuré.

## Réglages proposés (avant → après)

| N° | Réglage | Avant | Après | Source |
|---|---|---|---|---|
| P1 | Rythme idéal en croisière (`cadenceIdeale`) | 2,0 coups/s | 1,0 coup/s (bonne zone 0,8 à 1,25) | Mesure V2 9:25 et 13:45 ; A4 |
| P2 | Rythme qui s'accélère quand on est lent (nouveau `cadenceLente`) | fixe | 1,4 coup/s sous 14 km/h, puis descend vers 1,0 en croisière | A4 (rythme plus rapide quand la vitesse baisse). Le 1,4 est mon estimation, **à vérifier** |
| P2b | Conséquence : poussée et énergie par coup ×2 pour garder les mêmes vitesses et ~40 s d'énergie | 0,44 / 0,22 / 0,08 m/s ; 0,012 / 0,020 | 0,88 / 0,44 / 0,16 m/s ; 0,024 / 0,040 | Calcul (pas une source) |
| P3 | Rester haut freine moins (nouveau `bonusHaut`) | rien | −15 % de frein entre 0,30 et 0,50 m | A2 conseil 1. Le 15 % est mon choix |
| P4 | Planche plate (tangage au coup de pompe) | 0,05 rad | 0,02 rad ; quand on pompe trop vite, la planche fait le « dauphin » (signal visuel) | V1 4:09–4:26 ; V2 13:35 ; A2 |
| P5 | Départ : pomper trop tôt est moins efficace | rien | coups à 50 % pendant 1 s après le saut du ponton | V2 9:51–10:30 |
| P6 | Gestes du personnage | petit plié de 0,45 s puis debout immobile ; pieds à 54 cm ; bras qui montent un peu | cycle continu flexion → extension sur tout l'intervalle entre deux coups ; pieds à ~38 cm ; genoux toujours fléchis (base 0,22 → 0,35) ; dos droit, tronc qui suit ; bras en balancier ; talon arrière qui se lève à l'extension ; tête haute, regard loin | V1 2:09–3:26, 4:35–5:16, 5:46 ; V2 7:46 ; A2 ; A4 |

## § 1m – Mesures image par image du mouvement de la planche et des bras (29.11.2026)

Méthode : vidéos lues son coupé dans le navigateur de Sam, images extraites tous les 1/15 à 1/10 s et mises en planche, angles lus sur les images agrandies. Précision estimée : ± 2° (perspective et caméra qui suit le rider).

| Mesure | Résultat | Source (minutage) |
|---|---|---|
| Schéma « bonne » oscillation de la planche | ± 4 à 5° autour de l'horizontale | V1 4:02 (schéma avec coche verte) |
| Schéma « mauvaise » oscillation (dauphin) | ± 14° | V1 4:02 (schéma avec croix rouge) |
| Plan réel de profil, pieds et planche | de −8,5° (nez en haut) à +10,6° (nez en bas), planche qui monte et descend sur le mât | V1 5:11-5:17 (démonstration, peut-être exagérée ou ralentie) |
| Sens du tangage | nez qui plonge quand les jambes se tendent (on pousse), nez qui remonte quand on plie | V2 9:25 (Hadou de face : pont de la planche plus visible jambes tendues) ; cohérent avec A4 « genou avant vers le ventre » |
| Durée d'un cycle | 0,9 à 1,1 s ; flexion ≈ 0,5 s, extension ≈ 0,4 s | V2 9:25 (Hadou) ; V1 4:56 (Arthur) |
| Roulis | la planche penche côté orteils de quelques degrés pendant la flexion | V1 4:55-4:57 (planche vue par le nez) ; estimation ≈ 2-5° |
| Bras (Arthur, démonstration « utilisation des bras ») | en pliant : bras vers l'avant et le bas, presque tendus, mains vers les genoux ; en se redressant : coudes pliés, mains vers le ventre ou la poitrine, puis bras le long du corps | V1 4:55-4:57 |
| Bras (Hadou) | mains basses près des hanches, petit mouvement vers l'avant en pliant | V2 9:25 |

Choix pour le jeu (version 1m) : tangage ± 4,6° (le schéma « juste », pas la démonstration à ± 10°), dauphin ± 11,5°, pilonnement 3 cm, roulis 2,3°, bras entre Arthur (ample) et Hadou (discret), mains jamais plus haut que la poitrine. Tout est réglable dans `CONFIG.glisse` et `CONFIG.gestes`.


## § 2a2 – Correction du geste : la montée d'abord (29.11.2026)

Retour de Sam : dans la 1n, le pompeur s'asseyait à chaque coup et poussait vers le bas. Dans les vidéos, les bras entraînent le corps **vers le haut et vers l'avant**.

Relecture image par image de V1 4:46-4:48 (Arthur de face, son coupé) :

| Temps (s) | Ce qu'on voit |
|---|---|
| 286,0-286,2 | Accroupi, mains basses et rapprochées devant |
| 286,4 | Bras le long du corps, début de la poussée des jambes |
| 286,5-287,1 | Montée : jambes qui se tendent, bras qui partent sur les côtés le long de la planche (≈ 30-45° sous l'horizontale), corps grand |
| 287,1-287,4 | Fin de montée, debout, bras qui reviennent |
| 287,6-287,9 | Repli souple : genoux pliés, bras qui redescendent devant |
| 288,0-288,2 | Glisse |

Cycle complet ≈ 1,4 s ; la montée dure plus longtemps que le repli. Mesures faites à l'œil sur les images (pas de mesure d'angle automatique).

Dans le jeu (2a2) : Espace = départ de la montée (45 % du coup), puis repli (55 %), flexion de repli 0,32 (au lieu de 0,60). Limite connue : dans le jeu, la durée du coup suit le rythme de frappe du joueur (0,3 à 0,9 s), donc la montée est plus courte que celle d'Arthur (≈ 0,7 s).
