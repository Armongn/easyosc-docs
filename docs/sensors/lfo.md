---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-lfo.png){ .add-icon } LFO

![Its settings in the EDIT window](../images/en/sensors/lfo.webp){ .phone-shot }

*link to an LFO*

An [LFO](../elements/lfo.md) element of the tab drives it: its beats, on a curve of its own, the LFO's copied when it is linked. It moves while that LFO runs and holds where it is when it stops.

**Drives** a [FADER](../elements/fader.md), a [KNOB](../elements/knob.md) or a [WHEEL](../elements/wheel.md), and one axis of a pad, a COLOUR or a [SPHERE](../elements/sphere.md) set to **AXIS · SEPARATE**.

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once LFO is chosen:

| Setting | What it does |
| --- | --- |
| **LINKED TO** | the LFO of the tab it follows |
| **LIKE SOURCE LFO** | on: its curve is the LFO's - change that LFO's curve and every element like it follows. Touch its curve here and it becomes its own. |
| **OFFSET** | where it runs in its beat against the LFO: 25 % more is a quarter of a cycle behind. Four elements a quarter apart make a chase. |

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
