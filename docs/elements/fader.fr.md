---
sources:
  - easyOSC/Controls/FaderView.cs
  - easyOSC/Models/ControlKinds.cs
  - easyOSC/Lang/windows/edit.txt
checked: a50051bc
---

# ![](../images/fr/add/fader.png){ .add-icon } FADER

<div class="element-top" markdown>
![The FADER](../images/fr/elements/fader.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/fader-osc.webp){ .window-part }](../images/fr/elements/fader-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/fader-misc.webp){ .window-part }](../images/fr/elements/fader-misc.webp)
</div>

Un curseur : une valeur, de son MIN à son MAX. Vertical par défaut ; **V|H** dans la
[barre de sélection](../layouts/edit.md#the-selection-bar) le couche sur le côté.

## En jouer

Touchez-le n'importe où : la poignée saute sous votre doigt et le suit. Pas besoin d'attraper la poignée d'abord.

## Ce qu'il envoie

Sa position, en float de 0 à 1 par défaut, quoi que disent MIN et MAX. Pour envoyer la plage MIN - MAX elle-même, en entier
ou en float, choisissez la forme de la VALEUR : voir [Les messages OSC](../osc/messages.md#the-values-form). Il envoie
pendant qu'il bouge.

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **MIN**, **MAX** | la plage affichée sur le fader (0 et 100 pour un nouveau), et envoyée avec les formes INTEGER ou FLOAT |
| **PAR DÉFAUT** | là où il démarre, et là où [RESET](reset.md) le ramène |
| **RETOUR AU RELÂCHEMENT** | activé : il revient à sa valeur PAR DÉFAUT dès que vous le lâchez. Désactivé : il reste exactement là où vous le laissez. |
| **GARDER LE FOCUS** | activé : le fader garde un doigt qui a commencé sur lui. Désactivé : un doigt qui glisse règle chaque élément qu'il traverse (le **⊙** de la [barre de sélection](../layouts/edit-bar.md#the-selection-bar)). |
| **LEARN** | à côté de **FORCER L'ADRESSE** : bougez le contrôle dans votre logiciel, touchez sa ligne - son adresse, son nombre comme VALEUR (INTEGER ou FLOAT comme reçu, MIN et MAX le plus petit et le plus grand reçus) et RECEVOIR LE RETOUR OSC coché. Voir [LEARN](../tips/learn.md). |
| **RECEVOIR LE RETOUR OSC** | ce qui revient à son adresse le fait bouger, sans jamais être renvoyé. Le PORT DE RÉCEPTION de [⚙️ OSC](../settings/osc.md) doit être activé. |

**CE QUI SORT** montre ce qui part, `/easyOSC/FADER ,f 0.0`, et un **APERÇU**, pas un réglage : *à 0 %, l'écran affiche 0*.

## DMX, MIDI et capteurs

| | |
| --- | --- |
| **DMX** | un canal (deux en [**16 BITS**](../glossary.md#16-bit)) : voir [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | un CC par [easyOSCNode](../glossary.md#easyoscnode), de 0 à 127 |
| **CAPTEURS** | un capteur peut le faire bouger : voir [le tutoriel de la boussole](../tutorials/wheel-on-compass.md). Son interrupteur CAPTEUR ON / OFF prend une case de la grille à son bout. |

## Plusieurs à la fois

**+ AJOUTER… › GRILLE DE CONTRÔLES… › [FADER](fader.md)** en pose une rangée ou une grille sur l'onglet, jusqu'à 12 × 12.
