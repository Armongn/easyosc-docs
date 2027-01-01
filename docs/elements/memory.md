---
sources:
  - easyOSC/Views/EditControlPopup.Memory.cs
  - easyOSC/Controls/PadButton.Memory.cs
  - easyOSC/Models/Memory.cs
  - easyOSC/Lang/elements/memory.txt
checked: 571b9a76
---

# ![](../images/en/add/memory.png){ .add-icon } MEMORY

<div class="element-top" markdown>
![The MEMORY](../images/en/elements/memory.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/memory-osc.webp){ .window-part }](../images/en/elements/memory-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/memory-misc.webp){ .window-part }](../images/en/elements/memory-misc.webp)
</div>

A button that keeps the values of a layout and calls them all back: one for the intro, one for the verse, one for the chorus.
As many as you like on a layout. Everything else is a [TRIGGER](trigger.md)'s: its colour, its image, its text, DMX, MIDI, the sensors.

## Make one

1. Set your elements as you want them.
2. **EDIT**, then + ADD, **MEMORY**.
3. Double tap it and touch **CAPTURE THE VALUES**, then **UPDATE**.

Out of EDIT, tap it: every element goes back to its value, and sends on the way. An element you take in the meantime stays under your finger.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **WHAT IT KEEPS** | **THE WHOLE LAYOUT**, or **A SELECTION**: tick the elements it calls back |
| **CAPTURE THE VALUES** | takes the values of now; the line under it says which elements are kept |
| **TRANSITION** | the time each element takes to reach its value, 0 to 10 s. 0: at once. Its **CURVE** under it: how it gets there |
| **HOLD TO CAPTURE** | off at first. On: the button held for a second captures again, without EDIT; a tap still calls back |
| **SWITCH THE SENSORS OFF** | on at first, as [RESET](reset.md) does: a sensor left on would take the value back |
| **SEND OSC** | off at first: it only calls its values back. On: it sends as a TRIGGER |

## What it keeps

The value of a fader, a knob, a wheel, an encoder, a pad, a colour, a sphere, a toggle, an LFO's ON, a FIXTURE TEST's light.
Never an action: a TRIGGER, a TCP button, an INFRARED key, KEYS, a STACK. Nor a TIMECODE, which runs.

## From a STACK

A line of a [STACK](stack.md) that plays a MEMORY calls it back: a whole show, one state after the other.
