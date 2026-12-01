---
sources:
  - easyOSC/Controls/KeyboardElementView.cs
  - easyOSC/Lang/elements/keyboard.txt
checked: c8d15ec5
---

# ![](../images/en/add/keyboard.png){ .add-icon } KEYBOARD

<div class="element-top" markdown>
![The KEYBOARD](../images/en/elements/keyboard.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/keyboard-osc.webp){ .window-part }](../images/en/elements/keyboard-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/keyboard-misc.webp){ .window-part }](../images/en/elements/keyboard-misc.webp)
</div>

A keyboard on the [layout](../layouts/edit.md): it types into a computer over Bluetooth, or sends each key as OSC.

## Play it

Tap its keys as on any keyboard.

## What it sends

=== "OSC"

    Each key sends `1` when it goes down and `0` when it comes up. **MESSAGE** chooses how:

    | MESSAGE | The A key sends |
    | --- | --- |
    | **ONE ADDRESS PER KEY** | `/NAME/a 1`: the key in the address; symbols are named, `/NAME/SLASH` |
    | **ONE ADDRESS, KEY AS VALUE** | `/NAME/Key "a" 1`: one address, the key as a value |

=== "BLUETOOTH"

    On: the keys type on the computer through **BLUETOOTH**, in the keyboard layout set in ⚙️. Grey keys and a blue
    outline show it. No OSC while on.

For Bluetooth, the phone is paired with the computer as a keyboard first: see [⚙️ **BLUETOOTH**](../settings/bluetooth.md).
