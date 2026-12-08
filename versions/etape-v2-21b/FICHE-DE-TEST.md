# Fiche de test – Version v2-21b (le bateau de ski nautique du lac)

Version du 08.12.2026. Fichier : `index.html` (ou `foil-racer-v2-21b.zip`). À ouvrir dans **Chrome**. Elle contient tout ce qu'il y avait dans les versions v2-01 à v2-21a.

Pour être sûr d'avoir la bonne version : en bas de l'écran d'accueil, il est écrit **« V2 v2-21b bateau de ski nautique – 08.12.2026 »**.

**La v2-20 (gestes filmés) attend toujours tes 6 films.**

## Ce que tu as validé → ce qui est fait

| Ta décision (R31) | Fait ? |
|---|---|
| Au lac, un bateau de ski nautique | Fait : un bateau de wakeboard inventé (aucune marque) : coque basse blanche à bande rouge, pare-brise qui fait le tour, arceau noir d'où part la corde, plateforme de bain à l'arrière, moteur dans la coque. Un pilote et un passager qui surveille le skieur |
| … dont le sillage se surfe, comme au lagon | Fait : il longe la ligne droite (bouée 1 → 2) sur ta droite, comme le gros bateau de la course 1. Ses vagues sont exactement les mêmes : pompe pour en attraper une, puis elle te porte sans pomper |
| 3 courses du lac + Championnat d'Europe | **Pas encore** : v2-21c. Elle attend ta réponse sur les obstacles du lac (carte envoyée) |

## Choix que j'ai faits (pas dans tes réponses, à me dire si ça ne va pas)

– Le bateau tire un **wakeboarder** au bout d'une corde de 20 m. Il va et vient d'un côté à l'autre du sillage. Le toucher fait tomber, comme le bateau.
– Mesures d'un vrai bateau de wakeboard : 6,8 m de long. Une corde de wakeboard mesure 17 à 23 m, et le bateau tire à 29-39 km/h (source : evo.com, « Wakeboarding Towing Speed, Rope Length & How To Weight Your Boat »). Ici, 28,5 km/h : la vitesse des vagues du jeu, celle d'un wakeboarder débutant.
– Il est dessiné 1,3 fois plus grand, pour qu'on le voie bien de loin. Au lagon, la navette est dessinée 1,5 fois plus grande.
– Son moteur est plus grave que les moteurs hors-bord de la navette.
– L'annonce dit : « Un bateau de ski nautique va longer la ligne droite, sur ta droite ! ».

## Ce qui change dans le vol

**Rien au lagon.** Vérifié : entraînement et courses 1, 2, 3 du robot, les mêmes au centième que la v2-21a.

Au lac, la vague du bateau s'ajoute, comme dans la course 1 : le robot la surfe 12 à 13 s.

## Image avant / après

`comparaison-v2-21b.png`, avec la caméra du jeu :
– à 7 s, le bateau arrive du large ;
– à 16 s, tu surfes sa vague, avec le wakeboarder devant toi ;
– une vue de près, avec la caméra posée à côté du bateau.

## Le test (5 minutes)

| N° | Fais ceci | Tu dois voir |
|---|---|---|
| 1 | Course libre, flèches jusqu'à « Lac de montagne (aperçu) », puis Partir ! | Le texte d'info parle du bateau de ski nautique |
| 2 | Pars et pompe vers la bouée 1 | L'annonce du bateau de ski nautique, et le bateau qui arrive du large sur ta droite |
| 3 | Après la bouée 1, pompe pour rattraper ses vagues | « Tu surfes le sillage du bateau » : ça avance sans pomper, à 28 km/h |
| 4 | Regarde devant à droite | Le bateau, son arceau, la corde et le wakeboarder qui va et vient |
| 5 | Lagon, course 1 | Le gros bateau habituel (navette), rien de changé |

## Mesure de 30 s (R5 : une mesure pour chaque île)

La mesure du lac demandée pour la v2-21a peut se faire avec cette version : touche **I** pendant la course au lac, de préférence quand le bateau passe, puis envoie-moi la photo du panneau.

Critère : 58 images par seconde en moyenne, et une carte graphique sous 12 ms.

## Contrôles faits par Claude

| Contrôle | Résultat |
|---|---|
| Robot au lagon (entraînement, courses 1, 2, 3) | Identiques au centième à la v2-21a |
| Robot au lac (2 courses) | Il finit la course ; il surfe la vague du bateau 12 à 13 s ; aucune chute contre le bateau ou le wakeboarder |
| Images | `comparaison-v2-21b.png`, avec la caméra du jeu |
| Outil gardé | `outils/robot/bateau-ski.cjs` (images du bateau à des secondes choisies) |
| Erreurs du jeu | Aucune |
| **Pas vérifié** | Sur ton PC : la mesure de 30 s |

## Réglages

– `CONFIG.bateau.ski` : `longueur` 6,8 m, `largeur` 2,5 m, `corde` 20 m, `ecartSkieur` 3,5 m (le va-et-vient du wakeboarder), `periode` 9 s, `son` 68 Hz, couleurs du wakeboarder.
– `CONFIG.bateau.passages.lacEssai` : le passage au lac (`modele: 'ski'`, `taille` 1,3 ; vagues comme en course 1).
– `CONFIG.bateau.annonceSki` : le texte de l'annonce.

## Toujours en attente

– Ta réponse sur les obstacles du lac (carte) → v2-21c.
– Les 6 films pour la v2-20.
– Les mesures de 30 s des versions v2-04, v2-14, v2-15, v2-17, v2-18, v2-21a et v2-21b.

## Connu, pas corrigé

Au début de la course, l'annonce du bateau et « Sur la vague ! » peuvent s'afficher l'un sur l'autre. C'était déjà le cas en course 1 (signalé en v2-02).
