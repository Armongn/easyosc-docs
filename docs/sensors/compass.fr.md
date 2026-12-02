---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/fr/sensors/icon-compass.png){ .add-icon } BOUSSOLE

![Its settings in the EDIT window](../images/fr/sensors/compass.webp){ .phone-shot }

*nord, 0-360°*

Le magnétomètre : la direction du téléphone, dans le sens horaire depuis le nord magnétique. Le nord magnétique est à quelques degrés, jusqu'à plus de 20°, du nord géographique selon l'endroit ; les enceintes et les structures en acier peuvent le fausser.

**Pilote** un [FADER](../elements/fader.md), un [POTARD](../elements/knob.md) ou une [ROUE](../elements/wheel.md), et un axe d'un pad, d'un COLOUR ou d'une [SPHERE](../elements/sphere.md) réglé sur **AXE · SÉPARÉS**.

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois BOUSSOLE choisie :

| Réglage | Ce qu'il fait |
| --- | --- |
| **POINT 0** | **FIXÉ** : SET HERE prend la lecture actuelle comme point 0, puis ajustez-la à la main.<br>**À L'ACTIVATION** : le point 0 est pris chaque fois que l'élément s'active, par son interrupteur de capteur ou les [CAPTEURS](../elements/sensors.md) de l'onglet.<br>**AUCUN** : la lecture est utilisée telle qu'elle arrive. |
| **GARDER LE CAP AU NORD** | activé : le pointeur reste sur le nord quand le téléphone tourne, comme l'aiguille d'une boussole, et ce qui sort le suit. Désactivé : la roue indique où pointe le téléphone, depuis le POINT 0. |
| **OFFSET** | avec GARDER LE CAP AU NORD : de -180 à +180°, dans le sens horaire depuis le nord. 90 pointe l'aiguille à l'est. |

Pas à pas : [Associer un capteur à un élément (une boussole sur la roue)](../tutorials/wheel-on-compass.md).

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
