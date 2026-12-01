---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-light.png){ .add-icon } LUMIÈRE

![Its settings in the EDIT window](../images/en/sensors/light.webp){ .phone-shot }

*lux*

Le capteur de lumière en façade, en lux, entre MIN et MAX. Sa courbe est LOG par défaut, comme l'œil voit la lumière.

**Pilote** un [FADER](../elements/fader.md), un [POTARD](../elements/knob.md) ou une [ROUE](../elements/wheel.md), et un axe d'un pad, d'un COLOUR ou d'une [SPHERE](../elements/sphere.md) réglé sur **AXE · SÉPARÉS**.

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois LUMIÈRE choisie :

| Réglage | Ce qu'il fait |
| --- | --- |
| **MIN**, **MAX** | la lumière, en lux, qui donne 0 % et 100 % |
| **POINT 0** | **FIXÉ** : SET HERE prend la mesure actuelle comme MAX (100 %), pour que la plage s'adapte à la salle ; la valeur peut ensuite être saisie à la main.<br>**À L'ACTIVATION** : la mesure prise quand l'élément s'active devient MAX. |
| la courbe | LOG par défaut ; cliquez dessus pour changer sa forme |

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
