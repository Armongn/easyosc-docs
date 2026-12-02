---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/fr/sensors/icon-accelerometer-y.png){ .add-icon } ACCÉLÉROMÈTRE Y

![Its settings in the EDIT window](../images/fr/sensors/accelerometer-y.webp){ .phone-shot }

*inclinaison, haut vers soi / vers l'avant*

Penchez le haut du téléphone vers l'avant, puis revenez. Il garde sa position.

**Pilote** un [FADER](../elements/fader.md), un [POTARD](../elements/knob.md) ou une [ROUE](../elements/wheel.md), et un axe d'un pad, d'un COLOUR ou d'une [SPHERE](../elements/sphere.md) réglé sur **AXE · SÉPARÉS**.

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois ACCÉLÉROMÈTRE Y choisi :

| Réglage | Ce qu'il fait |
| --- | --- |
| **POINT 0** | **FIXÉ** : SET HERE prend la lecture actuelle comme point 0, puis ajustez-la à la main.<br>**À L'ACTIVATION** : le point 0 est pris chaque fois que l'élément s'active, par son interrupteur de capteur ou les [CAPTEURS](../elements/sensors.md) de l'onglet.<br>**AUCUN** : la lecture est utilisée telle qu'elle arrive. |

Ses lectures sont lissées par ⚙️ **LISSER L'ACCÉLÉROMÈTRE** : 0 = lectures brutes, 100 = une moyenne lente et lourde qui gomme les tremblements de la main.

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
