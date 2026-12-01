---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-phone-clock.png){ .add-icon } PHONE CLOCK

![Its settings in the EDIT window](../images/en/sensors/phone-clock.webp){ .phone-shot }

*time of day*

The phone's clock: the time of day, in the phone's time zone, at the clock's RATE, shifted by OFFSET. SENSOR ON: the clock shows it and PLAY sends it; OFF: the clock's own time.

**Drives** a [TIMECODE](../elements/timecode.md), and only a TIMECODE.

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once PHONE CLOCK is chosen:

| Setting | What it does |
| --- | --- |
| **OFFSET** | added to the phone's time: `-01:00:00:00` is an hour back. Blank: the phone's time itself. |

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
