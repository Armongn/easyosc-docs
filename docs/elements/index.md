---
sources:
  - easyOSC/Lang/windows/add.txt
  - easyOSC/Lang/windows/main.txt
  - easyOSC/Models/ControlCatalog.cs
checked: c8d15ec5
---

# Elements

Everything **+ ADD…** puts on a [layout](../layouts/edit.md), in its order: tap a name for its page. What each one sends is on
[OSC messages](../osc/messages.md).

--8<-- "_generated/elements.md"

## Several at once

At the end of the + ADD list:

| Row | Puts on the tab |
| --- | --- |
| [**GRID OF CONTROLS…**](grid.md) | a grid of one element, up to 12 columns and 12 rows: how many of each is asked first |
| **EXCLUSIVE TOGGLES (one at a time)** | a grid of toggles where only one is lit: see [TOGGLE](toggle.md#exclusive-toggles) |

The [ENCODER](encoder.md), [SPHERE](sphere.md), [PIANO](piano.md), [LFO](lfo.md), [KEYBOARD](keyboard.md), [TRACKPAD](trackpad.md), [RECEIVER](receiver.md), [FEED](feed.md), [TCP](tcp.md), [IP](ip.md), [INFRARED](infrared.md), [FIXTURE TEST](fixture-test.md), [STACK](stack.md), [GROUPS](groups.md), [SENSORS](sensors.md), [NAVIGATION](navigation.md), [MEMORY](memory.md), [RESET](reset.md) and [ENLARGE](enlarge.md) are added
one at a time.

!!! note "In the basic edition"
    The basic edition has every element but SENSORS and NAVIGATION. These need easyOSC Pro:

    --8<-- "_generated/elements-demo.md"
