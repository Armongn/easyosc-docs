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
![The TRIGGER](../images/fr/elements/trigger.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/trigger-osc.webp){ .window-part }](../images/fr/elements/trigger-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/trigger-misc.webp){ .window-part }](../images/fr/elements/trigger-misc.webp)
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

**+ MESSAGE** ajoute un second message, envoyé aux mêmes moments. Dès le second, chaque message a son **SUFFIXE**, ajouté à
la fin de l'adresse (`/easyOSC/TRIGGER/led`) ; vide, il part à la même adresse. Un nouveau message commence avec les arguments
d'un TRIGGER neuf ; ✕ le retire.

## Relâcher en douceur : RELÂCHÉ { #release }

Dans **RÉGLAGES DIVERS**, **RELÂCHÉ** : lâché, sa VALEUR redescend de MAX à MIN en ce temps (jusqu'à 10 s), selon la
**COURBE**, en OSC et DMX ; 0 = aussitôt. Un nouvel appui remonte aussitôt ; la note MIDI s'arrête au lâcher. Pas sur un
TRIGGER qui fait une action de l'app (RESET, [NAVIGATION](navigation.md), [MEMORY](memory.md)).

## DMX, MIDI et capteurs

| | |
| --- | --- |
| **DMX** | un canal (deux en [**16 BITS**](../glossary.md#16-bit)) : voir [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | une NOTE par [easyOSCNode](../glossary.md#easyoscnode) : on à l'appui, off au relâchement |
| **CAPTEURS** | **ASSOCIER À UN CAPTEUR** : un capteur peut le piloter |
| **RECEVOIR LE RETOUR OSC** | un message qui revient à son adresse le fait clignoter, sans jamais être renvoyé. Avec **VALEUR QUI L'ALLUME** (remplie, à la coche, avec ce qu'il envoie à l'appui (ou **LEARN** à côté : cliquez un message reçu, son premier argument la remplit)), cette valeur l'allume et toute autre l'éteint ; **AFFICHER LE TEXTE REÇU** écrit le dernier texte reçu sous son nom |

## Plusieurs à la fois

**+ AJOUTER… › GRILLE DE CONTRÔLES… › [TRIGGER](trigger.md)** en pose une grille sur l'onglet, jusqu'à 12 × 12, chacun avec son propre
numéro.
