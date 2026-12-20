---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Views/EditControlPopup.Tcp.cs
  - easyOSC/Lang/elements/tcp.txt
checked: e8f25a49
---

# ![](../images/en/add/tcp.png){ .add-icon } TCP

<div class="element-top" markdown>
![The TCP](../images/en/elements/tcp.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/en/elements/tcp-misc.webp){ .window-part }](../images/en/elements/tcp-misc.webp)
</div>

A button that talks to a device in its own language: a projector's shutter, a video matrix's input, a recording in a
streaming program. It sends no OSC: its name is only its label.

## Play it

Tap it: it sends its command. The button then says what the device answered: **SENT**, **NO ANSWER**, **WRONG
PASSWORD**, **UNREACHABLE**...

## Its devices

**DEVICE** first: nothing else appears until one is chosen.

| DEVICE | Talks | Port by default |
| --- | --- | --- |
| **PJLink** | to projectors that speak PJLink: power, shutter, input, freeze... | 4352 |
| **Panasonic** | to Panasonic projectors | 1024 |
| **Barco (Pulse)** | to Barco projectors that speak Pulse | 9090 |
| **Barco (older, binary)** | to older Barco projectors: its commands go out blind, it answers nothing | 43680 |
| **Lightware MX2** | to the matrix: an input to one output or several, a preset, a lock, a mute | 6107 |
| **Blackmagic Videohub** (BETA) | to the router: an input to one output or several, an output locked | 9990 |
| **Blackmagic HyperDeck** (BETA) | to the recorder: play, record, stop, a clip, loop | 9993 |
| **vMix** (BETA) | cut, fade, an input to preview or program, overlays, recording, streaming, a title's text, volume | 8099 |
| **Bitfocus Companion** (BETA) | a button of its grid pressed, held or turned, a text, a variable | 8000 |
| **Resolume Arena / Avenue** (BETA) | a clip, a column, a layer cleared, bypassed or solo, the levels, the tempo | 8080 |
| **PIXERA** (BETA) | to the media server through its API | 1400 |
| **Datapath Fx4** | to the wall controller | 80 |
| **OBS** (BETA) | to OBS through its WebSocket server: scenes, recording, streaming, media... See [the tutorial](../tutorials/obs.md). | 4455 |
| **HTTP command (generic)** | any GET, POST or PUT, with a body if needed | 80 |
| **Custom (no profile)** | any text, sent exactly as typed | 23 |

## Its settings in EDIT

![Its EDIT window: OBS, its address set by an IP](../images/en/elements/tcp-edit.webp){ .phone-shot }

Here a button set on OBS (mute an audio source), its address set by an [IP](ip.md).

| Setting | What it does |
| --- | --- |
| **FIND ON THE NETWORK** | looks for the device on the phone's networks and fills its address |
| **SCAN ITS QR CODE** | OBS: reads its address and password from its connect QR code (in OBS: Tools › WebSocket Server Settings › Show Connect Info) |
| **TARGET**, the port | the device's address, and its port |
| **TIMEOUT** | how long it waits for an answer: 100 to 30000 ms |
| **PASSWORD** | when the device asks for one |
| **ACTION** | what the button does: power, shutter, input, a scene... and its values |
| **ON ONLY** / **OFF ONLY** | a button that only switches on, or only off |
| **STATE · ASK THE DEVICE EVERY** | how often it asks the device its state, in seconds; 0 is never |
| **LEARN** | for a device that says what changes on it (Lightware MX2, Videohub, HyperDeck, vMix, OBS): do it there, it is listed; tap it and the button takes it |
| **SNIFF** | asks the device what it has: a projector's inputs, a matrix's inputs, outputs and presets by name |
| **ON THE WIRE** | the command itself. Typed by hand, it is sent exactly as it stands; [RESET](reset.md) puts the device's own command back. |
| **QUERY NOW** | asks the device at once, and shows its answer |
| **THE IP ELEMENT SETS ITS ADDRESS** (MISC SETTINGS) | on: the button takes the address of the layout's [IP](ip.md), chosen by its name when there are several; its own address is greyed, *Set by* that IP, and the button shows the address at its foot. Off: it keeps its own address. |

## One shot, or a toggle

With one command, a tap sends it once. With a second line filled in, taps switch between the two, and the button lights
from what the device answers: asked at start, every so many seconds, and after each tap. A device that cannot be asked
keeps what it last sent.

!!! warning "Passwords in clear"
    HTTP devices send their password in clear (HTTP Basic) unless the address is `https://`: anyone on the same network
    can read it.

!!! note "In the basic edition"
    Two TCP buttons. A third needs easyOSC Pro.
