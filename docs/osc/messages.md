---
sources:
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Models/ControlModels.cs
  - easyOSC/Lang/windows/arguments.txt
  - easyOSC/Lang/windows/edit.txt
checked: d164d6d5
---

# OSC messages

Every element sends OSC the same way. This page explains it once for all of them: each element's page only says what is
its own.

## The address

An element sends to the **ROOT PATH** of [⚙️ OSC](../settings/osc.md), then its **name**:

| ROOT PATH | Name | Address sent |
| --- | --- | --- |
| `/easyOSC` | `FADER` | `/easyOSC/FADER` |
| `/easyOSC` | `Main fader 1` | `/easyOSC/Main_fader_1` |
| `/show/desk` | `GO` | `/show/desk/GO` |

The name keeps its letters and numbers as you typed them, capitals included. Accents are dropped (`é` becomes `e`), and
every other character, a space or a dash, becomes one `_`.

**FORCE ADDRESS**, in the element's [EDIT window](../layouts/edit-window.md), replaces the ROOT PATH and the name: the address is sent exactly as you
type it. Left empty, the address comes from the ROOT PATH and the name again.

## What a message carries

Double-click an element in EDIT: **WHAT GOES OUT** lists its **MESSAGES** and, in each, its **ARGUMENTS**. By default an
element sends one message with one argument, its **VALUE**.

Tap **+ ARGUMENT** to add one:

| Argument | What it is | OSC type |
| --- | --- | --- |
| **VALUE** | What the element does: the fader's position, the button pressed... Its form is below. | depends on the form |
| **INTEGER** | A fixed whole number: an index, a cue, a page. | `i` |
| **FLOAT** | A fixed decimal number. | `f` |
| **STRING** | Fixed text: a command line, a name. | `s` |
| **TRUE (T)** | The OSC true type: no value, only the tag. | `T` |
| **FALSE (F)** | The OSC false type: no value, only the tag. | `F` |

Tap an argument to change it. To move it, tap its handle, then the handle of the place it goes to, in another message
too; the same handle again puts it back. Or hold the handle a moment, then drag it. **NO ARGUMENT**: the message is the address alone.

## The VALUE's form

Tap the VALUE to choose how it is sent.

=== "Fader, knob, wheel"

    | Form | Sent |
    | --- | --- |
    | **0 - 1 · NORMALISED** (default) | a float from 0 to 1, whatever MIN and MAX say |
    | **INTEGER · MIN - MAX** | a whole number on the MIN - MAX range |
    | **FLOAT · MIN - MAX** | a decimal number on the MIN - MAX range |

    MIN and MAX are set in the element's EDIT window. With the default form they only change what the element shows.

=== "Trigger"

    | Form | Sent |
    | --- | --- |
    | **0 - 1 · NORMALISED** (default) | 1.0 on press, 0.0 on release |
    | **INTEGER · MIN - MAX** | MAX on press, MIN on release, whole numbers |
    | **FLOAT · MIN - MAX** | MAX on press, MIN on release |

=== "Toggle"

    | Form | Sent when it lights / when it goes out |
    | --- | --- |
    | **1.0 / 0.0** (default) | floats |
    | **1 / 0** | integers |
    | **"true" / "false"** | strings |
    | **"on" / "off"** | strings |
    | **T / F** | the OSC true and false types, no value |
    | **CUSTOM** | two fields of your own: texts, integers or floats |
    | **NOTHING** | no argument: the address alone |

=== "Encoder"

    | Form | Sent at each tick |
    | --- | --- |
    | **RELATIVE · FLOAT** | what it turned: +1 clockwise, -1 back. The program adds it up, as with its own encoder. |
    | **RELATIVE · INTEGER** | the same as a whole number: a step of 0.1 sends ±1 every 10 ticks, nothing between |
    | **RELATIVE · TEXT #** | a text, its `#` replaced by what the tick turned: +1, -1 |
    | **ABSOLUTE · FLOAT** | the value reached: its DEFAULT, then +STEP a tick clockwise, -STEP back, with no end |
    | **ABSOLUTE · INTEGER** | the value reached as a whole number |
    | **ABSOLUTE · TEXT #** | a text, its `#` replaced by the value reached |

