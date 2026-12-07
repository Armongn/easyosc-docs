---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: a50051bc
---

# Take an address from your program (LEARN)

!!! tip "Tip"
    A gesture or a shortcut worth knowing. The whole of it is in the [documentation](../index.md).

Rather than typing an address, let your program send it.

1. In [⚙️ OSC](../settings/osc.md#port-and-root-path), tick **RECEIVE PORT**: the port your program sends to.
2. Double-click the element in EDIT: in its window, **OSC**, tap **LEARN** beside **FORCE ADDRESS**. The window says
   **LISTENING…**.
3. Move the control in your program: each message coming in is listed, one line an address.
4. Tap the line: its address goes into **FORCE ADDRESS**. **CANCEL** takes nothing.

What it sends is set from the line too, in the window at once (its **CANCEL** undoes it all), and **GET OSC FEEDBACK** is ticked:

- a **FADER**, a **KNOB**, an **XY PAD**: each number becomes its VALUE (an XY PAD's first two its X and Y), INTEGER or FLOAT as
  heard, MIN and MAX the smallest and the largest heard;
- a **TRIGGER**: the arguments heard, sent at its press;
- a **TOGGLE**: its first argument its VALUE, the one heard ON and the other one OFF;
- the others (an ENCODER, a COLOUR...): the address only.

The same **LEARN** sits beside **VALUE THAT LIGHTS IT** ([GET OSC FEEDBACK](../tutorials/set-feedback.md)): the line tapped
gives its value, its first argument.
