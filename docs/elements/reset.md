---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/reset.png){ .add-icon } RESET

<div class="element-top" markdown>
![The RESET](../images/en/elements/reset.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/reset-osc.webp){ .window-part }](../images/en/elements/reset-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/reset-misc.webp){ .window-part }](../images/en/elements/reset-misc.webp)
</div>

One button that puts every element of the tab back to its default: the faders home, the toggles at rest, the clocks at
their start. One per tab. It sends nothing of its own: the elements it moves send as they move.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **RESET EASE** | how long every element of the tab takes to go home when it is pressed: 0 to 2000 ms, 0 = instant |

## What each element does at a RESET

In each element's window, **MISC**:

| Setting | What it does |
| --- | --- |
| **RESET BUTTON RETURNS IT TO ITS DEFAULT** | on: RESET brings it back. Off: RESET leaves it exactly where it is. |
| **RESET BUTTON DEACTIVATES SENSOR** | on: RESET switches its sensor off, then sends it home. Off: RESET leaves its sensor on. |
