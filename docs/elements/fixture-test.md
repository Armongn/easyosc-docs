---
sources:
  - easyOSC/Controls/FinderView.cs
  - easyOSC/Controls/FixturePresetView.cs
  - easyOSC/Views/EditControlPopup.Fixture.cs
  - easyOSC/Lang/elements/fixture.txt
checked: 87affaa8
---

# ![](../images/en/add/fixture-test.png){ .add-icon } FIXTURE TEST

<div class="element-top" markdown>
![The FIXTURE TEST](../images/en/elements/fixture-test.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/en/elements/fixture-test-misc.webp){ .window-part }](../images/en/elements/fixture-test-misc.webp)
</div>

A DMX tester on your phone: find which fixture answers on which channel, or drive one light, channel by channel, to
check it. **DMX only, no OSC.** Its DMX goes where [⚙️ DMX](../settings/dmx.md) sends it, [Art-Net](../glossary.md#art-net) or [sACN](../glossary.md#sacn); with DMX off
there, it sends nothing.

Its **TYPE**, in its window, makes it one of two things.

## TYPE · FINDER

Two encoders on its face: **UNIVERSE** on the left, **CHANNEL** on the right. Each has two rings, as on an
[ENCODER](encoder.md): the outer one fine (1 a click), the inner one coarse (10 a click). Tap a number to type it.

| On its face | What it does |
| --- | --- |
| the [universe](../glossary.md#universe) bar | the universe drawn as a bar, the channels sent filled in |
| **CHANNELS** | 1, 3, or a number of your own (1 to 256) |
| **VALUE** | with 1 channel: the level sent, 0 to 255 |
| the colour | with 3 channels: a colour, its **ORDER** (RGB, GRB, BGR...), its **DIMMER**, and **RAINBOW**, animated or not |
| **ON / OFF** | top right: sends, or not |

Turn CHANNEL until a fixture lights: that is its address.

The encoders take half the face at most; the settings under them scroll when they do not fit: drag up or down, across to
set one. A new one is made at its smallest size.

In its window: **ITS BUTTON**, whether **RAINBOW** is **ANIMATED**; and in MISC SETTINGS **STEP** (the inner ring's, 10), **FINE STEP**
(the outer ring's, 1) and **TICKS PER TURN**, as an ENCODER's.

## TYPE · FIXTURE

One light, from its own DMX chart: its face gives each part its control.

| On its face | Drives |
| --- | --- |
| the pad | PAN and [TILT](../sensors/tilt.md), in [16 bits](../glossary.md#16-bit), when the light has both |
| the colour field | its colour: every cell the same, or, on a light of several cells, a **RAINBOW** or a **GRADIENT** |
| the bars | every other channel, by its maker's name, 0 to 255. Drag up or down to scroll them, across to set one, or tap. |

**MODEL** chooses the light: by family (SPOT, PROFILE, BEAM, WASH, STROBE, BAR, PAR), from the **OPEN FIXTURE LIBRARY**
(search a maker or a light), or **YOURS**. **BY HAND** writes a light of your own, a row per channel: its ADDRESS (1 = its
first channel) and its NAME. PAN, TILT, R G B W, DIMMER and FINE are recognised. **IMPORT…** reads one from a file.
**DMX CHART**: tick what goes on its face.

## Its range

Both types test a row of fixtures, not only one:

| Setting | What it does |
| --- | --- |
| **DEFAULT START** | the first fixture's UNIVERSE and CHANNEL |
| **HOW MANY** · NUMBER | a number of fixtures, one after another |
| **HOW MANY** · UP TO | every fixture up to an end channel |
| **GAP UNIVERSES**, **GAP CHANNELS** | the space between two fixtures |
| **PAST 512** | **NEXT UNIVERSE** goes on in the next universe; **STOP AT 512** stops there |
| **ON ITS FACE: START and NUMBER OF FIXTURES** | both on the element itself: drag a value, or tap one side for a step |

The window says what this covers as you type: *24 channels: 1 to 24*.

!!! note "In the basic edition"
    One FIXTURE TEST. A second needs easyOSC Pro.
