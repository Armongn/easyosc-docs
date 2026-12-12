---
sources:
  - easyOSC/Controls/SphereView.cs
  - easyOSC/Lang/elements/sphere.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/sphere.png){ .add-icon } SPHERE

<div class="element-top" markdown>
![The SPHERE](../images/en/elements/sphere.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/sphere-osc.webp){ .window-part }](../images/en/elements/sphere-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/sphere-misc.webp){ .window-part }](../images/en/elements/sphere-misc.webp)
</div>

A ball you turn in 3D: an object's orientation in a 3D program, a moving light, a camera.

## Play it

| Gesture | Does |
| --- | --- |
| one finger | rolls the ball, as a ball rolls under your hand |
| two fingers | twist it about the screen's own axis |
| a flick | with **FREE ROTATION**, it spins on and slows to a stop |
| a double tap | glides it back to its DEFAULT, with **DOUBLE TAP TO RESET POSITION** |

## What it sends

Two ways, set in its window:

| Mode | Sends |
| --- | --- |
| **3D SPHERE** | the three turns about X, Y and Z, in its **ROTATION ORDER**: -180° to 180° sent as 0 to 1 by default |
| **4D SPHERE** | the quaternion W, X, Y, Z: the rotation whole, with no gimbal lock. What 3D software reads. Raw, -1 to 1, by default. |

All values go in one message by default; their forms are on [OSC messages](../osc/messages.md#the-values-form).

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **DEFAULT** | where it starts, and what [RESET](reset.md) and a double tap return it to: roll the sphere, or type its turns |
| **LOCK AN AXIS** | a locked axis does not turn under the finger. A sensor still turns it. |
| **FREE ROTATION** | the ball turns under the finger as a trackball and spins on when flicked. The rings stay drawn, as guides. |
| **DOUBLE TAP TO RESET POSITION** | a double tap glides it back to its DEFAULT |
| **RESET · NO TURN** | its DEFAULT back to no turn at all |

## DMX and sensors

| | |
| --- | --- |
| **DMX** | 3D: three channels, one turn each, in the **ORDER** set. 4D: four channels, the quaternion's parts read 0 to 255, W X Y Z or X Y Z W as the receiving software expects. See [⚙️ DMX](../settings/dmx.md). |
| **SENSORS** | [**ROTATION**](../sensors/rotation.md) turns it with the phone: then the fingers leave it alone. Its name band is its SENSOR ON / OFF switch. |
