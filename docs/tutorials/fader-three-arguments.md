---
sources:
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Lang/windows/arguments.txt
checked: 3725c96f
---

# ![](../images/en/add/fader.png){ .add-icon } A fader that sends three arguments

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

One fader, one message: an **integer from 0 to 360**, the same position as a **float from 0 to 1**, and **TRUE** with
every message.

`/easyOSC/ANGLE 180 0.5 T`

## Steps

1. Open **MY LAYOUT** and tap **EDIT**.
2. Tap **+ ADD…**, then [**FADER**](../elements/fader.md).

    ![](../images/en/tutorials/fader-three-arguments-1.webp){ .phone-shot .below }
3. Double-click the fader to open its window.
4. **NAME**: type `ANGLE`. The address becomes `/easyOSC/ANGLE`.
5. **MIN** `0`, **MAX** `360`.

    ![](../images/en/tutorials/fader-three-arguments-2.webp){ .phone-shot .below }
6. In **WHAT GOES OUT**, tap the **VALUE** and choose **INTEGER · MIN - MAX**: the fader sends 0 to 360.
7. Tap **+ ARGUMENT**, then **VALUE**: a second VALUE comes after the first. Leave it on **0 - 1 · NORMALISED**.
8. Tap **+ ARGUMENT**, then **TRUE (T)**.

    ![](../images/en/tutorials/fader-three-arguments-3.webp){ .phone-shot .below }
9. Tap **UPDATE**, then **EDIT** to leave edit mode.

Move the fader: at the middle it sends `/easyOSC/ANGLE 180 0.5 T`, at the top `/easyOSC/ANGLE 360 1.0 T`.

![](../images/en/tutorials/fader-three-arguments-4.webp){ .phone-shot .below }

A fixed argument on a fader goes with every message. On a button it says when it goes: see
[When a message goes](../osc/messages.md#when-a-message-goes).
