---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-compass.png){ .add-icon } COMPASS

![Its settings in the EDIT window](../images/en/sensors/compass.webp){ .phone-shot }

*north, 0-360°*

The magnetometer: where the phone points, clockwise from magnetic north. Magnetic north is a few degrees to over 20° from true north, depending on where you are; speakers and steel truss can throw it off.

**Drives** a [FADER](../elements/fader.md), a [KNOB](../elements/knob.md) or a [WHEEL](../elements/wheel.md), and one axis of a pad, a COLOUR or a [SPHERE](../elements/sphere.md) set to **AXIS · SEPARATE**.

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once COMPASS is chosen:

| Setting | What it does |
| --- | --- |
| **POINT 0** | **SET**: SET HERE takes the current reading as point 0, then adjust it by hand.<br>**ON ACTIVATION**: point 0 is taken each time the element is armed, by its sensor switch or the tab's [SENSORS](../elements/sensors.md).<br>**NOT**: the reading is used as it comes. |
| **KEEP HEADING NORTH** | on: the pointer stays on north as the phone turns, like a compass needle, and what goes out follows it. Off: the wheel reads where the phone points, from POINT 0. |
| **OFFSET** | with KEEP HEADING NORTH: -180 to +180°, clockwise from north. 90 points the needle east. |

Step by step: [Rig a sensor to an element (a compass on the wheel)](../tutorials/wheel-on-compass.md).

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
