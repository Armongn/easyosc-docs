---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Lang/elements/groups.txt
checked: 87affaa8
---

# ![](../images/en/add/groups.png){ .add-icon } GROUPS

<div class="element-top" markdown>
![The GROUPS in EDIT: its four buttons, the first one's group shown](../images/en/elements/groups-zone.webp){ .element-shot }
</div>

A zone of your [layout](../layouts/edit.md) that holds several groups of elements, and a bank of buttons that shows one group
at a time: page 1, page 2, page 3... in the same place on the screen. Every edition has it.

## Add it

1. In [EDIT](../layouts/edit-bar.md), tap **+ ADD…**, then **GROUPS**.
2. Choose its buttons as for a **GRID OF CONTROLS…**: how many **COLUMNS** and **ROWS** (4 × 1 at first), then **NEXT**. They come as a block of exclusive
   [TOGGLES](toggle.md): one always lit, the first at the start, each showing its group.
3. The zone appears, its border in its **COLOUR**.

## Fill the groups

In EDIT, each button carries a small square at its corner. Tap a button's square: the zone shows that button's group, the
square fills, and the other groups' elements turn very pale - they cannot be touched then. What you put in the zone now
belongs to that group:

- **+ ADD…** with the zone or one of its elements selected: the new element goes into the group shown, at its first free
  place.
- An element dropped inside the zone joins the group shown; dragged out of the zone, it leaves its group.
- **Into another group, without opening it**: carry one element or a selection over a GROUPS button. The button is outlined
  at once, then lights after half a second: let go, and they go into that group, where they were taken from - or at the
  first free places of the zone, one after the other, when they came from outside it. An element bigger than the zone stays
  out, beside it.

## Move the buttons and the zone

- A tap on a GROUPS button selects its whole bank: they move together.
- Its square takes that button alone, with its zone: touch the button again and drag it, only it moves. The zone's handles
  show beside it: the round one, on the middle of its top edge, moves the zone with every group's elements; the others
  resize it - alone, the zone keeps its elements as they are (select them too to resize everything).
- A long press starts the lasso, as everywhere: on a GROUPS button it keeps that one button alone.

**DUPLICATE** on GROUPS buttons asks first: **IN THE SAME GROUPS** (one group more in this GROUPS for each, its
elements copied) or **IN A NEW GROUPS** (a new GROUPS beside, with buttons of its own).

## Its EDIT window

| Setting | Does |
| --- | --- |
| **NUMBER OF GROUPS** | from 1 to 144. More: buttons are added beside the bank. Fewer: the last groups go, with their elements - asked first |
| **COLOUR** | the zone's border |

## Play it

Tap a button: the zone shows its group, the others hide. The hidden groups' elements keep running: an
[LFO](lfo.md) still sends.
