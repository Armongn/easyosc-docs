---
sources:
  - easyOSC/Controls/ReceiverView.cs
  - easyOSC/Lang/elements/receiver.txt
checked: c8d15ec5
---

# ![](../images/en/add/receiver.png){ .add-icon } RECEIVER

<div class="element-top" markdown>
![The RECEIVER](../images/en/elements/receiver.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/receiver-osc.webp){ .window-part }](../images/en/elements/receiver-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/receiver-misc.webp){ .window-part }](../images/en/elements/receiver-misc.webp)
</div>

A screen for what your programs send back: a cue's name, a level, a clock. It sends nothing.

## How it listens

It listens on the **RECEIVE PORT** of [⚙️ OSC](../settings/osc.md#port-and-root-path), while SEND OSC is on.

| Setting | Shows |
| --- | --- |
| **SHOW EVERYTHING INCOMING** · off | the last message that came at its own address: the ROOT PATH and its name, or its **FORCE ADDRESS**, exactly as typed |
| **SHOW EVERYTHING INCOMING** · on | every message that comes in, whatever its address, one per line, the newest at the bottom. **On for a new RECEIVER.** |

**WHAT GOES OUT** says what it listens to: *listens to /easyOSC/RECEIVER on port 9000, while SEND OSC is on*.

To see messages on another element instead, a fader that moves when the program moves it, use its **GET OSC FEEDBACK**.
