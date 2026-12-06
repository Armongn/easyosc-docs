---
sources:
  - easyOSC/Controls/PadButton.cs
  - easyOSC/Views/EditControlPopup.Grid.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/elements/grid.txt
checked: c8d15ec5
---

# ![](../images/en/add/toggle.png){ .add-icon } TOGGLE

<div class="element-top" markdown>
![The TOGGLE](../images/en/elements/toggle.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/toggle-osc.webp){ .window-part }](../images/en/elements/toggle-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/toggle-misc.webp){ .window-part }](../images/en/elements/toggle-misc.webp)
</div>

A switch: one tap lights it, the next puts it out. A toggle has no border at rest, so it never looks like a
[TRIGGER](trigger.md).

## Play it

Tap it to light it, tap it again to put it out.

## What it sends

**ON** when it lights, **OFF** when it goes out: `1.0` and `0.0` by default. Its other forms, `1 / 0`, `"true" / "false"`,
`"on" / "off"`, the OSC types `T / F`, two values of your own or nothing, are on
[OSC messages](../osc/messages.md#the-values-form). A fixed argument added with **+ ARGUMENT** carries its own **ON**, **OFF**
or **BOTH**: tap it to say when it goes. A VALUE whose form is **CUSTOM** shows its two values, ON and OFF, in its own box.

**+ MESSAGE** adds a second message, sent at the same moments. From the second one, each message has its **SUFFIX**,
added at the end of the address (`/easyOSC/TOGGLE/led`); empty, it goes to the same address. A new message starts with the
arguments of a new TOGGLE; ✕ removes it.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **DEFAULT** · ON / OFF | how it sits at rest, and where [RESET](reset.md) brings it back. A toggle always snaps: it never eases. |
| **GET OSC FEEDBACK** | what comes back at its address lights it or puts it out, never sent back. With **VALUE THAT LIGHTS IT** (filled, at the tick, with what it sends at ON (or **LEARN** beside it: tap a message that came in, its first argument fills it)), that value lights it and any other puts it out; **SHOW THE TEXT RECEIVED** writes the last text under its name |

## DMX, MIDI and sensors

| | |
| --- | --- |
| **DMX** | one channel (two in [**16-BIT**](../glossary.md#16-bit)): see [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | a NOTE through [easyOSCNode](../glossary.md#easyoscnode): on when it lights, off when it goes out |
| **SENSORS** | **ASSIGN TO A SENSOR**: a sensor can drive it |

## EXCLUSIVE TOGGLES

**+ ADD… › EXCLUSIVE TOGGLES (one at a time)** puts a grid of toggles where only one is lit: a scene, a camera, a colour
preset. Double-click it in EDIT: its window sets the **WHOLE GRID**, or one button alone (tap it in **ARRAY**).

| Setting | What it does |
| --- | --- |
| **NAME · PREFIX** | the buttons' name: the prefix, then each button's number. **none**: the buttons are just numbered. |
| **EACH BUTTON IS** · A MESSAGE | each button sends to its own address, from its name |
| **EACH BUTTON IS** · AN ARGUMENT | every button sends to one address, its number first |
| **ALL BUTTONS CAN BE OFF** | off: one button is always on, and pressing it again does nothing |
| **DEFAULT · ON AT RESET** | the button RESET lights, or **none · all off** |
| **ARRAY** · COLUMNS × ROWS | the same footprint: the buttons resize.<br>Fewer: the last in BUTTON ORDER go.<br>More: copies of the last, numbered on. |
| **BUTTON ORDER · START** | where the numbering starts (a corner) and how it runs: vertical, horizontal, or a snake |
| **FIRST CHANNEL** | DMX: the buttons follow it in BUTTON ORDER, one channel each |

A name or a channel set on one button stays that button's own: renaming the whole grid overwrites the name, a new
BUTTON ORDER or ARRAY leaves the channel alone.
