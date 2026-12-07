---
sources:
  - easyOSC/Lang/windows/sensors.txt
  - easyOSC/Services/SensorService.cs
checked: 3725c96f
---

# ![](../images/en/sensors/icon-compass.png){ .add-icon } Rig a sensor to an element (a compass on the wheel)

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

A [**WHEEL**](../elements/wheel.md) turned by the phone itself: it points where the phone points, clockwise from magnetic north, 0 to 360°.

## Steps

1. Open **MY LAYOUT** and tap **EDIT**.
2. Tap **+ ADD…**, then **WHEEL**.
3. Double-click the wheel to open its window.
4. **NAME**: type `HEADING`.
5. In **SENSORS**, tap **ASSIGN TO A SENSOR AXIS** and choose [**COMPASS**](../sensors/compass.md).

    ![](../images/en/tutorials/wheel-on-compass-1.webp){ .phone-shot .below }
6. Tap **UPDATE**, then **EDIT** to leave edit mode.

    ![](../images/en/tutorials/wheel-on-compass-2.webp){ .phone-shot .below }

Turn around with the phone flat: the wheel follows, and sends its value to `/easyOSC/HEADING` as it moves.

![](../images/en/tutorials/wheel-on-compass-3.webp){ .phone-shot .below }

!!! tip "A steady reading"
    The compass reads the Earth's magnetic field: speakers and steel truss can throw it off, and magnetic north is a few
    degrees to over 20° from true north, depending on where you are.

## Switch it on and off

Without a switch, the sensor is always on. To start and stop it on stage, either:

- tick **ADD A SENSOR SWITCH TO THIS CONTROL** in the wheel's window: a switch appears on the wheel;
- or add a **SENSORS** element to the tab: one switch for every sensor of the tab.

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs (their GYROSCOPE and ACCELEROMETER). A sensor on any element of your own is
    easyOSC Pro.

Next: [send it in OSC and DMX](osc-and-dmx.md).

## Video tutorial

The whole tutorial on the phone: each step written at the bottom, an amber ring where the finger touches.

<video class="tutorial-video" controls loop muted playsinline preload="metadata" src="../../videos/en/wheel-on-compass.mp4"></video>
