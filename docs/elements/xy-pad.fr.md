---
sources:
  - easyOSC/Controls/XYPadView.cs
  - easyOSC/Lang/elements/xypad.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/fr/add/xy-pad.png){ .add-icon } X/Y PAD

<div class="element-top" markdown>
![The X/Y PAD](../images/fr/elements/xy-pad.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/xy-pad-osc.webp){ .window-part }](../images/fr/elements/xy-pad-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/xy-pad-misc.webp){ .window-part }](../images/fr/elements/xy-pad-misc.webp)
</div>

Un carré avec deux valeurs : **X** en largeur, **Y** en hauteur (1 en haut). La position d'une caméra, la place d'un son
sur scène. En Bluetooth, il peut aussi être le trackpad de l'ordinateur.

## En jouer

Touchez-le n'importe où : le point saute sous votre doigt et le suit. Ses X et Y sont écrits dans son coin en haut à droite.

## Ce qu'il envoie

X et Y dans **un seul message**, deux floats de 0 à 1 par défaut, pour qu'ils arrivent toujours ensemble :
`/easyOSC/XY_PAD 0.25 0.8`. Chaque axe a sa propre VALEUR, sous les formes d'un fader : voir
[Les messages OSC](../osc/messages.md#the-values-form). Pour envoyer chaque axe à sa propre adresse, voir
[plusieurs messages](../osc/messages.md#several-messages).

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **MIN X**, **MAX X** · **MIN Y**, **MAX Y** | la plage de chaque axe, affichée sur le pad et envoyée avec les formes INTEGER ou FLOAT |
| **X PAR DÉFAUT** · **Y PAR DÉFAUT** | là où le point démarre, et là où [RESET](reset.md) le ramène |
| **RETOUR AU RELÂCHEMENT** | le point revient à sa valeur PAR DÉFAUT dès que vous le lâchez |
| **RECEVOIR LE RETOUR OSC** | ce qui revient à son adresse fait bouger le point, sans jamais être renvoyé |
| **UTILISER COMME TRACKPAD** | activé : il déplace le pointeur de l'ordinateur en BLUETOOTH. Un clic pour cliquer, un clic à deux doigts pour le clic droit, glisser à deux doigts pour défiler. Pas d'OSC tant qu'il est activé. |
| **VITESSE DE LA SOURIS** | la vitesse du pointeur, de 0.3x à 4.0x |
| **AFFICHER LES BOUTONS DE SOURIS SUR LE TRACKPAD** | GAUCHE et DROITE le long du bas du pad : gardez le doigt sur l'un et bougez un autre doigt pour faire glisser |

## DMX, MIDI et capteurs

| | |
| --- | --- |
| **DMX** | deux canaux, X puis Y (quatre en [**16 BITS**](../glossary.md#16-bit)) : voir [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | deux CC par [easyOSCNode](../glossary.md#easyoscnode) : X sur son numéro, Y sur le suivant |
| **CAPTEURS** | l'inclinaison ou le mouvement du téléphone peut faire bouger le point. **AXE** : **TOUS**, une seule source fait bouger les deux axes ; **SÉPARÉS**, chaque axe a la sienne. Son interrupteur CAPTEUR ON / OFF est sous le pad. |
