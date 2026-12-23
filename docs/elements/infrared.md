---
sources:
  - easyOSC/Controls/IrRemoteView.cs
  - easyOSC/Views/EditControlPopup.InfraRed.cs
  - easyOSC/Lang/elements/infrared.txt
checked: 87affaa8
---

# ![](../images/en/add/infrared.png){ .add-icon } INFRARED

<div class="element-top" markdown>
![The INFRARED](../images/en/elements/infrared.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/en/elements/infrared-misc.webp){ .window-part }](../images/en/elements/infrared-misc.webp)
</div>

A television or projector remote, through the phone's own infrared emitter, or over Bluetooth: the screens and projectors of a venue, without
their remotes. Its
default name is **REMOTE**; the name is only its label.

A phone with no **infrared emitter** starts it on **BLUETOOTH**.

## Play it

Its keys are a remote's: power, input, the number pad, the arrows and OK, volume, channels, sources, playback. VOL, CH
and an arrow repeat while held.

**TRY ALL BRANDS**, for a television whose brand you do not know: a short press sends every brand's code, one after
another, the most widespread first (about 20 s for all), and says when the last one is sent; pressed again, it starts over from the first. Held, it tries one brand a second and shows its name:
let go when the TV reacts, that is its brand.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **INFRARED** / **BLUETOOTH** | how it reaches the screen. **BLUETOOTH**: the screen pairs with this phone as with a keyboard ([⚙️ BLUETOOTH](../settings/bluetooth.md)); the arrows, OK, EXIT and the digits are a keyboard's keys, the rest a media keyboard's, and a key with none (INPUT, the sources) is greyed. No brand, category or repeat then. Switching a screen on may not work: asleep, many no longer listen. |
| **CATEGORY** | what it drives: TV, **PROJECTOR**, VCR, DVD, SAT, AMP, HIFI, DVD-T, AUX (every brand) |
| **BRAND** | the device's brand, in its category: a window of brands from A to Z, opened on the one chosen; *Search a brand or a model* looks in every category. Each says whether its codes were tested: Hisense's (on a 65A7HQTUK), Samsung's, TCL's and Panasonic's televisions were. The projectors (Barco, Panasonic, Epson, Sony, NEC, Optoma, BenQ...) come from public databases and were never tested; one remote per brand and protocol (« Epson PROJECTOR »), the code most tables give for each key. |
| **HELD KEY REPEATS EVERY** | milliseconds between repeats while VOL, CH or an arrow is held. 110: the NEC rate, like the TV's own remote. 80 is the floor. |
| **BLOCKS** | the remote's parts shown: Input / Power, Keypad, Navigation, Volume / Channels, Sources, Playback, Projector (BLANK, FREEZE, PATTERN, AUTO, ASPECT, ZOOM, FOCUS). A projector shows its Sources and Projector blocks, not the keypad. |

The brand is written along the remote's top. A key the brand has no code for is drawn greyed rather than left out, so the
remote keeps its shape. ZOOM and FOCUS repeat while held.

If nothing happens: *This phone has no infrared emitter*, or *This phone refuses infrared to other apps*, says the element.
