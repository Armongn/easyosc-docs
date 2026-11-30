---
sources:
  - easyOSC/Lang/windows/add.txt
  - easyOSC/Lang/windows/main.txt
  - easyOSC/Models/ControlCatalog.cs
checked: c8d15ec5
---

# Elements

Everything **+ ADD…** puts on a layout, in its order: tap a name for its page. What each one sends is on
[OSC messages](../osc/messages.md).

--8<-- "_generated/elements.md"

## Several at once

At the end of the + ADD list:

| Row | Puts on the tab |
| --- | --- |
| **GRID OF CONTROLS…** | a grid of one element, up to 12 columns and 12 rows: how many of each is asked first |
| **EXCLUSIVE TOGGLES (one at a time)** | a grid of toggles where only one is lit: see [TOGGLE](toggle.md#exclusive-toggles) |

The ENCODER, SPHERE, LFO, KEYBOARD, RECEIVER, FEED, TCP, INFRARED, FIXTURE TEST, STACK, SENSORS, RESET and ENLARGE are added
one at a time.

!!! note "In the Demo"
    The Demo has every element but SENSORS. These need easyOSC Pro:

    --8<-- "_generated/elements-demo.md"
