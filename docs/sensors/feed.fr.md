---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-feed.png){ .add-icon } FEED

![Its settings in the EDIT window](../images/fr/sensors/feed.webp){ .phone-shot }

*lien vers un feed*

Un élément [FEED](../elements/feed.md) de l'onglet le pilote, par sa PREMIÈRE VALEUR : le premier nombre qu'elle contient, sur le MIN - MAX propre à cet élément. Il bouge à chaque lecture du lien, et reste en place entre-temps.

**Pilote** un [FADER](../elements/fader.md), un [POTARD](../elements/knob.md) ou une [ROUE](../elements/wheel.md), et un axe d'un pad, d'un COLOUR ou d'une [SPHERE](../elements/sphere.md) réglé sur **AXE · SÉPARÉS**.

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois FEED choisi :

| Réglage | Ce qu'il fait |
| --- | --- |
| **LIÉ À** | le FEED de l'onglet qu'il suit |

!!! note "Dans l'édition de base"
    Sur un élément à vous, ce capteur demande easyOSC Pro.
