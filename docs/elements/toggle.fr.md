---
sources:
  - easyOSC/Controls/PadButton.cs
  - easyOSC/Views/EditControlPopup.Grid.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/elements/grid.txt
checked: c8d15ec5
---

# ![](../images/fr/add/toggle.png){ .add-icon } TOGGLE

<div class="element-top" markdown>
![The TOGGLE](../images/fr/elements/toggle.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/toggle-osc.webp){ .window-part }](../images/fr/elements/toggle-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/toggle-misc.webp){ .window-part }](../images/fr/elements/toggle-misc.webp)
</div>

Un interrupteur : un clic l'allume, le suivant l'éteint. Un toggle n'a pas de bordure au repos, et ne ressemble donc jamais à
un [TRIGGER](trigger.md).

## En jouer

Cliquez dessus pour l'allumer, cliquez à nouveau pour l'éteindre.

## Ce qu'il envoie

**ON** quand il s'allume, **OFF** quand il s'éteint : `1.0` et `0.0` par défaut. Ses autres formes, `1 / 0`,
`"true" / "false"`, `"on" / "off"`, les types OSC `T / F`, deux valeurs à vous ou rien, sont sur
[Les messages OSC](../osc/messages.md#the-values-form). Un argument fixe ajouté avec **+ ARGUMENT** porte son propre **ON**,
**OFF** ou **LES DEUX** : cliquez dessus pour dire quand il part. Une VALEUR de forme **CUSTOM** montre ses deux valeurs,
ON et OFF, dans sa propre case.

**+ MESSAGE** ajoute un second message, envoyé aux mêmes moments. Dès le second, chaque message a son **SUFFIXE**, ajouté à
la fin de l'adresse (`/easyOSC/TOGGLE/led`) ; vide, il part à la même adresse. Un nouveau message commence avec les arguments
d'un TOGGLE neuf ; ✕ le retire.

## Ses réglages en EDIT

| Réglage | Ce qu'il fait |
| --- | --- |
| **PAR DÉFAUT** · ON / OFF | son état au repos, et celui où [RESET](reset.md) le ramène. Un toggle change toujours d'un coup : jamais en douceur. |
| **RECEVOIR LE RETOUR OSC** | ce qui revient à son adresse l'allume ou l'éteint, sans jamais être renvoyé. Avec **VALEUR QUI L'ALLUME** (remplie, à la coche, avec ce qu'il envoie à ON (ou **LEARN** à côté : cliquez un message reçu, son premier argument la remplit)), cette valeur l'allume et toute autre l'éteint ; **AFFICHER LE TEXTE REÇU** écrit le dernier texte reçu sous son nom |

## DMX, MIDI et capteurs

| | |
| --- | --- |
| **DMX** | un canal (deux en [**16 BITS**](../glossary.md#16-bit)) : voir [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | une NOTE par [easyOSCNode](../glossary.md#easyoscnode) : on quand il s'allume, off quand il s'éteint |
| **CAPTEURS** | **ASSOCIER À UN CAPTEUR** : un capteur peut le piloter |

## TOGGLES EXCLUSIFS { #exclusive-toggles }

**+ AJOUTER… › TOGGLES EXCLUSIFS (un à la fois)** pose une grille de toggles où un seul est allumé : une scène, une caméra,
un preset de couleur. Double clic dessus en EDIT : sa fenêtre règle **TOUTE LA GRILLE**, ou un seul bouton (cliquez dessus
dans **MATRICE**).

| Réglage | Ce qu'il fait |
| --- | --- |
| **NOM · PRÉFIXE** | le nom des boutons : le préfixe, puis le numéro de chaque bouton. **aucun** : les boutons sont simplement numérotés. |
| **CHAQUE BOUTON EST** · UN MESSAGE | chaque bouton envoie à sa propre adresse, tirée de son nom |
| **CHAQUE BOUTON EST** · UN ARGUMENT | tous les boutons envoient à une seule adresse, leur numéro en premier |
| **TOUS LES BOUTONS PEUVENT ÊTRE ÉTEINTS** | désactivé : un bouton est toujours allumé, et appuyer à nouveau dessus ne fait rien |
| **PAR DÉFAUT · ALLUMÉ AU RESET** | le bouton que RESET allume, ou **aucun · tous éteints** |
| **MATRICE** · COLONNES × LIGNES | la même emprise : les boutons se redimensionnent.<br>Moins : les derniers de l'ORDRE DES BOUTONS partent.<br>Plus : des copies du dernier, numérotées à la suite. |
| **ORDRE DES BOUTONS · DÉPART** | où la numérotation commence (un coin) et comment elle avance : verticale, horizontale, ou en serpentin |
| **PREMIER CANAL** | DMX : les boutons le suivent dans l'ORDRE DES BOUTONS, un canal chacun |

Un nom ou un canal réglé sur un bouton reste propre à ce bouton : renommer toute la grille remplace le nom, un nouvel
ORDRE DES BOUTONS ou une nouvelle MATRICE ne touche pas au canal.
