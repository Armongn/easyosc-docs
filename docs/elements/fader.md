---
sources:
  - easyOSC/Controls/FaderView.cs
  - easyOSC/Models/ControlKinds.cs
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/fader.png){ .add-icon } FADER

![The FADER](../images/en/elements/fader.webp){ .element-shot }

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
| **MIN**, **MAX** | the range shown on the fader, and sent with the INTEGER or FLOAT forms |
| **DEFAULT** | where it starts, and where RESET brings it back |
| **SPRING BACK ON RELEASE** | it returns to its DEFAULT as soon as you let go, in the time set beside it (**instant**, or longer). Off: it stays where you leave it. |
| **GRAB FOCUS** | on: the fader keeps a finger that started on it. Off: a finger sliding across sets each element it passes (the **⊙** of the selection bar). |
| **GET OSC FEEDBACK** | what comes back at its address moves it, never sent back |

**WHAT GOES OUT** shows an example, not a setting: *at 50 %, the screen reads ...*

## DMX, MIDI and sensors

| | |
| --- | --- |
| **DMX** | one channel (two in **16-BIT**): see [⚙️ DMX](../settings/dmx.md) |
| **MIDI** | a CC through easyOSCNode, 0 to 127 |
| **SENSORS** | a sensor can move it: see [the compass tutorial](../tutorials/wheel-on-compass.md). Its SENSOR ON / OFF switch takes one grid cell at its end. |

## Several at once

**+ ADD… › GRID OF CONTROLS… › FADER** puts a row or a grid of them on the tab, up to 12 × 12.
