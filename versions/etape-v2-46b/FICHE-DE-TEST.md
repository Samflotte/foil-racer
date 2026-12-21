# Fiche – Foil Racer, version v2-46b

Version du 21.12.2026. En bas à droite de l'accueil : **« V2-46b Menus en fiches – 21.12.2026 »**. Contient la v2-46a et toutes les versions d'avant. Fichiers : `index.html`, `index-test-lac-ouvert.html` ou `foil-racer-v2-46b.zip`. À ouvrir dans **Chrome**.

## Ta demande → ce qui est fait

| Ta demande | Fait ? |
|---|---|
| Q3 (reco A) : une phrase puis une fiche courte au lieu des pavés de texte | Fait : Course libre, Ailes, Garage, Mon personnage |
| Q4 (reco A) : une ligne d'aide des touches, toujours en bas | Fait : tous les menus (cachée sur téléphone) |
| Carrière : « ✔ 0/2 » se lisait « fait » | Fait : « top 3 : 0/2 », la coche seulement à 2/2 |

## Ce qui change (image : `avant-apres-textes.jpg`, caméra du jeu)

– **Course libre** : le nom du parcours en jaune, une phrase, puis une fiche : Météo, Parcours, Rivaux (course 1 de Bora Bora), Médailles, Ton record, Record du monde, Carrière, Aile, Niveau. Les mêmes informations qu'avant, rangées.
– **Ailes** : la phrase, les 3 jauges, puis Taille, Vitesse, À battre, Au garage.
– **Garage** : sous les étoiles, **le prochain objet à gagner** (« Prochain : Tenue Médaille · encore 2 ★ ») ; les courses n'apparaissent que quand elles t'ont rapporté une médaille.
– **Mon personnage** : une ligne au lieu de quatre.
– **Ligne d'aide** en bas de chaque menu, avec seulement les touches utiles sur cet écran (par exemple ↑↓ choisir · ←→ changer · Entrée valider · Échap retour).
– L'accueil peint, la course, le vol et le téléphone en course ne changent pas (robot identique). Réglages : `CONFIG.menus.fiches` et `CONFIG.menus.aide`.

## Ce que tu fais (2 minutes)

1. Ouvre le jeu dans Chrome, F11.
2. Jouer : fais défiler les 7 courses avec ← → et lis la fiche.
3. Garage, Mon personnage, Options : regarde la ligne d'aide en bas.
