---
sources:
  - easyOSC/Lang/elements/keys.txt
  - easyOSC/Models/ControlCatalog.cs
checked: c8d15ec5
---

# ![](../images/en/add/keys.png){ .add-icon } KEYS

<div class="element-top" markdown>
![The KEYS](../images/en/elements/keys.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/keys-osc.webp){ .window-part }](../images/en/elements/keys-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/keys-misc.webp){ .window-part }](../images/en/elements/keys-misc.webp)
</div>

One button, one shortcut: **CTRL+ALT+W**, a media key, a function key, sent to a computer over Bluetooth. A program's
command on a button.

## Play it

Press it: the keys go down while you touch, and up when you let go, as a real key.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| [**KEYBOARD**](keyboard.md) / [**MEDIA**](../layouts/media.md) | a keyboard's keys, or a media key (play, volume...) |
| **HOLD** | the modifiers held: CTRL, ALT, SHIFT... |
| **KEY**, **KEY 2** | the key, and a second one after it |
| **DELAY** | off: the combination goes at once, as from a real keyboard. On: the modifiers first, the key after the delay, for software that reads a sequence. |

**WHAT GOES OUT** shows the combination: *Bluetooth keyboard: CTRL+ALT+W*.

## Before it works

Turn on **BLUETOOTH** in ⚙️ and pair the phone with the computer; the keyboard [layout](../layouts/edit.md) is set there too. Keys are drawn for
that layout: if the computer uses another, punctuation types other characters, like a real keyboard set to the wrong
layout.

!!! note "In the basic edition"
    A grid of KEYS buttons (**GRID OF CONTROLS…**) needs easyOSC Pro.
