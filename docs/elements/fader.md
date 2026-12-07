---
sources:
  - easyOSC/Controls/FaderView.cs
  - easyOSC/Models/ControlKinds.cs
  - easyOSC/Lang/windows/edit.txt
checked: a50051bc
---

# ![](../images/en/add/fader.png){ .add-icon } FADER

<div class="element-top" markdown>
![The FADER](../images/en/elements/fader.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/fader-osc.webp){ .window-part }](../images/en/elements/fader-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/fader-misc.webp){ .window-part }](../images/en/elements/fader-misc.webp)
</div>

A slider: one value, from its MIN to its MAX. Upright by default; **V|H** in the
[selection bar](../layouts/edit.md#the-selection-bar) lays it on its side.

## Play it

Touch it anywhere: the handle jumps under your finger and follows it. You do not have to catch the handle first.

## What it sends

Its position, as a float from 0 to 1 by default, whatever MIN and MAX say. To send the MIN - MAX range itself, as an
integer or a float, choose the VALUE's form: see [OSC messages](../osc/messages.md#the-values-form). It sends as it moves.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **MIN**, **MAX** | the range shown on the fader (0 and 100 for a new one), and sent with the INTEGER or FLOAT forms |
| **DEFAULT** | where it starts, and where [RESET](reset.md) brings it back |
| **SPRING BACK ON RELEASE** | on: it returns to its DEFAULT as soon as you let go. Off: it stays exactly where you leave it. |
| **GRAB FOCUS** | on: the fader keeps a finger that started on it. Off: a finger sliding across sets each element it passes (the **⊙** of the [selection bar](../layouts/edit-bar.md#the-selection-bar)). |
| **GET OSC FEEDBACK** | what comes back at its address moves it, never sent back. The RECEIVE PORT of [⚙️ OSC](../settings/osc.md) must be on. |
| **LEARN** | beside **FORCE ADDRESS**: move the control in your program, tap its line - its address, its number as the VALUE (INTEGER or FLOAT as heard, MIN and MAX the smallest and largest heard) and GET OSC FEEDBACK on. See [LEARN](../tips/learn.md). |

**WHAT GOES OUT** shows what goes, `/easyOSC/FADER ,f 0.0`, and a **PREVIEW**, not a setting: *at 0 %, the screen reads 0*.

## DMX, MIDI and sensors

| | |
| --- | --- |
| **DMX** | one channel (two in [**16-BIT**](../glossary.md#16-bit)): see [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | a CC through [easyOSCNode](../glossary.md#easyoscnode), 0 to 127 |
| **SENSORS** | a sensor can move it: see [the compass tutorial](../tutorials/wheel-on-compass.md). Its SENSOR ON / OFF switch takes one grid cell at its end. |

## Several at once

**+ ADD… › GRID OF CONTROLS… › FADER** puts a row or a grid of them on the tab, up to 12 × 12.
