---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Lang/elements/wheel.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/wheel.png){ .add-icon } WHEEL

<div class="element-top" markdown>
![The WHEEL](../images/en/elements/wheel.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/wheel-osc.webp){ .window-part }](../images/en/elements/wheel-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/wheel-misc.webp){ .window-part }](../images/en/elements/wheel-misc.webp)
</div>

A ring that turns all the way round: a pan, a colour wheel, a position on a circle.

## Play it

Put your finger on the ring and turn around its centre. Crossing the top does not jump: the wheel follows your finger.

## What it sends

The same as a [FADER](fader.md): its position, a float from 0 to 1 by default, or the MIN - MAX range in the INTEGER and
FLOAT forms. See [OSC messages](../osc/messages.md#the-values-form).

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **TURNS** | how many turns go from MIN to MAX. 1 is one full turn; 4 gives finer control. |
| **MIN**, **MAX** | the range shown on the wheel, and sent with the INTEGER or FLOAT forms |
| **DEFAULT** | where it starts, and where [RESET](reset.md) brings it back |
| **SPRING BACK ON RELEASE** | it returns to its DEFAULT as soon as you let go |
| **GET OSC FEEDBACK** | what comes back at its address turns it, never sent back |

## DMX, MIDI and sensors

| | |
| --- | --- |
| **DMX** | one channel (two in [**16-BIT**](../glossary.md#16-bit)): see [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | a CC through [easyOSCNode](../glossary.md#easyoscnode), 0 to 127 |
| **SENSORS** | the [COMPASS](../sensors/compass.md) turns it like a needle: see [the compass tutorial](../tutorials/wheel-on-compass.md). Its SENSOR ON / OFF switch is the round button in its centre. |
