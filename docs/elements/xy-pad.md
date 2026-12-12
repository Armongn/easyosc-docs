---
sources:
  - easyOSC/Controls/XYPadView.cs
  - easyOSC/Lang/elements/xypad.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/en/add/xy-pad.png){ .add-icon } X/Y PAD

<div class="element-top" markdown>
![The X/Y PAD](../images/en/elements/xy-pad.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/xy-pad-osc.webp){ .window-part }](../images/en/elements/xy-pad-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/xy-pad-misc.webp){ .window-part }](../images/en/elements/xy-pad-misc.webp)
</div>

A square with two values: **X** across, **Y** up and down (1 at the top). A camera's position, a sound's place on stage.
Over Bluetooth it can also be the computer's trackpad.

## Play it

Touch it anywhere: the point jumps under your finger and follows it. Its X and Y are written in its top right corner.

## What it sends

X and Y in **one message**, two floats from 0 to 1 by default, so both always arrive together:
`/easyOSC/XY_PAD 0.25 0.8`. Each axis has its own VALUE, in the forms of a fader: see
[OSC messages](../osc/messages.md#the-values-form). To send each axis to its own address, see
[several messages](../osc/messages.md#several-messages).

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **MIN X**, **MAX X** · **MIN Y**, **MAX Y** | each axis's range, shown on the pad and sent with the INTEGER or FLOAT forms |
| **DEFAULT X** · **DEFAULT Y** | where the point starts, and where [RESET](reset.md) brings it back |
| **SPRING BACK ON RELEASE** | the point returns to its DEFAULT as soon as you let go |
| **GET OSC FEEDBACK** | what comes back at its address moves the point, never sent back |
| **USE AS TRACKPAD** | on: it moves the computer's pointer over BLUETOOTH. Tap to click, two-finger tap to right-click, two-finger drag to scroll. No OSC while on. |
| **MOUSE SPEED** | the pointer's speed, 0.3x to 4.0x |
| **DISPLAY MOUSE BUTTONS ON TRACKPAD** | LEFT and RIGHT along the bottom of the pad: hold one and move another finger to drag |

## DMX, MIDI and sensors

| | |
| --- | --- |
| **DMX** | two channels, X then Y (four in [**16-BIT**](../glossary.md#16-bit)): see [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | two CCs through [easyOSCNode](../glossary.md#easyoscnode): X on its number, Y on the next |
| **SENSORS** | the phone's tilt or motion can move the point. **AXIS**: **ALL**, one source moves both axes; **SEPARATE**, each axis has its own. Its SENSOR ON / OFF switch sits under the pad. |
