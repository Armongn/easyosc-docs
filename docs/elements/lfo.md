---
sources:
  - easyOSC/Controls/BpmSectionView.cs
  - easyOSC/Views/CurveEditorPage.cs
  - easyOSC/Lang/elements/bpm.txt
  - easyOSC/Lang/windows/curve.txt
checked: c8d15ec5
---

# ![](../images/en/add/lfo.png){ .add-icon } LFO

<div class="element-top" markdown>
![The LFO](../images/en/elements/lfo.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/lfo-osc.webp){ .window-part }](../images/en/elements/lfo-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/lfo-misc.webp){ .window-part }](../images/en/elements/lfo-misc.webp)
</div>

A button that keeps a tempo and sends a curve on each beat: a pulse, a chase, a slow breathing of a light, in time with
the music.

## Play it

Tap it to start the beats, tap again to stop them, as set in **RUNS**. With **EXPOSE TAP TEMPO**, its bottom half is a TAP
TEMPO: tap in time, and from the second tap the rate follows. Two seconds without a tap start a new count.

## What it sends

Its curve, beat after beat, from MIN to MAX: see [OSC messages](../osc/messages.md#the-values-form). A fixed argument added
with **+ ARGUMENT** says when it goes: **MIN**, **MAX** or **ALWAYS**. MIN and MAX are sent each time the curve reaches them.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **RATE** | the tempo, in BPM (1 to 6000) or as one beat in ms (60,000 to 10): either box moves the other |
| **TAP TEMPO** | tap in time: from the second tap, the BPM follows your taps |
| **MODE** · **RUNS** | **TOGGLE**: a tap switches it, it runs **WHILE ON** or **WHILE OFF**;<br>**PRESS / RELEASE**: it runs **WHILE HELD**, or **WHILE RELEASED**. The first beat is the tap or the press. |
| **CURVE** · **EDIT** | the shape of one beat: see below. **OFFSET** moves where the beat starts in it. |
| **LIVE** | the curve as it goes out while it runs, drawn on one beat |
| **DEFAULT** | on or off at rest, and where [RESET](reset.md) brings it back |
| **EXPOSE TAP TEMPO** | the button's bottom half is a TAP TEMPO. Off: the whole button starts and stops the beats. |
| **VIBRATE ON EACH BEAT** | a 30 ms buzz on every beat while it runs |

## The curve

![EDIT · CURVE](../images/en/elements/lfo-curve.webp){ .phone-shot }

**CURVE › EDIT** opens the shape of one beat: a straight line, a smooth S, off then on, up then down, a wave, random
heights... Each shape has its own **VALUES** (MIDPOINT, DENSITY, SMOOTH, STEPS...). **REPEAT** starts each cycle again from
its beginning; **MIRROR REPEAT** plays every other cycle backwards; **CLAMP** plays one cycle, then holds.

## DMX

One channel (two in [**16-BIT**](../glossary.md#16-bit)): the curve as a level. See [⚙️ DMX](../settings/dmx.md).
