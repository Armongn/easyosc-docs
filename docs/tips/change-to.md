---
sources:
  - easyOSC/Models/ChangeTo.cs
  - easyOSC/Views/EditControlPopup.Kind.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1d98bdda
---

!!! tip "Tip"
    A gesture or a shortcut worth knowing. The whole of it is in the [documentation](../index.md).

# Change an element into another

A FADER that should have been a KNOB: no need to make it again. In its [EDIT window](../layouts/edit-window.md), tap
**⇄ CHANGE TO** on the first line, then the kind it becomes:

| Family | |
| --- | --- |
| [TRIGGER](../elements/trigger.md) and [TOGGLE](../elements/toggle.md) | press and release become ON and OFF |
| [FADER](../elements/fader.md), [KNOB](../elements/knob.md) and [WHEEL](../elements/wheel.md) | the same value, turned instead of slid |
| [X/Y PAD](../elements/xy-pad.md) and [POLAR PAD](../elements/polar-pad.md) | X and Y become the angle and the distance |

It keeps its name, its messages, its patch, its MIDI, its colours and its place: its address stays the same. What the
new one does not use is kept too, so changed back, it is as it was. **↶** takes it back; **CANCEL** keeps nothing.
