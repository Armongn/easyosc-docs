---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-magnetic-field.png){ .add-icon } MAGNETIC FIELD

![Its settings in the EDIT window](../images/en/sensors/magnetic-field.webp){ .phone-shot }

*a magnet in the hand*

The magnetometer's field strength: a small magnet in the hand, the closer the higher, stable when the hand is still. The Earth's own field (25 to 65 µT) is the floor, and metal nearby moves it.

**Drives** a [FADER](../elements/fader.md), a [KNOB](../elements/knob.md) or a [WHEEL](../elements/wheel.md), and one axis of a pad, a COLOUR or a [SPHERE](../elements/sphere.md) set to **AXIS · SEPARATE**.

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once MAGNETIC FIELD is chosen:

| Setting | What it does |
| --- | --- |
| **MIN** | 0 % of the element: just above what the readout shows with the magnet away |
| **MAX** | 100 %: what it reads with the magnet at its closest. A small magnet a few cm away gives hundreds of µT; the sensor stops somewhere past 2000. |

**What to try**: a magnet in the hand, the phone still, close and away: the reading rises and falls. MIN just above the reading with the magnet away, MAX at the closest you want. Keep one side of the magnet towards the phone.

In BETA.

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
