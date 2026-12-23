# Fiche – Foil Racer, version v2-67 (pente plus forte, virages serrés)

Version du 23.12.2026, pour **Foil derrière bateau** et **Surf foil**. Elle contient la v2-66 (sept vagues et la géante). À ouvrir dans **Chrome**, puis Ctrl + F5.

| Ta demande | Fait ? |
|---|---|
| Sentir plus l'accélération avec la pente, derrière le bateau | Fait : 11 km/h en montant, 50 en descendant (13 et 41 avant) |
| Sentir plus l'accélération avec la pente, en surf foil | Fait : la descente pousse plus fort et plus vite, la montée freine plus |
| Pouvoir faire des virages plus serrés, dans les deux modes | Fait : garde la flèche appuyée, le virage se serre |

## Ce que tu fais (3 minutes)

1. Foil derrière bateau : une fois sur la vague, garde ↑ jusqu'en haut, puis ↓.
2. Sur la vague, tape → un petit coup, puis garde → appuyée : compare les deux virages.
3. Surf foil : descends avec ←, remonte en gardant →, et recommence.

## Ce que tu vérifies

– Sens-tu bien la différence entre la montée et la descente ?
– Le virage serré est-il assez serré, ou trop, pour Maël ?
– Restes-tu assez longtemps sur la vague ?

## Ce que j'ai choisi sans te demander

– Appui court : virage doux, comme avant. Flèche gardée : il se serre à fond en moins d'une demi-seconde.
– En surf, si tu montes trop longtemps sans vitesse, tu tombes, comme avant. Avec la pente plus forte, ça arrive un peu plus vite, surtout sur la géante.
– Les adversaires gardent leurs virages d'avant.

## Si le dosage ne te va pas (`CONFIG`)

– `viragesSerres` : `attente` et `montee` (temps avant de serrer), `penche` (la planche).
– `freestyle` : `pente` [en descendant, en montant], `glisseSerree` (virage serré, m/s sur le côté).
– `surf.glisse` : `pente` [en montant, en descendant], `poids`, `elanMax`, `serre` (virage serré, rad/s).

## Contrôles faits par Claude

– Robot : les 7 courses de la compétition sont identiques.
– Foil derrière bateau : attraper la première, la deuxième ou la troisième vague est aussi facile ou difficile qu'en v2-66 ; tuto complet.
– Surf foil : parties entières dans les trois niveaux, les passages dans le tube donnent les mêmes résultats à très peu près.
– Pas vérifié : la fluidité sur ton PC et un vrai téléphone.
