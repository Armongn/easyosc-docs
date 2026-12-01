---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-proximity.png){ .add-icon } PROXIMITY

![Its settings in the EDIT window](../images/en/sensors/proximity.webp){ .phone-shot }

*close · far*

The proximity sensor, by the earpiece: close is a press, far a release.

**Drives** a [TRIGGER](../elements/trigger.md) or a [TOGGLE](../elements/toggle.md).

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once PROXIMITY is chosen:

| Setting | What it does |
| --- | --- |
| **BEHAVIOUR** · FLIP ON APPROACH | a TOGGLE flips each time something comes close |
| **BEHAVIOUR** · ON WHILE NEAR | on while something is close, off when it goes |
| **HOLD-OFF** | after each change the sensor is ignored this long, so a hand at the edge of its reach does not make it flicker |

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
