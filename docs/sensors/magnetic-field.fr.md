---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/fr/sensors/icon-magnetic-field.png){ .add-icon } CHAMP MAGNÉTIQUE

![Its settings in the EDIT window](../images/fr/sensors/magnetic-field.webp){ .phone-shot }

*un aimant dans la main*

L'intensité du champ mesurée par le magnétomètre : un petit aimant dans la main, plus il est proche plus ça monte, stable quand la main ne bouge pas. Le champ terrestre (25 à 65 µT) est le minimum, et le métal proche le fait varier.

**Pilote** un [FADER](../elements/fader.md), un [POTARD](../elements/knob.md) ou une [ROUE](../elements/wheel.md), et un axe d'un pad, d'un COLOUR ou d'une [SPHERE](../elements/sphere.md) réglé sur **AXE · SÉPARÉS**.

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois CHAMP MAGNÉTIQUE choisi :

| Réglage | Ce qu'il fait |
| --- | --- |
| **MIN** | 0 % de l'élément : juste au-dessus de ce qu'affiche la lecture aimant éloigné |
| **MAX** | 100 % : ce qu'il lit avec l'aimant au plus près. Un petit aimant à quelques cm donne des centaines de µT ; le capteur plafonne quelque part après 2000. |

**Quoi essayer** : un aimant dans la main, le téléphone immobile, approchez et éloignez : la lecture monte et descend. MIN juste au-dessus de la lecture aimant éloigné, MAX au plus près voulu. Gardez le même côté de l'aimant vers le téléphone.

En BETA.

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
