# Fiche – Foil Racer, version v2-45d

Version du 16.12.2026. En bas à droite de l'accueil : **« V2-45d Toutes les courses ouvertes – 16.12.2026 »**. Contient la v2-45c (vagues des bateaux par course), la v2-45b et la v2-45a.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| « Qu'on puisse déverrouiller toutes les courses pour qu'on puisse tout de suite sélectionner sa course » (ton choix : « Course libre toute ouverte ») | Fait : dans « Jouer », les 7 courses sont ouvertes dès le départ, même avec une sauvegarde neuve. Plus de cadenas 🔒 |
| La Carrière garde sa règle | Fait : Annecy s'ouvre avec les 3 premiers des 2 courses du lac, puis Bora Bora avec les 3 premiers des 2 courses d'Annecy |

– Le ✔ (course finie dans les 3 premiers) s'affiche toujours à côté des courses : c'est lui qui ouvre les lieux de la Carrière, que la course soit faite dans « Jouer » ou dans « Carrière ».
– Les messages « course 2 débloquée ! » au podium ont disparu (elles sont déjà ouvertes).
– Réglage : `CONFIG.carriere.courseLibreOuverte` (true = tout ouvert, false = comme avant).
– Rien d'autre ne change : vol, adversaires, médailles, classement mondial.

## Comment tester (2 minutes)

1. Ouvre le jeu (le site ou `index.html`) dans Chrome.
2. **Jouer** → ligne « Course » : fais défiler avec ← → ; les 7 courses n'ont aucun cadenas et « Partir ! » marche pour chacune.
3. **Carrière** : Annecy et Bora Bora restent fermés tant que tu n'as pas fini dans les 3 premiers des 2 courses du lieu d'avant.

## Aperçu

– `apercu-course-libre.png` : l'écran « Course libre » avec une sauvegarde neuve, Bora Bora – course 2 choisie et prête à partir.
