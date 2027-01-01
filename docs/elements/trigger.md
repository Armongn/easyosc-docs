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
![The TRIGGER](../images/en/elements/trigger.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/trigger-osc.webp){ .window-part }](../images/en/elements/trigger-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/trigger-misc.webp){ .window-part }](../images/en/elements/trigger-misc.webp)
</div>

A button that sends when you press it and again when you let go: a GO, a cue, a flash. A trigger always has a border, so
it never looks like a [TOGGLE](toggle.md).

## Play it

Press it: it lights while your finger is on it. Let go: it goes out.

## What it sends

By default, `1.0` on press and `0.0` on release, at its [address](../osc/messages.md#the-address). **WHAT GOES OUT**
shows both: *PRESS `/easyOSC/TRIGGER ,f 1.0`, RELEASE `/easyOSC/TRIGGER ,f 0.0`*.

With its VALUE sent as an **INTEGER** or a **FLOAT** ([its forms](../osc/messages.md#the-values-form)), two more boxes:

| Setting | Sent |
| --- | --- |
| **MAX · ON PRESS** | the value sent on press |
| **MIN · ON RELEASE** | the value sent on release |

A fixed argument added with **+ ARGUMENT** carries its own **PRESS**, **RELEASE** or **BOTH**: tap it to say when it
goes. The VALUE goes at both. With only press or only release chosen, WHAT GOES OUT says it: *Sent on press only - nothing
on release*.

**+ MESSAGE** adds a second message, sent at the same moments. From the second one, each message has its **SUFFIX**,
added at the end of the address (`/easyOSC/TRIGGER/led`); empty, it goes to the same address. A new message starts with the
arguments of a new TRIGGER; ✕ removes it.

## Let go slowly: RELEASE { #release }

In **MISC SETTINGS**, **RELEASE**: let go, its VALUE goes down from MAX to MIN in this time (up to 10 s), along the
**CURVE**, on OSC and DMX; 0 = at once. A new press goes back up at once; the MIDI note stops as you let go. Not on a
TRIGGER that does something of the app's own (RESET, [NAVIGATION](navigation.md), [MEMORY](memory.md)).

## DMX, MIDI and sensors

| | |
| --- | --- |
| **DMX** | one channel (two in [**16-BIT**](../glossary.md#16-bit)): see [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | a NOTE through [easyOSCNode](../glossary.md#easyoscnode): on at press, off at release |
| **SENSORS** | **ASSIGN TO A SENSOR**: a sensor can drive it |
| **GET OSC FEEDBACK** | a message that comes back at its address flashes it, never sent back. With **VALUE THAT LIGHTS IT** (filled, at the tick, with what it sends at its press (or **LEARN** beside it: tap a message that came in, its first argument fills it)), that value lights it and any other puts it out; **SHOW THE TEXT RECEIVED** writes the last text under its name |

## Several at once

**+ ADD… › GRID OF CONTROLS… › TRIGGER** puts a grid of them on the tab, up to 12 × 12, each with its own number.
