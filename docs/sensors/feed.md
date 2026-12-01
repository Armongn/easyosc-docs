---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-feed.png){ .add-icon } FEED

![Its settings in the EDIT window](../images/en/sensors/feed.webp){ .phone-shot }

*link to a feed*

A [FEED](../elements/feed.md) element of the tab drives it, through its FIRST VALUE: the first number that value reads, on this element's own MIN - MAX. It moves each time the link is read, and holds where it is meanwhile.

**Drives** a [FADER](../elements/fader.md), a [KNOB](../elements/knob.md) or a [WHEEL](../elements/wheel.md), and one axis of a pad, a COLOUR or a [SPHERE](../elements/sphere.md) set to **AXIS · SEPARATE**.

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once FEED is chosen:

| Setting | What it does |
| --- | --- |
| **LINKED TO** | the FEED of the tab it follows |

In BETA, as the FEED.

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
