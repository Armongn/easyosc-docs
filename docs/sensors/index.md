---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# Sensors

The phone's own sensors can move an element: tilt the phone and a fader follows, point it and a wheel turns. In an
element's [EDIT window](../layouts/edit-window.md), **SENSORS**, tap **ASSIGN TO A SENSOR AXIS** (a fader, a knob, a wheel), **ASSIGN TO PHONE MOTION**
(a pad, a [SPHERE](../elements/sphere.md)) or **ASSIGN TO A SENSOR** (a button, a [TIMECODE](../elements/timecode.md)), then choose one. A sensor the phone lacks is greyed,
*not on this phone*.

| Sensor | What it reads | What it does |
| --- | --- | --- |
| ![](../images/en/sensors/icon-accelerometer-x.png){ .add-icon } [**ACCELEROMETER X**](accelerometer-x.md) | roll, left / right | Roll the phone onto its side. |
| ![](../images/en/sensors/icon-accelerometer-y.png){ .add-icon } [**ACCELEROMETER Y**](accelerometer-y.md) | tilt, top toward / away | Tilt the top of the phone away from you and back. |
| ![](../images/en/sensors/icon-accelerometer-z.png){ .add-icon } [**ACCELEROMETER Z**](accelerometer-z.md) | screen up / down | Lay the phone screen up, then turn it over. |
| ![](../images/en/sensors/icon-gyroscope-x.png){ .add-icon } [**GYROSCOPE X**](gyroscope-x.md) | tilt speed | The gyroscope's SPEED, not an angle: it moves while you tilt the phone (nod it) and returns to the middle the moment you stop. |
| ![](../images/en/sensors/icon-gyroscope-y.png){ .add-icon } [**GYROSCOPE Y**](gyroscope-y.md) | pan speed | The gyroscope's SPEED: it moves while you pan the phone (sweep it left and right), then returns to the middle. |
| ![](../images/en/sensors/icon-gyroscope-z.png){ .add-icon } [**GYROSCOPE Z**](gyroscope-z.md) | roll speed | The gyroscope's SPEED: it moves while you roll the phone (twist it like a steering wheel), then returns to the middle. |
| ![](../images/en/sensors/icon-heading.png){ .add-icon } [**HEADING**](heading.md) | turn since point 0 | The gyroscope: how far the phone has turned since point 0. |
| ![](../images/en/sensors/icon-compass.png){ .add-icon } [**COMPASS**](compass.md) | north, 0-360° | The magnetometer: where the phone points, clockwise from magnetic north. |
| ![](../images/en/sensors/icon-magnetic-field.png){ .add-icon } [**MAGNETIC FIELD**](magnetic-field.md) | a magnet in the hand | The magnetometer's field strength: a small magnet in the hand, the closer the higher, stable when the hand is still. |
| ![](../images/en/sensors/icon-light.png){ .add-icon } [**LIGHT**](light.md) | lux | The front light sensor, in lux, between MIN and MAX. |
| ![](../images/en/sensors/icon-ultrasound-doppler.png){ .add-icon } [**ULTRASOUND DOPPLER**](ultrasound-doppler.md) | hand speed | The loudspeaker plays a steady tone the ear does not hear, and the microphone hears it bounce off your hand: higher while the hand comes closer, lower while it goes away. |
| ![](../images/en/sensors/icon-sound.png){ .add-icon } [**SOUND**](sound.md) | a band of frequencies, dB | The microphone listens to the room. |
| ![](../images/en/sensors/icon-feed.png){ .add-icon } [**FEED**](feed.md) | link to a feed | A [FEED](../elements/feed.md) element of the tab drives it, through its FIRST VALUE: the first number that value reads, on this element's own MIN - MAX. |
| ![](../images/en/sensors/icon-lfo.png){ .add-icon } [**LFO**](lfo.md) | link to an LFO | An [LFO](../elements/lfo.md) element of the tab drives it: its beats, on a curve of its own, the LFO's copied when it is linked. |
| ![](../images/en/sensors/icon-tilt.png){ .add-icon } [**TILT**](tilt.md) | a ball rolling on the screen | **2D**: for the elements in two dimensions, the [X/Y PAD](../elements/xy-pad.md) and the [POLAR PAD](../elements/polar-pad.md).<br>The accelerometer, both axes: level is centred, and the tilt sets which way and how far the point rolls. |
| ![](../images/en/sensors/icon-aim.png){ .add-icon } [**AIM**](aim.md) | pan and tilt | **2D**: for the elements in two dimensions, the [X/Y PAD](../elements/xy-pad.md) and the [POLAR PAD](../elements/polar-pad.md).<br>The gyroscope, both axes: pan left and right, tilt up and down. |
| ![](../images/en/sensors/icon-rotation.png){ .add-icon } [**ROTATION**](rotation.md) | tilt · pan · roll | **3D**: for the elements in three dimensions, the [SPHERE](../elements/sphere.md) and the [COLOUR](../elements/colour.md) (R, G, B).<br>The accelerometer and the gyroscope together: the phone's turns, tilt about X (red), pan about Y (green), roll about Z (blue); the ball turns with the phone. |
| ![](../images/en/sensors/icon-phone-clock.png){ .add-icon } [**PHONE CLOCK**](phone-clock.md) | time of day | For the [TIMECODE](../elements/timecode.md) alone.<br>The phone's clock: the time of day, in the phone's time zone, at the clock's RATE, shifted by OFFSET. |

To start and stop them on stage: a **SENSOR ON / OFF** switch on the element (**ADD A SENSOR SWITCH TO THIS CONTROL**), or
one switch for the whole tab, the [SENSORS](../elements/sensors.md) element.

Step by step: [Rig a sensor to an element (a compass on the wheel)](../tutorials/wheel-on-compass.md).

!!! note "In the basic edition"
    On any element of your own: the ACCELEROMETER (X, Y, Z and TILT), the COMPASS, AIM and ROTATION. The built-in tabs have their GYROSCOPE
    too. The other sensors on an element of your own need easyOSC Pro.
