---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Lang/elements/encoder.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/en/add/encoder.png){ .add-icon } ENCODER

<div class="element-top" markdown>
![The ENCODER](../images/en/elements/encoder.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/encoder-osc.webp){ .window-part }](../images/en/elements/encoder-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/encoder-misc.webp){ .window-part }](../images/en/elements/encoder-misc.webp)
</div>

A ring with no end that sends steps, like a lighting desk's encoder: the program adds them up.

## Play it

Turn its ring around its centre: each **tick** sends a step, clockwise up, back down. It never springs back: it has no
home to return to.

With **INNER RING** on, it has two rings: the inner one coarse, the outer one fine. Both send the same messages.

## What it sends

At each tick, by default, what it turned: `+1` clockwise, `-1` back. The program adds it up, as with its own encoder.
Its forms, **RELATIVE** (what the tick turned) or **ABSOLUTE** (the value reached), as a float, an integer or a text, are on
[OSC messages](../osc/messages.md#the-values-form).

A fixed argument added with **+ ARGUMENT** says when it goes: **ALWAYS**, **POSITIVE** (a tick clockwise), **NEGATIVE**
(a tick back) or **STEP** (signed: `+5`, then `-5` back). Otherwise it is sent as 0, empty or FALSE.

**WHAT GOES OUT** shows, from its DEFAULT, its first tick clockwise (POSITIVE) and its first tick back (NEGATIVE).

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **STEP** | sent at each tick: +STEP clockwise, -STEP back (the inner ring's, when it has two). The DMX level moves by STEP %. |
| **TICKS PER TURN** | how many ticks one turn sends. 24: one every 15°, like a lighting desk's encoder. |
| **INNER RING** | a second ring inside: the inner one coarse (STEP), the outer one fine (FINE STEP) |
| **FINE STEP** | the outer ring's step while the inner ring is on: 0.1, ten times finer |
| **SMOOTH** | ABSOLUTE values only: between two ticks they glide with the finger, a continuous stream on OSC. RELATIVE values and DMX stay on the ticks. |
| **DMX LEVEL WRAPS ROUND** | off: its DMX level stops at 0 and 100 %. On: past 100 % it goes on from 0 %, and back. |

## DMX

One channel (two in [**16-BIT**](../glossary.md#16-bit)): its level moves by STEP % at each tick. See [⚙️ DMX](../settings/dmx.md).
