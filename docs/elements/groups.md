---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Lang/elements/groups.txt
checked: 87affaa8
---

# ![](../images/en/add/groups.png){ .add-icon } GROUPS

<div class="element-top" markdown>
![The GROUPS](../images/en/elements/groups.webp){ .element-shot }
</div>

A zone of your [layout](../layouts/edit.md) that holds several groups of elements, and a bank of buttons that shows one group
at a time: page 1, page 2, page 3... in the same place on the screen. Every edition has it.

## Add it

1. In [EDIT](../layouts/edit-bar.md), tap **+ ADD…**, then **GROUPS**.
2. Choose its buttons as for a **GRID OF CONTROLS…**: how many **COLUMNS** and **ROWS** (4 × 1 at first), then **NEXT**. They come as a block of exclusive
   [TOGGLES](toggle.md): one always lit, the first at the start, each showing its group.
3. The zone appears, its border in its **COLOUR**.

## Fill the groups

In EDIT, a bar **1 2 3...** sits above the zone: tap a number, then put elements in the zone - they belong to that group.
An element dropped inside the zone joins the group shown; dragged out, it leaves it. Each button carries its group's small
square at its corner.

**DUPLICATE** on GROUPS buttons asks first: **IN THE SAME GROUPS** (one group more in this GROUPS for each, its
elements copied) or **IN A NEW GROUPS** (a new GROUPS beside, with buttons of its own).

Resize the zone with its handles: alone, it keeps its elements as they are (select them too to resize everything).

## Its EDIT window

| Setting | Does |
| --- | --- |
| **NUMBER OF GROUPS** | from 1 to 144. More: buttons are added beside the bank. Fewer: the last groups go, with their elements - asked first |
| **COLOUR** | the zone's border |

## Play it

Tap a button: the zone shows its group, the others hide. The hidden groups' elements keep running: an
[LFO](lfo.md) still sends.
