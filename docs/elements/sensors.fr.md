---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Lang/windows/edit.txt
checked: c0ee6cf3
---

# ![](../images/en/add/sensors.png){ .add-icon } CAPTEURS

<div class="element-top" markdown>
![The SENSORS switch](../images/fr/elements/sensors.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/sensors-osc.webp){ .window-part }](../images/fr/elements/sensors-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/sensors-misc.webp){ .window-part }](../images/fr/elements/sensors-misc.webp)
</div>

Un seul interrupteur pour tout l'onglet : il active chaque élément de l'onglet piloté par un capteur, et les désactive. Un
par onglet.

Chaque capteur, ce qu'il lit et ses réglages : voir [Capteurs](../sensors/index.md).

## En jouer

Cliquez dessus : activé, les capteurs du téléphone font bouger les éléments qui leur sont associés ; désactivé, ils
s'arrêtent et les doigts les reprennent. **PAR DÉFAUT**, dans sa fenêtre : allumé ou éteint au repos, et là où [RESET](reset.md) le
ramène.

## Avec les interrupteurs des éléments eux-mêmes

Un élément associé à un capteur peut porter son propre interrupteur **CAPTEUR ON / OFF** (**AJOUTER UN INTERRUPTEUR DE
CAPTEUR À CE CONTRÔLE**, dans sa fenêtre). Sans lui, son capteur est toujours actif, ou activé par l'interrupteur CAPTEURS
de l'onglet quand l'onglet en a un.

Comment associer un capteur à un élément : [le tutoriel de la boussole](../tutorials/wheel-on-compass.md).

!!! note "Dans l'édition de base"
    Cet interrupteur demande easyOSC Pro : le + AJOUTER de l'édition de base ne l'a pas. Les capteurs qu'elle a sur vos éléments :
    [Capteurs](../sensors/index.md).
