---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Models/ElementBuild.cs
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/knob.png){ .add-icon } KNOB

<div class="element-top" markdown>
![The KNOB](../images/en/elements/knob.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/knob-osc.webp){ .window-part }](../images/en/elements/knob-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/knob-misc.webp){ .window-part }](../images/en/elements/knob-misc.webp)
</div>

A potentiometer: one value on an arc with an end stop at each side, like a desk's rotary control.

## Play it

Put your finger on its ring and turn around its centre: the pointer follows your finger, and stops at each end.

## What it sends

The same as a [FADER](fader.md): its position, a float from 0 to 1 by default, or the MIN - MAX range in the INTEGER and
FLOAT forms. See [OSC messages](../osc/messages.md#the-values-form).

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **MIN**, **MAX** | the range shown on the knob, and sent with the INTEGER or FLOAT forms |
| **DEFAULT** | where it starts, and where [RESET](reset.md) brings it back |
| **SPRING BACK ON RELEASE** | it returns to its DEFAULT as soon as you let go. Off: it stays where you leave it. |
| **GRAB FOCUS** | on: the knob keeps a finger that started on it |
| **GET OSC FEEDBACK** | what comes back at its address turns it, never sent back |

## DMX, MIDI and sensors

| | |
| --- | --- |
| **DMX** | one channel (two in [**16-BIT**](../glossary.md#16-bit)): see [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | a CC through [easyOSCNode](../glossary.md#easyoscnode), 0 to 127 |
| **SENSORS** | a sensor can turn it; its SENSOR ON / OFF switch is the round button in its centre |
