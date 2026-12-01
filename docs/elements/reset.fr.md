---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/reset.png){ .add-icon } RESET

<div class="element-top" markdown>
![The RESET](../images/en/elements/reset.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/reset-osc.webp){ .window-part }](../images/en/elements/reset-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/reset-misc.webp){ .window-part }](../images/en/elements/reset-misc.webp)
</div>

Un bouton qui remet chaque élément de l'onglet à sa valeur par défaut : les faders à leur place, les toggles au repos, les
horloges à leur départ. Un par onglet. Il n'envoie rien de lui-même : les éléments qu'il bouge envoient en bougeant.

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **TRANSITION DU RESET** | le temps que met chaque élément de l'onglet à revenir quand on appuie dessus : de 0 à 2000 ms, 0 = instantané |

## Ce que fait chaque élément à un RESET

Dans la fenêtre de chaque élément, **DIVERS** :

| Réglage | Ce qu'il fait |
| --- | --- |
| **LE BOUTON RESET REMET LES VALEURS PAR DÉFAUT** | activé : [RESET](reset.md) le ramène. Désactivé : RESET le laisse exactement où il est. |
| **LE BOUTON RESET DÉSACTIVE LE CAPTEUR** | activé : RESET coupe son capteur, puis le ramène à sa valeur par défaut. Désactivé : RESET laisse son capteur actif. |
