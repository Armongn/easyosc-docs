---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Lang/elements/tcp.txt
checked: c8d15ec5
---

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

# ![](../images/en/add/tcp.png){ .add-icon } Recall a preset of an MX2 matrix

A [TCP](../elements/tcp.md) button that recalls a preset of a Lightware MX2 video matrix: one tap, and its inputs go to
their outputs as the preset says.

1. On a [layout](../layouts/edit.md) of your own, tap **EDIT**, then **+ ADD… › TCP**.
2. Double-click it. **DEVICE**: **Lightware MX2**

    ![DEVICE: Lightware MX2](../images/en/tutorials/mx2-preset-1.webp){ .phone-shot .below }
   (port 6107).
3. **FIND ON THE NETWORK** looks for it on the phone's networks; or type its address in **TARGET**.
4. **ACTION**: **Recall a preset**,

    ![ACTION: Recall a preset](../images/en/tutorials/mx2-preset-2.webp){ .phone-shot .below }
   then the preset's name. **SNIFF** asks the matrix its inputs, outputs and presets by name.
5. **NAME**: the button's label, `SHOW 1` for instance. It is only a label: the button talks to the matrix, not OSC.
6. Tap **UPDATE**, then **EDIT** to play.

Tap the button: it sends the preset, and says what the matrix answered: **SENT**, **NO ANSWER**, **UNREACHABLE**...
**QUERY NOW**, in its window, asks the matrix which input feeds which output.
