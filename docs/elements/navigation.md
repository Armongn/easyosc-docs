---
sources:
  - easyOSC/Views/EditControlPopup.Navigation.cs
  - easyOSC/Models/Navigation.cs
  - easyOSC/Lang/elements/navigation.txt
checked: e8f25a49
---

# ![](../images/en/add/navigation.png){ .add-icon } NAVIGATION

A button that opens another layout: the way from one screen to the next in a [PRESENTATION](../settings/lock.md#presentation).
Everything else is a [TRIGGER](trigger.md)'s: its colour, its image, its text, DMX, MIDI, the sensors.

## Play it

Tap it: it opens where it goes. Outside the lock, it opens the tab that holds the layout, and says so when no tab does.
Locked as a PRESENTATION, the layout itself, full screen. A layout left goes on sending, as a tab not on show.

Locked as a PRESENTATION, **hold a NAVIGATION button for 3 s** to open UNLOCK.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **GOES TO** | **A LAYOUT** (choose it), **HOME** (the layout chosen as HOME in ⚙️ LOCK, PRESENTATION) or **BACK** (the screen before: the same button can be copied everywhere) |
| **NAME** | empty, the button shows where it leads: HOME, BACK or the layout's name. **AUTO** beside it puts that name back |
| **SEND OSC** | off at first: it only changes screens. On: it sends as a TRIGGER |

A layout renamed: every button that led to it follows, and HOME too.

!!! note "In the basic edition"
    + ADD has no NAVIGATION: it needs easyOSC Pro. One already in a layout works.
