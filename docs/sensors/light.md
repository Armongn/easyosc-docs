---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-light.png){ .add-icon } LIGHT

![Its settings in the EDIT window](../images/en/sensors/light.webp){ .phone-shot }

*lux*

The front light sensor, in lux, between MIN and MAX. Its curve is LOG by default, as the eye sees light.

**Drives** a [FADER](../elements/fader.md), a [KNOB](../elements/knob.md) or a [WHEEL](../elements/wheel.md), and one axis of a pad, a COLOUR or a [SPHERE](../elements/sphere.md) set to **AXIS · SEPARATE**.

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once LIGHT is chosen:

| Setting | What it does |
| --- | --- |
| **MIN**, **MAX** | the light, in lux, that reads 0 % and 100 % |
| **POINT 0** | **SET**: SET HERE takes the current reading as MAX (100 %), so the range fits the room; the reading can then be typed by hand.<br>**ON ACTIVATION**: the reading when the element is armed becomes MAX. |
| the curve | LOG by default; tap it to change its shape |

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
