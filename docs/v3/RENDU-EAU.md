# Rendu de l’eau — Foil Racer V3

## Objectif visuel

Améliorer la lecture de la surface depuis la caméra de course : profondeur turquoise/bleu, reflets solaires lisibles, effet Fresnel aux angles rasants, rides croisées, mousse de crête et matière humide. Le rendu doit rester original, fluide et compatible avec les profils graphiques du jeu.

## Rendu actuellement actif dans la course

La scène de course conserve le shader V2 comme rendu principal. Il gère déjà la réfraction, les réflexions du ciel et du décor, le Fresnel, les caustiques, les vagues, les sillages et l’écume. Le profil Ultra dispose en plus d’une quatrième couche de normales haute fréquence, animée dans une direction croisée, pour enrichir les micro-rides et les reflets proches. Les profils Beau et mobiles restent inchangés pour maîtriser le coût GPU.

Cette amélioration Ultra est intégrée dans `src/jeu.html`. Son appréciation finale doit encore être confirmée par des captures navigateur sur plusieurs GPU.

## Matériau optique expérimental V3

`src/rendering/water-optics.mjs` fournit un matériau WebGL autonome, applicable à un maillage d’eau existant sans modifier sa géométrie :

- normales analytiques issues de vagues croisées ;
- Fresnel dépendant de la caméra ;
- reflet spéculaire orienté par la direction solaire ;
- variation de teinte turquoise/bleu ;
- mousse de crête procédurale, avec bruit animé et stries pour éviter un aspect uniforme ;
- création et mise à jour des uniforms sans recréer le matériau ;
- remplacement et restauration réversibles du matériau initial.

Le bruit de mousse est généré dans le shader : aucune texture externe n’est nécessaire. Les profils `high`, `standard` et `economy` pilotent respectivement 4, 3 et 2 composantes de vagues, ainsi que la puissance spéculaire, la force de mousse et l’échelle des normales.

Le module reçoit `THREE` en paramètre et ne dépend ni du DOM ni d’un contexte WebGL global. Il est inclus dans le bundle HTML autonome sous `FoilRendering`.

## Synchronisation avec la physique

Le champ physique de `src/physics/water-surface.mjs` calcule hauteur, normale et vitesse orbitale à partir de longueurs d’onde, amplitudes, directions et phases. Le shader optique utilise pour l’instant son propre jeu de composantes visuelles. Il ne remplace donc pas le champ de vagues physique et les deux ne sont pas encore synchronisés.

Avant activation du matériau V3 dans la course, il faudra partager une configuration de vagues (directions, longueurs d’onde, phases et vitesses) entre physique et rendu, puis mettre à jour le temps, la caméra et la direction solaire à chaque frame.

## Validation requise avant activation

Les tests Node vérifient les contrats JavaScript, les profils, les uniforms, la présence des fonctions shader et la restauration du matériau. Ils ne compilent pas le GLSL et ne valident pas le rendu GPU.

L’intégration à la surface principale reste donc volontairement en attente. Elle devra être évaluée dans un navigateur/WebGL avec des captures avant/après, en vérifiant :

1. compilation GLSL sur les GPU ciblés ;
2. ordre de rendu, transparence et profondeur ;
3. tone mapping, espaces colorimétriques et éclairage ;
4. cohérence des vagues visibles avec la simulation ;
5. coût GPU et stabilité des FPS sur PC et mobile ;
6. absence de régression sur les reflets, caustiques, sillages et contacts.

Le shader V3 actuel ne prétend pas fournir une réflexion d’environnement complète, une réfraction physique, des caustiques ni une mousse advectée par la simulation. Ces effets restent assurés par le rendu V2 actif jusqu’à validation de son remplacement.


## Mousse et sillages — détail haute fréquence dans la scène active

Le shader de course V2 actif utilise maintenant une troisième échelle de bruit dans le masque de mousse des vagues à mousse et dans celui des sillages. Cette variation fine, légèrement animée et décalée en diagonale, casse les aplats trop réguliers et donne des bords plus irréguliers aux filaments blancs. Elle ne modifie ni la hauteur des vagues, ni leur vitesse, ni les calculs de portance et de glisse.

Les deux nouveaux échantillonnages sont placés dans les branches shader déjà conditionnées par la présence de mousse ou de sillage. Leur coût doit néanmoins être contrôlé sur les profils Beau et mobiles lors des essais GPU. Le matériau optique expérimental V3 reste distinct et non activé.


## Mousse — transition de détail selon la distance

Les échantillons de bruit haute fréquence des crêtes et sillages sont maintenant réservés aux distances inférieures à 150 m, avec une atténuation progressive entre 70 et 150 m. Au-delà, le masque revient à ses deux échelles de bruit de base, dont les poids sont renormalisés. Cela évite les filaments trop fins et scintillants à l'horizon et supprime une lecture de texture par masque dans cette zone. La forme de la houle, les sillages physiques et la simulation ne sont pas modifiés. Le coût et la stabilité visuelle restent à mesurer sur navigateur et GPU réels.
