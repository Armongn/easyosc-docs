---
sources:
  - easyOSC/Lang/elements/string.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/raw-text.png){ .add-icon } RAW TEXT

<div class="element-top" markdown>
![The RAW TEXT](../images/en/elements/raw-text.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/raw-text-osc.webp){ .window-part }](../images/en/elements/raw-text-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/raw-text-misc.webp){ .window-part }](../images/en/elements/raw-text-misc.webp)
</div>

A button that sends a text you typed once: a command line, a cue name. As an OSC string, or as plain text for a console
that listens to text on its own port. Its default name is **STRING**.

## Play it

Tap it: the text goes.

## What it sends

The button's NAME is only its label: it never goes on the wire.

=== "OSC (RAW TEXT off)"

    | Setting | What it does |
    | --- | --- |
    | **PATH** | required: its own address, ignoring the ROOT PATH of ⚙️. Without it the button sends nothing. |
    | **STRING TO SEND** | sent exactly as typed, as the message's string argument |

=== "RAW TEXT, NOT OSC"

    | Setting | What it does |
    | --- | --- |
    | **RAW TEXT** | on: plain bytes on their own port, for a console |
    | **COMMAND TO SEND** | sent as plain text on the port below |
    | the port | blank: the app's OSC port |
    | **LINE ENDING** | CR+LF suits most command listeners: without a line ending some wait instead of acting. **None** sends the text alone. |

**WHAT GOES OUT** says what will go: *raw text to port 7000: GO 12*, or that nothing will be sent while the text or the
path is missing.
