---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/fr/sensors/icon-rotation.png){ .add-icon } ROTATION

![Its settings in the EDIT window](../images/fr/sensors/rotation.webp){ .phone-shot }

*tangage · visée · torsion*

L'accéléromètre et le gyroscope ensemble : les rotations du téléphone, tangage autour de X (rouge), visée autour de Y (vert), torsion autour de Z (bleu) ; la bille tourne avec le téléphone. Il RESTE là où vous vous arrêtez. Pas de nord : une lente dérive autour de la verticale, que le point 0 recentre.

Un capteur **3D**, pour les éléments en trois dimensions : il **pilote** une [SPHERE](../elements/sphere.md) ou un [COLOUR](../elements/colour.md), son R, son G et son B (**ASSOCIER AUX MOUVEMENTS DU TÉLÉPHONE**).

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois [ROTATION](rotation.md) choisie :

| Réglage | Ce qu'il fait |
| --- | --- |
| **POINT 0** | **FIXÉ** : SET HERE prend la lecture actuelle comme point 0, puis ajustez-la à la main.<br>**À L'ACTIVATION** : le point 0 est pris chaque fois que l'élément s'active, par son interrupteur de capteur ou les [CAPTEURS](../elements/sensors.md) de l'onglet.<br>**AUCUN** : la lecture est utilisée telle qu'elle arrive. |
| **INVERSER** | fait tourner un axe dans l'autre sens : ce que la sphère montre et envoie |

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
