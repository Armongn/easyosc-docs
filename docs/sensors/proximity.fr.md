---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-proximity.png){ .add-icon } PROXIMITÉ

![Its settings in the EDIT window](../images/en/sensors/proximity.webp){ .phone-shot }

*proche · loin*

Le capteur de proximité, près de l'écouteur : proche vaut un appui, loin un relâchement.

**Pilote** un [TRIGGER](../elements/trigger.md) ou un [TOGGLE](../elements/toggle.md).

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois PROXIMITÉ choisie :

| Réglage | Ce qu'il fait |
| --- | --- |
| **COMPORTEMENT** · BASCULER À L'APPROCHE | un TOGGLE bascule chaque fois que quelque chose s'approche |
| **COMPORTEMENT** · ON TANT QUE PROCHE | allumé tant que quelque chose est proche, éteint quand il s'en va |
| **HOLD-OFF** | après chaque changement, le capteur est ignoré pendant ce temps, pour qu'une main à la limite de sa portée ne le fasse pas clignoter |

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
