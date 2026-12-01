---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-rotation.png){ .add-icon } ROTATION

![Its settings in the EDIT window](../images/en/sensors/rotation.webp){ .phone-shot }

*nod · aim · twist*

The accelerometer and the gyroscope together: the phone's turns, nod about X (red), aim about Y (green), twist about Z (blue); the ball turns with the phone. It HOLDS where you stop. No north: a slow drift about the vertical, which point 0 re-centres.

A **3D** sensor, for the elements in three dimensions: it **drives** a [SPHERE](../elements/sphere.md) or a [COLOUR](../elements/colour.md), its R, G and B (**ASSIGN TO PHONE MOTION**).

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once ROTATION is chosen:

| Setting | What it does |
| --- | --- |
| **POINT 0** | **SET**: SET HERE takes the current reading as point 0, then adjust it by hand.<br>**ON ACTIVATION**: point 0 is taken each time the element is armed, by its sensor switch or the tab's [SENSORS](../elements/sensors.md).<br>**NOT**: the reading is used as it comes. |
| **INVERT** | turns an axis the other way: what the sphere shows and sends |

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
