---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-ultrasound-doppler.png){ .add-icon } ULTRASOUND DOPPLER

![Its settings in the EDIT window](../images/en/sensors/ultrasound-doppler.webp){ .phone-shot }

*hand speed*

The loudspeaker plays a steady tone the ear does not hear, and the microphone hears it bounce off your hand: higher while the hand comes closer, lower while it goes away. It measures the hand MOVING, not where it is. It may not work on every phone.

**Drives** a [FADER](../elements/fader.md), a [KNOB](../elements/knob.md) or a [WHEEL](../elements/wheel.md), and one axis of a pad, a COLOUR or a [SPHERE](../elements/sphere.md) set to **AXIS · SEPARATE**.

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once ULTRASOUND DOPPLER is chosen:

| Setting | What it does |
| --- | --- |
| **METHOD** · SPEED | the hand's speed: 50 % still, up coming closer, down going away, MAX SPEED at the ends; back to 50 % when the hand stops |
| **METHOD** · POSITION | the speed added up, from 50 % when armed: closer moves it up, away down, RANGE at the ends. It drifts: RETURN brings it back to 50 %. |
| **FREQUENCY** | the tone. 19-20 kHz is silent to most people. If the tone's level stays near -90 dB, this phone filters it out: try lower, 18 kHz (some will hear it). |
| **VOLUME** | louder, a stronger bounce off the hand. Start high, then lower it until the readings get worse. |
| **SENSITIVITY** | how faint a bounce still counts. Nothing moves with the hand moving: raise it. It moves with no hand: lower it. |
| **GATE** | how far a movement must stand out of the room's noise. It moves on its own: raise it. It misses slow gestures: lower it. |
| **SMOOTHING** | steadier readings, a little later |
| **MAX SPEED** | the hand's speed at the ends of the element: about 30 cm/s for slow gestures, 100 for quick ones |
| **RANGE** | POSITION: how far the hand travels from 50 % to an end |
| **RETURN** | POSITION: how much of the way back to 50 % it goes each second the hand is still. 0 % shows the drift as it is. |

The tone plays at the media volume: at 0, nothing comes out and the element does not move.

In BETA.

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
