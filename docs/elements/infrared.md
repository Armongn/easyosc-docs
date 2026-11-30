---
sources:
  - easyOSC/Controls/IrRemoteView.cs
  - easyOSC/Views/EditControlPopup.InfraRed.cs
  - easyOSC/Lang/elements/infrared.txt
checked: c8d15ec5
---

# ![](../images/en/add/infrared.png){ .add-icon } INFRARED

<div class="element-top" markdown>
![The INFRARED](../images/en/elements/infrared.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/infrared-osc.webp){ .window-part }](../images/en/elements/infrared-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/infrared-misc.webp){ .window-part }](../images/en/elements/infrared-misc.webp)
</div>

A television remote, through the phone's own infrared emitter: the screens of a venue, without their remotes. Its
default name is **REMOTE**; the name is only its label. In BETA.

Only on a phone with an **infrared emitter**: + ADD offers it there only.

## Play it

Its keys are a remote's: power, input, the number pad, the arrows and OK, volume, channels, sources, playback. VOL, CH
and an arrow repeat while held.

**TRY ALL BRANDS**, for a television whose brand you do not know: a short press sends every brand's code, one after
another. Held, it tries one brand a second and shows its name: let go when the TV reacts.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **TV BRAND** | the television's brand. Each says whether its codes were tested: Hisense's were, on a 65A7HQTUK. |
| **HELD KEY REPEATS EVERY** | milliseconds between repeats while VOL, CH or an arrow is held. 110: the NEC rate, like the TV's own remote. 80 is the floor. |
| **BLOCKS** | the remote's parts shown: Input / Power, Keypad, Navigation, Volume / Channels, Sources, Playback |

A key the brand has no code for is drawn greyed rather than left out, so the remote keeps its shape.

If nothing happens: *This phone has no infrared emitter*, or *This phone refuses infrared to other apps*, says the element.
