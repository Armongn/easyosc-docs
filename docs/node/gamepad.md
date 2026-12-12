---
sources:
  - easyOSCNode/MonitorGamepad.cs
  - easyOSCNode/GamepadSends.cs
  - easyOSCNode/GamepadState.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
---

# GAMEPAD

![GAMEPAD](../images/en/node/gamepad.webp){ .pc-shot }

The fourth tab of [MONITOR](monitor.md): the gamepads of this computer, live, and what they do sent in OSC and in MIDI. By
cable or over Bluetooth: an Xbox or a PlayStation pad, another one, or [easyOSC's on the phone](../tutorials/bluetooth.md).

Click a pad in **PADS DETECTED** to see it. What is pressed lights up; at the right, each control with its value, its OSC
address and its MIDI.

<div class="clear"></div>

## Send in OSC

1. **OSC TO** and **PORT**: where it goes, `127.0.0.1` (this computer) and `13000` at first.
2. Press the green **SEND**: it says **ON**. Every button, stick and trigger of every pad goes there, the node's window hidden too.

| Setting | What it does |
| --- | --- |
| **ROOT PATH** | this pad's own, before its addresses. Empty: `/gamepad1`, `/gamepad2`... |
| an address | double-click its line to change it. Empty: automatic again. |

A pad unplugged, then plugged in again, finds its number, its root path and its addresses, even beside another of the same
model.

## Send in MIDI

1. **MIDI CHANNEL**: 1 to 16.
2. Press the pink **SEND**: it says **ON**. Each pad becomes a MIDI device of this computer.
3. **MIDI ROUTING** says [where it goes](routing.md).

## The values

| Control | OSC | MIDI |
| --- | --- | --- |
| a button | `1` pressed, `0` let go | a note, from 36 |
| a stick | `0` to `1`, `0.5` at rest | a controller, from CC 20 |
| a trigger | `0` let go, `1` pressed right down | a controller |
| gyroscope, accelerometer | `0` to `1`, `0.5` still | a controller |

The gyroscope and the accelerometer are those of PlayStation pads: an Xbox pad has none. The phone's go out from easyOSC
itself: [Sensors](../sensors/index.md).
