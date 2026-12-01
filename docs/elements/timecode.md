---
sources:
  - easyOSC/Controls/TimecodeView.cs
  - easyOSC/Lang/elements/timecode.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/en/add/timecode.png){ .add-icon } TIMECODE

<div class="element-top" markdown>
![The TIMECODE](../images/en/elements/timecode.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/timecode-osc.webp){ .window-part }](../images/en/elements/timecode-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/timecode-misc.webp){ .window-part }](../images/en/elements/timecode-misc.webp)
</div>

A clock in hours, minutes, seconds and frames, at 24, 25 or 30 frames a second: a show's timeline, a video's position. It
counts from the phone's own clock, so it does not drift.

## Play it

| Gesture | Does |
| --- | --- |
| a tap | starts or pauses it |
| a hold | sends it back to its DEFAULT, with **HOLD TO RESET** |
| a drag sideways | fast forward or rewind, with **SWIPE TO FAST FORWARD / REWIND** |

From three grid cells tall, it also shows **PLAY / PAUSE** and [**RESET**](reset.md) buttons; the gestures still work.

## What it sends

Each frame while it runs, the parts of the time you choose in **WHAT GOES OUT**:

| Part | OSC type |
| --- | --- |
| **STAMP**, `"01:23:45:12"` | string |
| **TOTAL SECONDS** | float |
| **HOURS**, **MINUTES**, **SECONDS**, **FRAMES** | integer |

See [OSC messages](../osc/messages.md#the-values-form).

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **RATE** | 24, 25 or 30 frames a second |
| **DEFAULT** | where the clock starts and what RESET brings it back to. `1.2.3.4` is 1 h 2 min 3 s 4 frames; `1...` an hour, `1..` a minute, `1.` a second, `1` a frame. |
| **SWIPE TO FAST FORWARD / REWIND** | seconds of transport for one grid cell dragged sideways. 0 turns the gesture off. |
| **HOLD TO RESET** | holding the clock sends it back to its DEFAULT |
| **PAUSE THE OTHER TIMECODES** | played, it pauses every other timecode playing, on every tab: they keep their time and do not start again on their own |
| **Broadcast as [Art-Net](../glossary.md#art-net) timecode** | the time also goes out as Art-Net timecode, at its rate |
| **Keep the Art-Net signal active while the timecode is paused** | paused, it keeps saying its time, so a receiver does not lose it |
| **Send as [MIDI](../glossary.md#midi) timecode** | the time also goes out as MIDI timecode, through [easyOSCNode](../glossary.md#easyoscnode) |
| **MIDI timecode lead** | how many frames ahead of the clock the MIDI timecode runs |

## Sensors

Rigged to the **phone's clock**, it shows the time of day: PLAY and PAUSE then start and stop the sending.