=== "Colour"

    One VALUE per channel, **RED**, **GREEN** or **BLUE**, each in one of these forms:

    | Form | Sent |
    | --- | --- |
    | **0 - 1 · NORMALISED** | a float from 0 to 1 |
    | **INTEGER · 0 - 255** | a DMX level |
    | **INTEGER · 0 - 100** | a percentage |

    One message with the three values, or one message per channel: see [several messages](#several-messages).

=== "X/Y pad"

    One VALUE per axis, **X** and **Y** (on a [POLAR PAD](../elements/polar-pad.md), the angle around the centre and the distance from it), each as a
    fader's VALUE. By default both go in one message: two floats.

=== "Sphere"

    Turns (3D): one VALUE per turn, about **X**, **Y** or **Z**.

    | Form | Sent |
    | --- | --- |
    | **0 - 1 · NORMALISED** (default) | -180° to 180° sent as 0 to 1 |
    | **INTEGER · MIN - MAX** | the turn as a whole number on MIN - MAX |
    | **FLOAT · MIN - MAX** | the turn on MIN - MAX: -180 / 180 sends degrees |

    Quaternion (4D): one VALUE per part, **W**, **X**, **Y** or **Z**.

    | Form | Sent |
    | --- | --- |
    | **QUATERNION** (default) | raw, -1 to 1 |
    | **0 - 1 · NORMALISED** | -1 to 1 sent as 0 to 1 |
    | **INTEGER · MIN - MAX** | -1 to 1 as a whole number on MIN - MAX |
    | **FLOAT · MIN - MAX** | -1 to 1 on MIN - MAX |

=== "Timecode"

    One VALUE per part of the time:

    | Part | OSC type |
    | --- | --- |
    | **STAMP** | string |
    | **TOTAL SECONDS** | float |
    | **HOURS**, **MINUTES**, **SECONDS**, **FRAMES** | integer |

=== "Feed"

    | Form | Sent |
    | --- | --- |
    | **STRING** (default) | the part as it is |
    | **FLOAT** | the first number written in it, 0 when it holds none |
    | **INTEGER** | that number rounded |

## When a message goes

A message with a VALUE goes each time the value changes. A fixed argument (INTEGER, FLOAT, STRING, TRUE or FALSE) on a
button says when it goes: tap its badge to change it.

| Element | Choices |
| --- | --- |
| Trigger | **PRESS**, **RELEASE** or **BOTH** |
| Toggle | **ON**, **OFF** or **BOTH** |
| Encoder | **ALWAYS**, **POSITIVE** (a tick clockwise), **NEGATIVE** (a tick back) or **STEP** (signed: +5, then -5 back) |
| [LFO](../elements/lfo.md) | **MIN**, **MAX** or **ALWAYS** |

A VALUE goes at both. Without a VALUE, a toggle going out sends nothing: only the one turning on sends its number.

## Several messages

Tap **+ MESSAGE** to send more than one message at a time. Each message's **SUFFIX** is added to the element's address:
type `/level` and that message goes to `/easyOSC/FADER/level`. The first message has none by default.

A COLOUR's new message takes the next channel and its suffix by itself (`/r`, `/g`, `/b`), a [SPHERE](../elements/sphere.md)'s the next part
(`/w`, `/x`, `/y`, `/z`): one message with every value, or one message per value.

A SPHERE's OSC part: its four values in one message (left); **+ MESSAGE** for each value, then the first message taken away by
its **✕** - one message per value, each with its suffix (right: X and Y).

<div class="element-top" markdown>
[![One message, the four values](../images/en/elements/sphere-osc.webp){ .window-part }](../images/en/elements/sphere-osc.webp)
[![One message per value](../images/en/elements/sphere-osc-messages.webp){ .window-part }](../images/en/elements/sphere-osc-messages.webp)
</div>

## Examples

| You want | Set |
| --- | --- |
| A button that sends `/easyOSC/GO 5` | a [TRIGGER](../elements/trigger.md) named `GO`, its VALUE replaced by an **INTEGER** 5, sent on **PRESS** |
| A switch read as true or false | a [TOGGLE](../elements/toggle.md), its VALUE in the **T / F** form |
| A fader sending 0 to 255 | a [FADER](../elements/fader.md), MIN 0 and MAX 255, its VALUE in **INTEGER · MIN - MAX** |
| A cue number at a fixed address | **FORCE ADDRESS** `/cue/fire`, then an **INTEGER** with the cue's number |

## Several elements at once

Select several elements, then open their EDIT window: what you change applies to all of them. Arguments that differ from
one element to another are not shown; **SAME LIST FOR ALL** gives every element exactly this list.

A fixed INTEGER or FLOAT then has a **START** and a **STEP**: START 10, STEP 1 gives 10 to the first element selected, 11
to the second, 12...

In **FORCE ADDRESS**, `#` becomes each element's number, in the order you selected them: `Cue/#` gives `Cue/1`,
`Cue/2`... A number at the end counts on from itself.
