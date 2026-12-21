# Critique des menus de Foil Racer avec les règles d'Impeccable (16.12.2026)

Version regardée : `main` = v2-44d (contient v2-45d). Rien n'a été changé dans le jeu.
Images : `apercus/critique-menus/` (écrans actuels, téléphone, 4 avant/après).
Les « après » sont des **maquettes** : le vrai jeu, la même caméra, avec une feuille de style ajoutée le temps de la photo (`apercus/critique-menus/maquette.css`).

## Ce que j'ai fait

– Lu les règles d'Impeccable (outil de design pour Claude Code, licence Apache 2.0) : la « critique » (10 règles de Nielsen notées de 0 à 4, charge mentale, profils de joueurs, défauts classés P0 à P3) et la liste de ses 68 défauts connus (« slop »).
– Photographié 13 écrans sur PC (1920 × 1080) et 5 sur téléphone couché (892 × 412, comme la Galaxy A15).
– Pas fait : le détecteur automatique d'Impeccable (programme `npx impeccable detect`), bloqué sur ce serveur. J'ai vérifié ses règles à la main sur le code et les images.
– Hors critique : le vol, la 3D, l'affichage en course (HUD). Un seul point HUD noté pour info (F12).

## Note générale : 28 / 40 (« Bon »)

| # | Règle | Note | Point principal |
|---|---|---|---|
| 1 | On voit ce qui se passe | 3 | Ligne choisie bien visible. « ✔ 0/2 » de la carrière se lit « fait » (F10) |
| 2 | Langage du joueur | 3 | Français simple, tutoiement. « allongement 13,9 » parle aux connaisseurs seulement (voulu) |
| 3 | On peut revenir en arrière | 3 | Échap partout, Retour partout, confirmation avant d'effacer |
| 4 | Tout se ressemble | **2** | Deux styles différents (accueil peint / menus gris), 3 logos, le jaune veut dire « Partir » et « Retour » (F1, F2, F5) |
| 5 | Éviter les erreurs | 3 | Confirmation d'effacement, pseudo en double refusé |
| 6 | Tout est visible | 3 | Les aides de touches changent de place d'un écran à l'autre (F4) |
| 7 | Raccourcis | 3 | Clavier, souris, tactile, touches modifiables |
| 8 | Sobre, sans fouillis | **2** | Pavés de texte centrés sous les menus (F3), doublon du podium (F7) |
| 9 | Messages d'erreur | 3 | « Pas de connexion internet : le classement n'est pas visible. » clair |
| 10 | Aide | 3 | La Démo, les lignes d'aide |

## Ce qui marche bien (à garder)

– **L'accueil peint** : il a une vraie personnalité (titre penché, boutons biseautés cyan, aquarelle). C'est lui qui donne la direction pour le reste.
– **Les menus à gauche, la 3D vivante à droite** : on voit son coureur sur le ponton pendant qu'on le règle.
– **Tout marche au clavier seul** (↑ ↓ ← → Entrée Échap), et aussi à la souris et au doigt.

## Défauts, du plus important au moins important

