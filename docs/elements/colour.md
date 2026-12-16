---
sources:
  - easyOSC/Controls/ColourPadView.cs
  - easyOSC/Lang/elements/colour.txt
  - easyOSC/Lang/windows/arguments.txt
checked: 87affaa8
---

# ![](../images/en/add/colour.png){ .add-icon } COLOUR

<div class="element-top" markdown>
![The COLOUR](../images/en/elements/colour.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/colour-osc.webp){ .window-part }](../images/en/elements/colour-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/colour-misc.webp){ .window-part }](../images/en/elements/colour-misc.webp)
</div>

A [colour picker](../layouts/colour-picker.md) for a light or a program: a square for the shade and a strip for the hue. You choose a colour; it sends
red, green and blue, and white in RGBW.

## Play it

- **SQUARE**: the **strip** on its right, the hue, from red round to red again; the **square**, how strong the colour is
  (across) and how bright (up and down);
- **HUES**: the hue from left to right, the white at the foot; the brightness on the bar above;
- **FADERS**: one fader a channel.

A finger keeps the part it started on: sliding off the square into the strip does not change the hue.

## What it sends

Red, green and blue in **one message**, three floats from 0 to 1 by default: `/easyOSC/COLOUR 1.0 0.5 0.0`. Each channel
has its own VALUE: a float from 0 to 1, a DMX level (0 - 255) or a percentage. One message per channel is possible too:
see [OSC messages](../osc/messages.md#the-values-form).

## Its COLOUR section in EDIT

Above OSC:

| Setting | What it does |
| --- | --- |
| **SURFACE** | **SQUARE**, **HUES** or **FADERS** |
| **CHANNELS** | **RGB**, or **RGBW**: the white is the fourth value of the message |
| **WHITE** (RGBW) | **PURE**: the white takes the place of the red, green and blue it is made of. **RAW**: it is added to them near the white. **APART**: a slider of its own sets the white alone |
| **ORDER** | RGB, RBG, GRB, GBR, BRG or BGR, W before or after: for OSC and DMX, as the fixture reads them |

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **DEFAULT** | the colour it starts on, and [RESET](reset.md) returns it to. Blank means white. |
| **GET OSC FEEDBACK** | what comes back at its address sets the colour, never sent back |

## DMX and sensors

| | |
| --- | --- |
| **DMX** | three channels from its CHANNEL (four in RGBW), in its **ORDER** (its COLOUR section): it must match the fixture, or red and blue swap. See [⚙️ DMX](../settings/dmx.md). |
| **SENSORS** | **ASSIGN TO PHONE MOTION**.<br>**AXIS · ALL**: one source moves R, G and B together;<br>**SEPARATE**: each its own sensor. Its name band is its SENSOR ON / OFF switch. |
