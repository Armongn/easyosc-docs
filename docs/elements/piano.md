---
sources:
  - easyOSC/Controls/PianoView.cs
  - easyOSC/Controls/PianoSectionView.cs
  - easyOSC/Models/Piano.cs
  - easyOSC/Lang/elements/piano.txt
checked: 589f3750
---

# ![](../images/en/add/piano.png){ .add-icon } PIANO

<div class="element-top" markdown>
![The PIANO](../images/en/elements/piano-keyboard.webp){ .element-shot }
</div>

A piano keyboard on the [layout](../layouts/edit.md), one octave or up to four: each key plays its note on MIDI, and sends its note and
its force on OSC and DMX.

## Play it

- Several fingers at once: a chord.
- Lower on a key is louder.
- Slide a finger along the keys: each one plays.
- **−** and **+** move the keyboard one octave down or up; between them, the octave it starts on (*OCTAVE 3*).

Wide, its keys run from left to right. In a tall box they run up, the lowest at the bottom: **V|H** in the edit bar turns it, as a
[FADER](fader.md).

Leave the tab while you hold a key: its note stops at once.

## What it sends

=== "MIDI"

    On when you create it. A **note on** when a key goes down, its force as the velocity; a **note off** as you let go. Through
    [easyOSCNode](../node/index.md), on the **CHANNEL** you choose.

=== "OSC"

    On when you create it. **OSC ADDRESS** chooses how the note is said:

    | OSC ADDRESS | Middle C sends |
    | --- | --- |
    | **ONE FOR ALL** | `/easyOSC/PIANO 60 0.75`: the note, then its force; `60 0` as you let go |
    | **ONE A KEY** | `/easyOSC/PIANO/60 0.75`: the note at the end of the address, the force alone |

    The messages' arguments can be changed, as on every element: **NOTE** and **FORCE**.

=== "DMX"

    Off until you give it a channel. One channel a key, from the one you choose: its force, 0 to 255, then 0. One octave takes 12 channels.

## Its settings in EDIT

![Its EDIT window: the octaves, the start octave, how the notes are written](../images/en/elements/piano-edit.webp){ .phone-shot }

Here two octaves from octave 3, the notes in letters.

<div class="clear"></div>

| Setting | What it does |
| --- | --- |
| **OCTAVES** | 1 to 4 |
| **START OCTAVE** | the octave it starts on, with **−** and **+**: a new PIANO starts on a C. OCTAVE 4 starts on middle C, MIDI note 60. A PIANO made on another note keeps it. |
| **NOTES WRITTEN AS** | do re mi, or A B C |
| **NAMES ON THE KEYS** | none, each C, or all |
| **FORCE OF THE NOTE** | **FINGER'S PLACE**: lower on the key is louder. **FIXED**: always the same. |
| **A FINGER SLID PLAYS EACH KEY** | off: the first key holds until you lift the finger |
| **− AND + ON THE ELEMENT** | shows the two octave buttons |
| **RELEASE** | the time, up to 10 s, and the curve a key follows down to 0 on OSC and DMX, drawn as it goes down. On MIDI the note stops as you let go: the instrument has its own release. |

![The RELEASE and its curve, drawn going down](../images/en/elements/piano-release.webp){ .phone-shot .below }
