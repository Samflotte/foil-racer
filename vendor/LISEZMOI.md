# Three.js dans Foil Racer

– `three.min.js` : Three.js r187 (paquet npm `three` 0.187.0), avec l'addon `Sky` (ciel physique et nuages), regroupés en un seul script classique qui crée la variable globale `THREE`. Licence MIT, texte complet dans `LICENSE-three.txt`.

– Pourquoi un paquet maison : depuis la r160, Three.js n'est plus livré en un seul script classique, seulement en modules découpés (`three.module.js` + `three.core.js`). Un seul script classique marche à coup sûr dans un fichier ouvert d'un double-clic (`file://`), sans réseau.

– Ce fichier ne change pas d'une étape à l'autre. On le refait seulement si on monte de version ou si on a besoin d'un autre addon (à ajouter dans `three-entree.js`).

Comment le refaire (sur le poste de développement, jamais dans le jeu livré) :

```
npm i three@0.187.0 esbuild@0.28.2
npx esbuild three-entree.js --bundle --minify --format=iife --global-name=THREE --target=es2020 --legal-comments=eof --outfile=three.min.js
```

Puis remettre en tête du fichier les 3 lignes de commentaire de licence.
