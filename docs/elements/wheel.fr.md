---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Lang/elements/wheel.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/fr/add/wheel.png){ .add-icon } ROUE

<div class="element-top" markdown>
![The WHEEL](../images/fr/elements/wheel.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/wheel-osc.webp){ .window-part }](../images/fr/elements/wheel-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/wheel-misc.webp){ .window-part }](../images/fr/elements/wheel-misc.webp)
</div>

Un anneau qui fait le tour complet : un pan, une roue de couleurs, une position sur un cercle.

## En jouer

Posez votre doigt sur l'anneau et tournez autour de son centre. Passer par le haut ne fait pas de saut : la roue suit votre
doigt.

## Ce qu'elle envoie

La même chose qu'un [FADER](fader.md) : sa position, un float de 0 à 1 par défaut, ou la plage MIN - MAX dans les formes
INTEGER et FLOAT. Voir [Les messages OSC](../osc/messages.md#the-values-form).

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **TOURS** | combien de tours vont de MIN à MAX. 1 est un tour complet ; 4 donne un contrôle plus fin. |
| **MIN**, **MAX** | la plage affichée sur la roue, et envoyée avec les formes INTEGER ou FLOAT |
| **PAR DÉFAUT** | là où elle démarre, et là où [RESET](reset.md) la ramène |
| **RETOUR AU RELÂCHEMENT** | elle revient à sa valeur PAR DÉFAUT dès que vous la lâchez |
| **RECEVOIR LE RETOUR OSC** | ce qui revient à son adresse la fait tourner, sans jamais être renvoyé |

## DMX, MIDI et capteurs

| | |
| --- | --- |
| **DMX** | un canal (deux en [**16 BITS**](../glossary.md#16-bit)) : voir [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | un CC par [easyOSCNode](../glossary.md#easyoscnode), de 0 à 127 |
| **CAPTEURS** | la [BOUSSOLE](../sensors/compass.md) la fait tourner comme une aiguille : voir [le tutoriel de la boussole](../tutorials/wheel-on-compass.md). Son interrupteur CAPTEUR ON / OFF est le bouton rond en son centre. |
