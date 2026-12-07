---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1dff8c84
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

The same **LEARN** sits beside **VALUE THAT LIGHTS IT** ([GET OSC FEEDBACK](../tutorials/set-feedback.md)): the line tapped
gives its value, its first argument.
