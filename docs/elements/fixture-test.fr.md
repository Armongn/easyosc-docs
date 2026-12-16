---
sources:
  - easyOSC/Controls/FinderView.cs
  - easyOSC/Controls/FixturePresetView.cs
  - easyOSC/Views/EditControlPopup.Fixture.cs
  - easyOSC/Lang/elements/fixture.txt
checked: 87affaa8
---

# ![](../images/en/add/fixture-test.png){ .add-icon } FIXTURE TEST

<div class="element-top" markdown>
![The FIXTURE TEST](../images/fr/elements/fixture-test.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/fixture-test-misc.webp){ .window-part }](../images/fr/elements/fixture-test-misc.webp)
</div>

Un testeur DMX sur votre téléphone : trouver quel projecteur répond sur quel canal, ou piloter une lumière, canal par canal,
pour la vérifier. **DMX seul, pas d'OSC.** Son DMX part là où [⚙️ DMX](../settings/dmx.md) l'envoie, en [Art-Net](../glossary.md#art-net) ou en [sACN](../glossary.md#sacn) ;
avec le DMX coupé là-bas, il n'envoie rien.

Son **TYPE**, dans sa fenêtre, en fait l'une de deux choses.

## TYPE · TEST

Deux encodeurs sur sa face : **UNIVERS** à gauche, **CANAL** à droite. Chacun a deux anneaux, comme sur un
[ENCODEUR](encoder.md) : l'extérieur fin (1 par cran), l'intérieur grossier (10 par cran). Cliquez sur un nombre pour le taper.

| Sur sa face | Ce qu'il fait |
| --- | --- |
| la barre de l'[univers](../glossary.md#universe) | l'univers dessiné comme une barre, les canaux envoyés remplis |
| **CANAUX** | 1, 3, ou un nombre à vous (de 1 à 256) |
| **VALEUR** | avec 1 canal : le niveau envoyé, de 0 à 255 |
| la couleur | avec 3 canaux : une couleur, son **ORDRE** (RGB, GRB, BGR...), son **DIMMER**, et **ARC-EN-CIEL**, animé ou non |
| **ON / OFF** | en haut à droite : envoie, ou pas |

Tournez CANAL jusqu'à ce qu'un projecteur s'allume : c'est son adresse.

Les encodeurs prennent au plus la moitié de la face ; les réglages dessous défilent quand ils ne tiennent pas : glissez vers
le haut ou le bas, en travers pour en régler un. Un nouveau est créé à sa plus petite taille.

Dans sa fenêtre : **SON BOUTON**, si l'**ARC-EN-CIEL** est **ANIMÉ** ; et dans RÉGLAGES DIVERS, **PAS** (celui de l'anneau intérieur, 10),
**PAS FIN** (celui de l'anneau extérieur, 1) et **CRANS PAR TOUR**, comme ceux d'un ENCODER.

## TYPE · PROJECTEUR

Une lumière, d'après sa propre fiche DMX : sa face donne à chaque partie son contrôle.

| Sur sa face | Pilote |
| --- | --- |
| le pad | PAN et [TILT](../sensors/tilt.md), en [16 bits](../glossary.md#16-bit), quand la lumière a les deux |
| le champ de couleur | sa couleur : toutes les cellules pareilles, ou, sur une lumière à plusieurs cellules, un **ARC-EN-CIEL** ou un **DÉGRADÉ** |
| les barres | tous les autres canaux, sous le nom donné par le fabricant, de 0 à 255. Glissez vers le haut ou le bas pour les faire défiler, en travers pour en régler une, ou cliquez. |

**MODÈLE** choisit la lumière : par famille (SPOT, DÉCOUPE, BEAM, WASH, STROBE, BARRE, PAR), dans l'**OPEN FIXTURE LIBRARY**
(cherchez un fabricant ou un projecteur), ou **LES VÔTRES**. **À LA MAIN** écrit une lumière à vous, une ligne par canal : son
ADRESSE (1 = son premier canal) et son NOM. PAN, TILT, R G B W, DIMMER et FIN sont reconnus. **IMPORTER…** en lit une
depuis un fichier. **FICHE DMX** : cochez ce qui va sur sa face.

## Sa plage

Les deux types testent une rangée de projecteurs, pas seulement un :

| Réglage | Ce qu'il fait |
| --- | --- |
| **DÉBUT PAR DÉFAUT** | l'UNIVERS et le CANAL du premier projecteur |
| **COMBIEN** · NOMBRE | un nombre de projecteurs, l'un après l'autre |
| **COMBIEN** · JUSQU'À | tous les projecteurs jusqu'à un canal de fin |
| **GAP UNIVERS**, **GAP CANAUX** | l'espace entre deux projecteurs |
| **APRÈS 512** | **UNIVERS SUIVANT** continue dans l'univers suivant ; **ARRÊT À 512** s'arrête là |
| **SUR SA FACE : DÉBUT et NOMBRE DE FIXTURES** | les deux sur l'élément lui-même : glissez une valeur, ou cliquez sur un côté pour un cran |

La fenêtre dit ce que cela couvre pendant que vous tapez : *24 canaux : de 1 à 24*.

!!! note "Dans l'édition de base"
    Un seul [FIXTURE TEST](fixture-test.md). Un deuxième demande easyOSC Pro.
