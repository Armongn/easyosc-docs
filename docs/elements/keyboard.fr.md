---
sources:
  - easyOSC/Controls/KeyboardElementView.cs
  - easyOSC/Lang/elements/keyboard.txt
checked: c8d15ec5
---

# ![](../images/fr/add/keyboard.png){ .add-icon } CLAVIER

<div class="element-top" markdown>
![The KEYBOARD](../images/fr/elements/keyboard.webp){ .element-shot }
[![Its EDIT window: OSC](../images/fr/elements/keyboard-osc.webp){ .window-part }](../images/fr/elements/keyboard-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/fr/elements/keyboard-misc.webp){ .window-part }](../images/fr/elements/keyboard-misc.webp)
</div>

Un clavier sur le [layout](../layouts/edit.md) : il tape sur un ordinateur en Bluetooth, ou envoie chaque touche en OSC.

## En jouer

Cliquez sur ses touches comme sur n'importe quel clavier.

## Ce qu'il envoie

=== "OSC"

    Chaque touche envoie `1` quand elle s'enfonce et `0` quand elle remonte. **MESSAGE** choisit comment :

    | MESSAGE | La touche A envoie |
    | --- | --- |
    | **UNE ADRESSE PAR TOUCHE** | `/NAME/a 1` : la touche dans l'adresse ; les symboles sont nommés, `/NAME/SLASH` |
    | **UNE ADRESSE, TOUCHE EN VALEUR** | `/NAME/Key "a" 1` : une seule adresse, la touche en valeur |

=== "BLUETOOTH"

    Activé : les touches tapent sur l'ordinateur via **BLUETOOTH**, dans la disposition de clavier réglée dans ⚙️. Des
    touches grises et un contour bleu le montrent. Pas d'OSC tant que c'est activé.

Pour le Bluetooth, le téléphone est d'abord appairé à l'ordinateur comme clavier : voir [⚙️ **BLUETOOTH**](../settings/bluetooth.md).
