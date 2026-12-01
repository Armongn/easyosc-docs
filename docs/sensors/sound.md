---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/en/sensors/icon-sound.png){ .add-icon } SOUND

![Its settings in the EDIT window](../images/en/sensors/sound.webp){ .phone-shot }

*a band of frequencies, dB*

The microphone listens to the room. **FILTER** keeps part of the sound, **READ** says what is measured in it, and that moves the element. Nothing is recorded; it listens only while the app is on screen.

**Drives** a [FADER](../elements/fader.md), a [KNOB](../elements/knob.md) or a [WHEEL](../elements/wheel.md), and one axis of a pad, a COLOUR or a [SPHERE](../elements/sphere.md) set to **AXIS · SEPARATE**, or a [TRIGGER](../elements/trigger.md) or a [TOGGLE](../elements/toggle.md).

## Its settings

In the element's [EDIT window](../layouts/edit-window.md), **SENSORS**, once SOUND is chosen:

| Setting | What it does |
| --- | --- |
| **SPECTRUM** | the sound, live: drag the lines to set the band |
| **FILTER** | low-pass (everything below CUTOFF), high-pass (everything above), bell (centred between FROM and TO), notch (everything but FROM to TO: the music without the voice, for instance), band (between FROM and TO, sharp edges) |
| **FREQUENCY BAND** · FROM, TO | the band the filter keeps |
| **READ** · LEVEL | the loudest point of the filtered sound, in dB |
| **READ** · AVERAGE | the filtered sound's overall energy, in dB: steadier than LEVEL |
| **READ** · HIT | a sudden rise above THRESHOLD, a kick, a clap: the element jumps to 100 % and falls back with SMOOTH DOWN. A TRIGGER is pressed at each hit, a TOGGLE flips. |
| **READ** · PITCH | where the loudest frequency sits between the band's edges: 0 % at the low one, 100 % at the high one |
| **THRESHOLD** | below it the element reads 0 %: the room's noise stays out |
| **CEILING** | the level that reads 100 % |
| **SMOOTH UP**, **SMOOTH DOWN** | how slowly it rises and falls back. 0 %: at once; 30 % down holds a kick a moment. |
| **HOLD-OFF** | on a button: after each change the sound is ignored this long, so a level hovering at THRESHOLD does not make it flicker |

!!! note "In the basic edition"
    The basic edition's sensors drive the built-in tabs only. A sensor on any element of your own is easyOSC Pro.
