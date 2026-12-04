---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/fr/sensors/icon-aim.png){ .add-icon } VISÉE

![Its settings in the EDIT window](../images/fr/sensors/aim.webp){ .phone-shot }

*pan et tilt*

Le gyroscope, les deux axes : visez à gauche et à droite (pan), inclinez vers le haut et le bas (tilt). Il RESTE là où vous vous arrêtez au lieu de revenir. Il dérive lentement ; le point 0 le recentre.

Un capteur **2D**, pour les éléments en deux dimensions : il **pilote** un [X/Y PAD](../elements/xy-pad.md) ou un [POLAR PAD](../elements/polar-pad.md) (**ASSOCIER AUX MOUVEMENTS DU TÉLÉPHONE**).

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois VISÉE choisie :

| Réglage | Ce qu'il fait |
| --- | --- |
| **POINT 0** | **FIXÉ** : SET HERE prend la lecture actuelle comme point 0, puis ajustez-la à la main.<br>**À L'ACTIVATION** : le point 0 est pris chaque fois que l'élément s'active, par son interrupteur de capteur ou les [CAPTEURS](../elements/sensors.md) de l'onglet.<br>**AUCUN** : la lecture est utilisée telle qu'elle arrive. |

Ses lectures sont lissées par ⚙️ **LISSER LE GYROSCOPE** : 0 = lectures brutes, 100 = une moyenne lente et lourde qui gomme les tremblements de la main.

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
