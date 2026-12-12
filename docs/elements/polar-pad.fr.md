---
sources:
  - easyOSC/Controls/RadarPadView.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/fr/add/polar-pad.png){ .add-icon } POLAR PAD

<div class="element-top" markdown>
![The POLAR PAD](../images/fr/elements/polar-pad.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/polar-pad-osc.webp){ .window-part }](../images/fr/elements/polar-pad-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/polar-pad-misc.webp){ .window-part }](../images/fr/elements/polar-pad-misc.webp)
</div>

Un pad rond avec deux valeurs : un **angle** autour de son centre et une **distance** depuis le centre. Un son qui tourne
autour du public, la direction et la force d'une lumière.

## En jouer

Touchez-le n'importe où : le point saute sous votre doigt et le suit. Son angle et sa distance sont écrits dans son coin en
haut à droite. Il reste rond, quelle que soit la forme de son cadre.

## Ce qu'il envoie

L'angle et la distance dans **un seul message**, deux floats de 0 à 1 par défaut :

| Valeur | 0 | 1 |
| --- | --- | --- |
| **angle** | à midi, croissant dans le sens horaire | de retour à midi : il fait le tour |
| **distance** | le centre exact | l'anneau extérieur |

Chacune a sa propre VALEUR, sous les formes d'un fader : voir [Les messages OSC](../osc/messages.md#the-values-form).

## Ses réglages en EDIT

Les réglages d'un [X/Y PAD](xy-pad.md), pour l'angle et la distance : **MIN ANGLE**, **MAX ANGLE** et **ANGLE PAR DÉFAUT** (de 0 à
360), **MIN DIST.**, **MAX DIST.** et **DIST. PAR DÉFAUT** (de 0 à 100), et un capteur pour les deux ou un chacun. Sa place de repos est le centre : avec **RETOUR AU
RELÂCHEMENT**, il y revient. **CE QUI SORT** montre un exemple, pas un réglage : *l'écran affiche 90° à une distance de
0.5*, d'après **APERÇU ANGLE** et **APERÇU DIST.**

## DMX, MIDI et capteurs

| | |
| --- | --- |
| **DMX** | deux canaux, l'angle puis la distance (quatre en [**16 BITS**](../glossary.md#16-bit)) : voir [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | deux CC par [easyOSCNode](../glossary.md#easyoscnode) : l'angle sur son numéro, la distance sur le suivant |
| **CAPTEURS** | l'inclinaison du téléphone peut faire bouger le point, comme sur un X/Y PAD. Son interrupteur CAPTEUR ON / OFF est sous le cadran. |
