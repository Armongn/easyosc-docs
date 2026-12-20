---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Lang/windows/edit.txt
checked: c0ee6cf3
---

# ![](../images/en/add/sensors.png){ .add-icon } SENSORS

<div class="element-top" markdown>
![The SENSORS switch](../images/en/elements/sensors.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/sensors-osc.webp){ .window-part }](../images/en/elements/sensors-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/sensors-misc.webp){ .window-part }](../images/en/elements/sensors-misc.webp)
</div>

One switch for the whole tab: it arms every element of the tab that a sensor drives, and disarms them. One per tab.

Every sensor, what it reads and its settings: see [Sensors](../sensors/index.md).

## Play it

Tap it: on, the phone's sensors move the elements rigged to them; off, they stop and the fingers have them back. **DEFAULT**, in its
window: on or off at rest, and where [RESET](reset.md) brings it back.

## With the elements' own switches

An element rigged to a sensor can carry its own **SENSOR ON / OFF** switch (**ADD A SENSOR SWITCH TO THIS CONTROL**, in its
window). Without one, its sensor is always armed, or armed by the tab's SENSORS switch when the tab has one.

How to rig a sensor to an element: [the compass tutorial](../tutorials/wheel-on-compass.md).

!!! note "In the basic edition"
    This switch needs easyOSC Pro: the basic edition's + ADD does not have it. The sensors it has on your own elements:
    [Sensors](../sensors/index.md).
