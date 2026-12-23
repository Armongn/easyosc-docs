---
sources:
  - easyOSC/Views/EditControlPopup.xaml
  - easyOSC/Lang/windows/edit.txt
checked: 87affaa8
---

# The EDIT window

![A FADER's EDIT window](../images/en/editors/edit-window.webp){ .phone-shot }

Double-click an element in EDIT: its window opens. Every element's window has the same parts, in the same order, so a
setting is always in the same place. A part an element does not use is not shown.

| Part | What it holds |
| --- | --- |
| **NAME** | the element's name, and so its [address](../osc/messages.md#the-address) |
| **COLOUR** | its colour, then **FILL**, **TEXT**, **ACCENT** and **BORDER** each on its own square: see [the colour picker](colour-picker.md) |
| the element's own part | what only this kind has: an [LFO](../elements/lfo.md)'s tempo, a [STACK](../elements/stack.md)'s cue list, a [TCP](../elements/tcp.md) button's device... |
| **OSC** | [what it sends](../osc/messages.md): MIN, MAX, DEFAULT, **WHAT GOES OUT**, **FORCE ADDRESS** and **LEARN** |
| **BLUETOOTH** | what it sends to a computer over Bluetooth, for the elements that can |
| **DMX** | its patch: **UNIVERSE**, **CHANNEL**, **16-BIT** (off at first). A channel another element of a tab already takes is said in red, with that tab's name; one on a layout on no tab is said apart. See [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | what it sends in MIDI through the NODE: CC or NOTE |
| **SENSORS** | the phone's sensor that drives it, chosen under **ASSIGN TO A SENSOR AXIS** (**TO PHONE MOTION** for a pad or a SPHERE, **TO A SENSOR** for a TIMECODE) - see [the compass tutorial](../tutorials/wheel-on-compass.md) |
| **MISC SETTINGS** | the rest: a sensor switch on the element, what [**RESET**](../elements/reset.md) does to it, **SPRING BACK ON RELEASE**, **GRAB FOCUS**, **GET OSC FEEDBACK** |

Its first line says the element's kind, with its icon. For an element of a family, **⇄ CHANGE TO** beside it makes it
another of that family: [TRIGGER](../elements/trigger.md) and [TOGGLE](../elements/toggle.md); [FADER](../elements/fader.md),
[KNOB](../elements/knob.md) and [WHEEL](../elements/wheel.md); [X/Y PAD](../elements/xy-pad.md) and
[POLAR PAD](../elements/polar-pad.md). It keeps its name, its messages, its patch, its MIDI, its colours and its place;
**↶** takes it back, **CANCEL** keeps nothing. See [Change an element into another](../tips/change-to.md).

**SET**, at the top right, for most elements: ticked, the element is drawn alone over the window and follows each change.

At the bottom, **UPDATE** keeps every change and **CANCEL** leaves the element as it was. While the window is open, a
sensor's settings already move the element live: UPDATE keeps them, CANCEL takes them back.

## LEARN

**LEARN**, beside FORCE ADDRESS, opens a window that listens on the [RECEIVE PORT](../settings/osc.md#port-and-root-path) as long as it is open: send a message
from your program, tap its line, and its address becomes the element's - its argument too:

- the type heard (INTEGER, FLOAT...);
- a [FADER](../elements/fader.md), KNOB or X/Y PAD: MIN and MAX from the values heard;
- a [TRIGGER](../elements/trigger.md): the value it sends when pressed;
- a [TOGGLE](../elements/toggle.md): ON the value heard, OFF the other one.

**GET OSC FEEDBACK** is switched on; **CANCEL** undoes it all. With several elements selected, the value learnt counts as
typed: its **STEP** numbers each element, as the feedback's does.

## Several elements

With several elements selected, the window sets all of them at once: see
[Edit several elements at once](../tips/multiple-selection.md).

## Every new element alike

The window can also set what each new element of a kind starts with: see
[An element's defaults](../tips/element-defaults.md).
