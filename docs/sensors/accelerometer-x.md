---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-accelerometer-x.png){ .add-icon } ACCELEROMETER X

![Its settings in the EDIT window](../images/en/sensors/accelerometer-x.webp){ .phone-shot }

*tilt, roll left / right*

Roll the phone onto its side. It holds its position: it reads gravity, so it always knows which way is down.

**Drives** a [FADER](../elements/fader.md), a [KNOB](../elements/knob.md) or a [WHEEL](../elements/wheel.md), and one axis of a pad, a COLOUR or a [SPHERE](../elements/sphere.md) set to **AXIS · SEPARATE**.

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once ACCELEROMETER X is chosen:

| Setting | What it does |
| --- | --- |
| **POINT 0** | **SET**: SET HERE takes the current reading as point 0, then adjust it by hand.<br>**ON ACTIVATION**: point 0 is taken each time the element is armed, by its sensor switch or the tab's [SENSORS](../elements/sensors.md).<br>**NOT**: the reading is used as it comes. |

Its readings are smoothed by ⚙️ **SMOOTH ACCELEROMETER**: 0 = raw readings, 100 = a slow, heavy average that irons out hand jitter.

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
