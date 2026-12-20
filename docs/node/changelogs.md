---
sources:
  - easyOSCNode/NodeWindow.cs
checked: 7c660eec
---

# Changelogs Node

What each version of easyOSCNode brought, the newest first. Download the last one: [easyOSCNode](index.md). The app has
[its own](../changelogs.md).

## 2.0.2 { #v2-0-2 }

*December 2026*

- [MIDI ROUTING](routing.md) in two panes: what arrives on the left, what leaves on the right, each device's route written in words
- Its addresses picked from the [NETWORK SCAN](scan.md) with the magnifier, a yellow dot where a node runs
- NETWORK SCAN: the universes each Art-Net device receives and sends
- Messages a second: everything the phone sends is counted
- A phone you forget stays forgotten; if the list cannot be saved, the node says so and tries again
- Heavy traffic over a long show no longer fills its memory
- A gamepad let go and taken again at once goes on answering
- **?**: a button opens this documentation

## 2.0.0 { #v2-0-0 }

*December 2026*

- One window, in tabs: drag one out, and it gets a window of its own
- NEW: [GAMEPAD](gamepad.md) - the gamepads of the computer and easyOSC's, live, sent in OSC and in MIDI
- [MONITOR](monitor.md), DMX: who sends, a line each, seen alone; a channel's last 10 seconds; EVERYTHING, 512 universes at once
- It hears Art-Net and sACN beside the show program, whichever was opened first, and says why nothing comes
- MONITOR, OSC and MIDI: the time of each message, a filter, copy and save
- One colour for each kind: OSC green, DMX yellow, MIDI pink, GAMEPAD violet
- It says when a program saturates the Wi-Fi
- NETWORK SCAN finds sleeping phones too
- MIDI timecode: its lead is whole from PLAY
- Lighter, its window open

## 1.9.1 { #v1-9-1 }

*December 2026*

- NEW: MONITOR - the OSC, DMX and MIDI coming in and going out
- The other nodes found at the first scan
- The OSC, DMX and MIDI boxes choose what the lists show

## 1.9.0 { #v1-9-0 }

*November 2026*

- Relay and replies across networks, from node to node
- NETWORK SCAN up to /16 and /8
- SETTINGS and ABOUT, two buttons

## 1.8.1 { #v1-8-1 }

*November 2026*

- NETWORK SCAN with remote nodes, RENAME, columns to sort and arrange
- Timecode: steadier MIDI and Art-Net

## 1.8.0 { #v1-8-0 }

*November 2026*

- MIDI to OSC
- It remembers your phones

## 1.7.0 { #v1-7-0 }

*November 2026*

- NEW: MIDI - your elements send and receive MIDI, no driver on Windows 11 25H2
- MIDI ROUTING: share a MIDI device between the computers of your network
- NETWORK SCAN
- Lighter in the background

## 1.6.0 { #v1-6-0 }

*November 2026*

- DMX BLACKOUT per phone

## 1.5.0 { #v1-5-0 }

*November 2026*

- One computer, many phones: it links them all, by QR code

## 1.4.0 { #v1-4-0 }

*October 2026*

- Up to 8 phones on one NODE

## 1.3.0 { #v1-3-0 }

*October 2026*

- The first version: it sends what your phone sends, from the computer, over USB, Wi-Fi or Bluetooth
