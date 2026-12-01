---
sources:
  - easyOSC/Controls/PadButton.cs
  - easyOSC/Models/ControlKinds.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/en/add/trigger.png){ .add-icon } TRIGGER

<div class="element-top" markdown>
![The TRIGGER](../images/en/elements/trigger.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/trigger-osc.webp){ .window-part }](../images/en/elements/trigger-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/trigger-misc.webp){ .window-part }](../images/en/elements/trigger-misc.webp)
</div>

Un bouton qui envoie quand vous appuyez dessus et à nouveau quand vous le lâchez : un GO, une cue, un flash. Un trigger a
toujours une bordure, et ne ressemble donc jamais à un [TOGGLE](toggle.md).

## En jouer

Appuyez dessus : il s'allume tant que votre doigt est dessus. Lâchez-le : il s'éteint.

## Ce qu'il envoie

Par défaut, `1.0` à l'appui et `0.0` au relâchement, à son [adresse](../osc/messages.md#the-address). **CE QUI SORT**
montre les deux : *APPUI `/easyOSC/TRIGGER ,f 1.0`, RELÂCHEMENT `/easyOSC/TRIGGER ,f 0.0`*.

Avec sa VALEUR envoyée en **INTEGER** ou en **FLOAT** ([ses formes](../osc/messages.md#the-values-form)), deux cases de plus :

| Réglage | Envoyé |
| --- | --- |
| **MAX · À L'APPUI** | la valeur envoyée à l'appui |
| **MIN · AU RELÂCHEMENT** | la valeur envoyée au relâchement |

Un argument fixe ajouté avec **+ ARGUMENT** porte son propre **APPUI**, **RELÂCHEMENT** ou **LES DEUX** : cliquez dessus
pour dire quand il part. La VALEUR part aux deux. Avec seulement l'appui ou seulement le relâchement choisi, CE QUI SORT le
dit : *Envoyé à l'appui seulement - rien au relâchement*.

## DMX, MIDI et capteurs

| | |
| --- | --- |
| **DMX** | un canal (deux en [**16 BITS**](../glossary.md#16-bit)) : voir [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | une NOTE par [easyOSCNode](../glossary.md#easyoscnode) : on à l'appui, off au relâchement |
| **CAPTEURS** | **ASSOCIER À UN CAPTEUR** : un capteur peut le piloter |
| **RECEVOIR LE RETOUR OSC** | non proposé : un trigger ne garde rien entre deux appuis |

## Plusieurs à la fois

**+ AJOUTER… › GRILLE DE CONTRÔLES… › [TRIGGER](trigger.md)** en pose une grille sur l'onglet, jusqu'à 12 × 12, chacun avec son propre
numéro.
