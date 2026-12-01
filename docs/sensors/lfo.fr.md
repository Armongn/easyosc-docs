---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-lfo.png){ .add-icon } LFO

![Its settings in the EDIT window](../images/en/sensors/lfo.webp){ .phone-shot }

*lien vers un LFO*

Un élément [LFO](../elements/lfo.md) de l'onglet le pilote : ses temps, sur une courbe à lui, celle du LFO, copiée au moment du lien. Il bouge tant que ce LFO tourne et reste en place quand il s'arrête.

**Pilote** un [FADER](../elements/fader.md), un [POTARD](../elements/knob.md) ou une [ROUE](../elements/wheel.md), et un axe d'un pad, d'un COLOUR ou d'une [SPHERE](../elements/sphere.md) réglé sur **AXE · SÉPARÉS**.

## Ses réglages

Dans la [fenêtre EDIT](../layouts/edit-window.md) de l'élément, **CAPTEURS**, une fois LFO choisi :

| Réglage | Ce qu'il fait |
| --- | --- |
| **LIÉ À** | le LFO de l'onglet qu'il suit |
| **LIKE SOURCE LFO** | activé : sa courbe est celle du LFO, changez la courbe de ce LFO et tous les éléments qui la partagent suivent. Touchez sa courbe ici et elle devient la sienne. |
| **OFFSET** | où il se place dans son temps par rapport au LFO : 25 % de plus, c'est un quart de cycle en retard. Quatre éléments espacés d'un quart font un chenillard. |

!!! note "Dans l'édition de base"
    Les capteurs de l'édition de base ne pilotent que les onglets intégrés. Un capteur sur n'importe quel élément à vous demande easyOSC Pro.
