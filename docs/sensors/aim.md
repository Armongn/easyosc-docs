---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-aim.png){ .add-icon } AIM

![Its settings in the EDIT window](../images/en/sensors/aim.webp){ .phone-shot }

*pan and tilt*

The gyroscope, both axes: pan left and right, tilt up and down. It HOLDS where you stop instead of springing back. It drifts slowly; point 0 re-centres it.

A **2D** sensor, for the elements in two dimensions: it **drives** an [X/Y PAD](../elements/xy-pad.md) or a [POLAR PAD](../elements/polar-pad.md) (**ASSIGN TO PHONE MOTION**).

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once AIM is chosen:

| Setting | What it does |
| --- | --- |
| **POINT 0** | **SET**: SET HERE takes the current reading as point 0, then adjust it by hand.<br>**ON ACTIVATION**: point 0 is taken each time the element is armed, by its sensor switch or the tab's [SENSORS](../elements/sensors.md).<br>**NOT**: the reading is used as it comes. |

Its readings are smoothed by ⚙️ **SMOOTH GYROSCOPE**: 0 = raw readings, 100 = a slow, heavy average that irons out hand jitter.

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
