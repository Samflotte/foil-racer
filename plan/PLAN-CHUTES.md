# Chutes ridicules notées par un jury

Proposé le 22.12.2026, d'après « 1, et 4 oui » de Sam (17:42 UTC). **Statut : validé par Sam le 22.12.2026 (« OK pour tout. »), toutes les recos J1-J5. Versions 1 et 2 livrées ensemble en v2-56. Reste la 3 (freestyle et surf).** **23.12.2026 (« Enlève les plus belles chutes. ») : album et « Ta plus belle chute » (J3) enlevés en v2-68.**
Aperçus hors du jeu (montages) : `apercus/chutes/six-chutes.jpg`, `apercus/chutes/note-du-jury.jpg`.

## Constat (v2-54b)

– Toutes les chutes sont les mêmes : le coureur bascule d'un bloc en une demi-seconde et passe presque entièrement sous l'eau, caméra du jeu derrière lui.
– Une chute dure 2 s dans l'eau, puis 3 s de remontée. La vie est déjà perdue : ces 5 s sont libres pour faire rire.

## Les 6 chutes

| Chute | Quand | Ce qu'on voit |
|---|---|---|
| Le Coulé debout | Plus assez de vitesse | Il s'enfonce tout droit, bien raide, en faisant coucou |
| Le Plat | Obstacle touché | Il s'envole par-dessus la planche et atterrit sur le ventre, bras en croix |
| Le Ricochet | Obstacle touché à grande vitesse | Trois rebonds sur les fesses, comme un caillou plat |
| La Roue | Choc avec un autre coureur | Une roue au-dessus de l'eau, un tour et demi |
| Le Chapeau | L'aile est sortie de l'eau | Il ressort avec la planche à l'envers sur la tête |
| La Course dans le vide | Ponton ou bateau touché | Il court en l'air, regarde en bas, puis tombe |

## Le jury

– Trois notes de 0 à 10, par demi-point, pendant la remontée (3 s).
– La note monte avec la vitesse au moment de la chute, et baisse si la même chute est refaite dans la course.
– Le hasard des notes est à part (jamais `Math.random`), pour ne pas changer les courses.
– Le motif de la chute et les vies restantes restent écrits.

## Ce qui ne change pas

Durée d'une chute (5 s), vies, vol, adversaires, classement en ligne. À vérifier au robot sur les 7 courses.

## Questions (recos de Claude)

– J1 Les 6 chutes. Reco : les 6.
– J2 Jury : A trois animaux (canard, mouette, tortue) qui lèvent un carton ; B trois cartons seuls. Reco : A.
– J3 À quoi sert la note : A un album des 6 chutes avec la meilleure note de chacune, et « Ta plus belle chute » sur l'écran d'arrivée ; B rien ; C des points ou des étoiles. Reco : A. C pousserait à tomber exprès.
– J4 Adversaires : mêmes chutes, sans note. Reco : oui.
– J5 Option « Chutes rigolotes : oui / non », allumée au départ ; sur « non », la chute actuelle. Reco : oui.

## Versions

1. Les 6 chutes, le jury et l'option, dans les courses.
2. L'album et la ligne sur l'écran d'arrivée.
3. Le freestyle derrière le bateau et les tubes, quand leurs fils ont fini (une chute y dure 1,8 s : gag plus court).

## Points d'attention

– Le Chapeau : en vrai, une planche de foil sur la tête est dangereuse. Dans le jeu, seul le dessus de la planche touche le casque, jamais le foil.
– Le commentateur (autre fil) est abandonné (22.12.2026) : `race.chute` ne sert qu'à l'affichage du jury.
