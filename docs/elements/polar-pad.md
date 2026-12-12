---
sources:
  - easyOSC/Controls/RadarPadView.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/en/add/polar-pad.png){ .add-icon } POLAR PAD

<div class="element-top" markdown>
![The POLAR PAD](../images/en/elements/polar-pad.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/polar-pad-osc.webp){ .window-part }](../images/en/elements/polar-pad-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/polar-pad-misc.webp){ .window-part }](../images/en/elements/polar-pad-misc.webp)
</div>

A round pad with two values: an **angle** around its centre and a **distance** from it. A sound turning around the
audience, a light's direction and strength.

## Play it

Touch it anywhere: the point jumps under your finger and follows it. Its angle and distance are written in its top right
corner. It stays round, whatever the shape of its box.

## What it sends

The angle and the distance in **one message**, two floats from 0 to 1 by default:

| Value | 0 | 1 |
| --- | --- | --- |
| **angle** | at 12 o'clock, growing clockwise | back at 12 o'clock: it wraps round |
| **distance** | the dead centre | the outer ring |

Each has its own VALUE, in the forms of a fader: see [OSC messages](../osc/messages.md#the-values-form).

## Its settings in EDIT

The settings of an [X/Y PAD](xy-pad.md), for the angle and the distance: **MIN ANGLE**, **MAX ANGLE** and **DEFAULT ANGLE** (0 to
360), **MIN DIST.**, **MAX DIST.** and **DEFAULT DIST.** (0 to 100), and one sensor for both or one each. Its rest place is the centre: with **SPRING BACK
ON RELEASE**, it returns there. **WHAT GOES OUT** shows an example, not a setting: *the screen reads 90° at a distance of
0.5*, from **PREVIEW ANGLE** and **PREVIEW DIST.**

## DMX, MIDI and sensors

| | |
| --- | --- |
| **DMX** | two channels, the angle then the distance (four in [**16-BIT**](../glossary.md#16-bit)): see [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | two CCs through [easyOSCNode](../glossary.md#easyoscnode): the angle on its number, the distance on the next |
| **SENSORS** | the phone's tilt can move the point, as on an X/Y PAD. Its SENSOR ON / OFF switch sits under the dial. |
