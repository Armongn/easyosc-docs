---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/fr/sensors/icon-phone-clock.png){ .add-icon } HORLOGE DU TÉLÉPHONE

![Its settings in the EDIT window](../images/fr/sensors/phone-clock.webp){ .phone-shot }

*heure du jour*

L'horloge du téléphone : l'heure du jour, dans le fuseau horaire du téléphone, à la CADENCE de l'horloge, décalée de l'OFFSET. CAPTEUR ON : l'horloge l'affiche et PLAY l'envoie ; OFF : le temps propre de l'horloge.

**Pilote** un [TIMECODE](../elements/timecode.md), et seulement un TIMECODE.

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois HORLOGE DU TÉLÉPHONE choisie :

| Réglage | Ce qu'il fait |
| --- | --- |
| **OFFSET** | ajouté à l'heure du téléphone : `-01:00:00:00` recule d'une heure. Vide : l'heure du téléphone elle-même. |

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