| N° | Gravité | Où | Défaut | Correction proposée |
|---|---|---|---|---|
| F1 | P1 | Tous les menus sauf l'accueil | Deux jeux différents : l'accueil est sportif et peint ; dès qu'on clique, on tombe sur une carte gris-bleu arrondie, écriture normale, comme un logiciel. Impeccable : « le design doit appartenir à ce jeu-là ». | Même langage que l'accueil : titres en majuscules penchées, lignes biseautées bleu nuit, ligne choisie en cyan plein comme « JOUER », bord cyan (maquettes) |
| F2 | P1 | Options, Touches, Tout effacer | Un 3e logo (rond orange) qui ne ressemble ni au titre peint ni à la banderole. Il répète aussi le nom du jeu déjà vu. | Le retirer : titre seul « OPTIONS ». Le logo reste dans l'onglet du navigateur |
| F3 | P1 | Course libre, Ailes, Garage, Mon personnage | Pavés de 8 à 10 lignes centrées en petit (13 px) : description, météo, record, médailles, aile, niveau mélangés. Centré + long = dur à lire, surtout pour un enfant. | Une phrase de description, puis une petite fiche alignée à gauche : Météo · Parcours · Médailles · Ton record · Aile (maquette « Course libre ») |
| F4 | P2 | Tous les menus | Les aides de touches sont en haut (Perso, Ailes, Classement), en bas (Options, Touches) ou absentes (Course libre, Garage, Carrière), avec des mots différents. | Une seule ligne d'aide, toujours en bas, même format avec des touches dessinées : « ↑↓ choisir · ←→ changer · Entrée valider · Échap retour ». Cachée sur téléphone |
| F5 | P2 | Course libre, Ailes, Perso, Options, Garage | L'action principale (« Partir ! », « C'est parti ! », « Valider », « Rejouer ») n'est qu'en jaune, même taille que le reste ; « Retour » est aussi en jaune dans Options, Garage, Classement. | « Partir » = grande ligne avec ▶ ; « Retour » = petite ligne discrète « ‹ Retour », toujours en dernier |
| F6 | P2 | Options | « Volume général 100 % » passe sur 2 lignes (texte qui déborde), la ligne est plus haute que les autres. Même chose sur téléphone. | Libellé « Volume » et valeurs qui ne se coupent jamais |
| F7 | P2 | Podium | Mini-podium 2D (2-1-3) juste à côté du vrai podium 3D : il dit deux fois la même chose et pousse les boutons vers le bas. La note « ≈ temps estimé » s'affiche même quand aucun temps n'est estimé. | Enlever le mini-podium quand le podium 3D est là ; la note ≈ seulement s'il y a un ≈ |
| F8 | P2 | Menus | Émojis à la place d'icônes (🌍 ⚙️ ⌨️ 🔧 🔒 🏆) : ils changent de dessin selon l'ordinateur ou le téléphone. L'accueil a déjà de belles icônes blanches dessinées. | Réutiliser les icônes de l'accueil (engrenage, garage, cadenas, podium) ; enlever les autres |
| F9 | P2 | Téléphone | Textes d'aide très petits ; en Course libre la description est coupée et il faut faire défiler pour voir le bas. | Le passage F3 (fiche courte) règle la plus grande partie ; aide de touches cachée au tactile |
| F10 | P3 | Carrière | « ✔ 0/2 » : la coche fait croire que c'est fait. | « 0/2 dans les 3 premiers » sans coche, la coche seulement à 2/2 |
| F11 | P3 | Garage | Pour un nouveau joueur : 7 lignes « – 0 ★ » puis 6 objets fermés : un mur de zéros. | Montrer d'abord le prochain objet à gagner (« Encore 2 ★ pour la tenue Médaille »), puis la liste |
| F12 | P3 (pour info, HUD) | En course | Deux messages peuvent s'afficher en même temps et se chevaucher (« Une raie ! » et « Tu surfes la vague… »). | Hors périmètre : à traiter seulement si tu le veux |

## Joueurs types

– **Maël et un copain qui découvrent** : sur l'accueil, tout est clair. En Course libre, ils lisent « Partir ! » perdu entre 2 réglages et un pavé de texte : ils cherchent. Le mot « Normal » et « Difficulté » vont bien.
– **Le pratiquant pressé** (connaisseur) : Entrée-Entrée-Entrée marche, bien. Il veut voir d'un coup d'œil météo et temps à battre : aujourd'hui noyés dans le texte (F3).
– **Joueur sur téléphone** : textes trop petits, bas de carte coupé (F9).

## Plan proposé (si tu dis oui)

Un sujet par version, PC et téléphone ensemble, jeu en course jamais touché :

| Version | Contenu | Défauts |
|---|---|---|
| v2-46a | Habillage : titres, lignes biseautées, ligne choisie cyan, grand bouton ▶, « ‹ Retour » discret, plus de logo rond, icônes de l'accueil | F1, F2, F5, F6, F8 |
| v2-46b | Textes : fiches courtes (Course libre, Ailes, Garage, Perso), une ligne d'aide en bas partout, carrière « 0/2 » | F3, F4, F9, F10, F11 |
| v2-46c | Podium : sans mini-podium 2D, note ≈ seulement si besoin | F7 |

Contrôle à chaque version : photos avant/après avec la caméra du jeu, PC 1920 × 1080 et téléphone, robot (vol identique), aucun changement en course.

## Questions (recos en premier)

– **Q1 Style des menus** : A (reco) reprendre le style de l'accueil comme sur les maquettes ; B garder le style actuel et corriger seulement les textes et les petits défauts.
– **Q2 Logo rond orange** (Options, Touches, Tout effacer) : A (reco) l'enlever, titre seul ; B le remplacer par le titre peint en petit ; C le garder.
– **Q3 Textes sous les menus** : A (reco) une phrase + une fiche courte alignée à gauche ; B garder les phrases actuelles.
– **Q4 Aide des touches** : A (reco) une ligne fixe en bas de chaque menu, même format, cachée sur téléphone ; B laisser comme aujourd'hui.
– **Q5 Icônes** : A (reco) remplacer les émojis par les icônes blanches de l'accueil ; B garder les émojis.
– **Q6 Podium** : A (reco) enlever le mini-podium 2D et la note ≈ inutile ; B garder.
– **Q7 Enchaînement** : A (reco) v2-46a → b → c à la suite sans attendre ton OK entre chaque (arrêt si un souci) ; B une version, puis ton OK, puis la suivante.
