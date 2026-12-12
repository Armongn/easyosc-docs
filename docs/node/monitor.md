---
sources:
  - easyOSCNode/MonitorPage.cs
  - easyOSCNode/MonitorDmx.cs
  - easyOSCNode/MonitorLines.cs
  - easyOSC/Models/DmxMonitor.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
---

# MONITOR

![MONITOR, its DMX tab](../images/en/node/dmx.webp){ .pc-shot }

What comes in and what goes out of this computer, in four tabs: **OSC** in green, **DMX** in yellow, **MIDI** in pink, and
[**GAMEPAD**](gamepad.md) in violet. It listens by itself to the tab shown, and to nothing once it is closed.

To watch two at once, drag a tab out: [a tab in a window of its own](index.md#own-window). **CLEAR** empties what is shown.

<div class="clear"></div>

## DMX

Who sends [Art-Net](../glossary.md#art-net) or sACN, and what. It works beside the show program on the same computer:
both hear, whichever was opened first.

**See what a program sends:**

1. Open **MONITOR**, then **DMX**. Each program, console or phone that sends has its line, with its universes.
2. Click its line: the two screens show that one alone.
3. Click a universe at the left: its 512 channels show at the right.
4. Click a channel: its last 10 seconds are drawn above.

| Part | What it does |
| --- | --- |
| **IP**, **PORT** | where it listens: `0.0.0.0` (every address of this computer) and `6454` (Art-Net) at first. The magnifier lists this computer's addresses. |
| **DMX DETECTED ON** | who sends, a line each: a program of this computer, another machine, a phone through the NODE. Its universes, its packets a second. Click a line to see that one alone. |
| **GRID**, **TABLE** | 512 universes at the left, the channels of the universe chosen at the right, as a grid or as a table |
| **EVERYTHING** | at the left, every channel of the 512 universes at once: [below](#everything) |
| **‹** **›** | the 512 universes before, or after. Or type a universe and press ENTER. |
| **%** | the values in %, instead of 0-255 |
| **LIT WHEN** | what lights a universe: a channel above 0, a packet received, or a value that changes |
| **CHANNEL … · LAST 10 SECONDS** | the curve of the channel you clicked |

The arrow keys move in the grids. Values in grey: that sender has stopped.

### EVERYTHING { #everything }

![MONITOR, DMX: EVERYTHING, 512 universes at once](../images/en/node/dmx-all.webp){ .pc-shot }

512 universes in one picture: a box for each, a point for each channel, from black (0) to yellow (255). One look tells what
moves, and where. The mouse says the channel under it; click a box, and its channels show at the right.

<div class="clear"></div>

### Nothing comes? { #nothing-comes }

The orange line at the bottom says why:

| It says | What to do |
| --- | --- |
| *Nothing comes from …* | the program sends nothing, or to a single address: set it to the address the line gives |
| *… is not an address of this PC* | a program hears only what arrives on its own computer: pick `0.0.0.0` |
| *… hears only what is sent to it on this PC* | `127.0.0.1` never hears what goes to everyone: pick `0.0.0.0` |
| *Wi-Fi saturated* | a program floods the Wi-Fi with broadcast: use a cable, or send to one precise address |

## OSC

![MONITOR, its OSC tab](../images/en/node/osc.webp){ .pc-shot }

**←** is what arrives on the **IP** and **PORT** typed (`0.0.0.0` and `13000`, the app's sending port, at first); **→** is
what the node sends. A line for each address, its rate and its count at the left.

A port the show program already listens on, on this computer, cannot be heard here too. And this port stays taken while
the tab is open.

<div class="clear"></div>

| Button | What it does |
| --- | --- |
| **TIME** | each message on its own line, with the time it came, to the millisecond |
| **FILTER** | only the lines that hold these words: `/fader`, `192.168.1.20`... |
| **COPY** | the last messages, with their times, ready to paste |
| **SAVE** | the same in a text file, to keep or to send to someone |

## MIDI

![MONITOR, its MIDI tab](../images/en/node/midi.webp){ .pc-shot }

**INPUT**: the MIDI input of this computer to listen to. What the node plays to its [routes](routing.md) shows too.
**TIME**, **FILTER**, **COPY** and **SAVE** are the same as in OSC.

<div class="clear"></div>

## GAMEPAD

The gamepads of this computer and easyOSC's, live, and what they send in OSC and in MIDI: [GAMEPAD](gamepad.md).
