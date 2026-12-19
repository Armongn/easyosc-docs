---
sources:
  - easyOSCNode/RoutingPage.cs
  - easyOSCNode/CrosspointMatrix.cs
  - easyOSC/Lang/windows/node.txt
checked: c7549849
---

# MIDI ROUTING

![MIDI ROUTING](../images/en/node/routing.webp){ .pc-shot }

Sends this computer's [MIDI](../glossary.md#midi) devices to other computers running easyOSCNode, and back: a controller
plugged into one computer plays on another. Remember to run a node on the target computers.

The first time, both computers show the same code: **ACCEPT** on both. Once linked, the other computer can also send OSC,
DMX and TCP through this one, and scan its network.

## SENDING

A row for each MIDI device of this computer, a column for each computer: tick a box to send that device there. Orange: the
computer is not reached. The phones linked to this node, and the pads of [GAMEPAD](gamepad.md) that send, are rows too.
The tab's green dot: a device is routed.

<div class="clear"></div>

| Column | What it does |
| --- | --- |
| **ANSWER FROM** | the computer whose answer (lights, motor faders) goes back to the device |
| **OSC** | the device's MIDI sent as OSC to the **OSC TARGET** (IP:port): `/midi/1/note/60`, `/midi/1/cc/7`, `/midi/1/pitch`... Click its head to set it. No node is needed for OSC. |

## RECEIVING

Each device that arrives from another computer (**FROM**), and where it arrives: **its own port**, made by the node, or a
MIDI output you choose. Pick that port in your programs.

| Setting | What it does |
| --- | --- |
| **+ ADDRESS** | the IP address of a computer running easyOSCNode that is not found by itself.<br>The **magnifier** in the field lists the machines [NETWORK SCAN](scan.md) found: pick one, then **+ ADDRESS**. |
| **HIDE THE DEVICES NOT PLUGGED IN** | they leave the lists; their routes are kept for their return |
| **FORGET** | drops a device's routes: as a device never met |
