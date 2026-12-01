---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

# Glossary

The words of the trade, in a sentence or two.

## OSC

Open Sound Control: messages a program sends another over the network, each an **address** (`/easyOSC/FADER`) and its
**arguments** (`0.5`). Music, video and lighting software read it. See [OSC messages](osc/messages.md).

## Address

An OSC message's name, like a path: `/easyOSC/FADER`. The receiving program decides what each address does.

## Argument

A value carried by an OSC message, with its type: a float (`0.5`), an integer (`3`), a string (`"GO"`), TRUE or FALSE.

## UDP

The way OSC travels: each message sent once, with no answer and no check that it arrived. Fast, which is why a show uses
it; nothing proves a message arrived but something moving at the far end.

## IP address

A machine's address on a network: `192.168.1.20`. easyOSC sends to the address of the computer running the program.

## Port

A number that picks the program on a machine: the computer's address finds the machine, the port finds the program
(`8000`). The program and easyOSC must use the same one.

## Unicast

To one machine, at its own address. The steadiest over Wi-Fi.

## Broadcast

To every machine of the network at once, at an address ending in `.255` (`255.255.255.255` everywhere). Over Wi-Fi it
arrives late and in bursts: prefer the machine's own address for OSC.

## Multicast

To the machines that joined a group address (`239.x.x.x`). sACN sends each universe to its own group.

## Root path

The start of every address easyOSC sends: `/easyOSC`. An element's address is the root path, then its name.

## DMX

The lights' own signal: up to 512 **channels** in a **universe**, each a level from 0 to 255, sent many times a second
down a DMX cable. easyOSC sends it over the network with Art-Net or sACN.

## Universe

One DMX line of 512 channels. A rig with many lights uses several universes, numbered.

## Channel

One of a universe's 512 values: a light's dimmer, its red, its pan. A light takes a run of channels from its address.

## 16-bit

A value on two channels instead of one: 65,536 steps instead of 256. A moving light's pan or tilt needs it for a smooth move.

## Art-Net

DMX over the network, to Art-Net nodes that turn it into DMX cables (port 6454). Broadcast, or one node's address.

## sACN

Streaming ACN (E1.31): DMX over the network by multicast, each universe to its own group (port 5568), with a **priority**
when two consoles send the same universe.

## Node (DMX)

A box that turns Art-Net or sACN from the network into the DMX cables of the lights. Not to be confused with easyOSC's
[NODE](settings/node.md).

## easyOSCNode

easyOSC's NODE: a free Windows program that relays the phone through a computer, its networks and its MIDI. See
[Connect the NODE](tutorials/connect-node.md).

## MIDI

The musical instruments' signal: **notes** (on, off) and **CC**s (controllers, 0 to 127) on 16 channels. easyOSC sends it
through easyOSCNode.

## CC

A MIDI controller: a number (0 to 127) and its value (0 to 127). A fader, a knob, a wheel send a CC.

## Latency

The delay between your finger and the far end. Over Wi-Fi a few milliseconds; [⚙️ MISC](settings/misc.md) **Low-latency Wi-Fi** keeps it steady.

## Tethering

Sharing the phone's connection over a USB cable or Bluetooth: the phone and the computer are then on one small network,
which the NODE or OSC use.
