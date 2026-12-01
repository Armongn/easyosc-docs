---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Models/ElementBuild.cs
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/knob.png){ .add-icon } POTARD

<div class="element-top" markdown>
![The KNOB](../images/en/elements/knob.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/knob-osc.webp){ .window-part }](../images/en/elements/knob-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/knob-misc.webp){ .window-part }](../images/en/elements/knob-misc.webp)
</div>

Un potentiomètre : une valeur sur un arc avec une butée de chaque côté, comme le bouton rotatif d'une console.

## En jouer

Posez votre doigt sur son anneau et tournez autour de son centre : l'aiguille suit votre doigt, et s'arrête à chaque bout.

## Ce qu'il envoie

La même chose qu'un [FADER](fader.md) : sa position, un float de 0 à 1 par défaut, ou la plage MIN - MAX dans les formes
INTEGER et FLOAT. Voir [Les messages OSC](../osc/messages.md#the-values-form).

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **MIN**, **MAX** | la plage affichée sur le potard, et envoyée avec les formes INTEGER ou FLOAT |
| **PAR DÉFAUT** | là où il démarre, et là où [RESET](reset.md) le ramène |
| **RETOUR AU RELÂCHEMENT** | il revient à sa valeur PAR DÉFAUT dès que vous le lâchez. Désactivé : il reste là où vous le laissez. |
| **GARDER LE FOCUS** | activé : le potard garde un doigt qui a commencé sur lui |
| **RECEVOIR LE RETOUR OSC** | ce qui revient à son adresse le fait tourner, sans jamais être renvoyé |

## DMX, MIDI et capteurs

| | |
| --- | --- |
| **DMX** | un canal (deux en [**16 BITS**](../glossary.md#16-bit)) : voir [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | un CC par [easyOSCNode](../glossary.md#easyoscnode), de 0 à 127 |
| **CAPTEURS** | un capteur peut le faire tourner ; son interrupteur CAPTEUR ON / OFF est le bouton rond en son centre |
