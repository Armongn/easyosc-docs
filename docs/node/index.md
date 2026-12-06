---
sources:
  - easyOSCNode/NodeWindow.cs
  - easyOSCNode/PhoneRows.cs
  - easyOSC/Lang/windows/node.txt
checked: ed70568e
---

# ![](../images/en/icons/node.png){ .add-icon } easyOSCNode

![The NODE's window](../images/en/tutorials/connect-node-1.webp){ .pc-shot }

easyOSCNode is a small free program for Windows. The phone sends to it, by a USB cable or over Wi-Fi, and it sends on from
the computer: [OSC](../glossary.md#osc), [DMX](../glossary.md#dmx) and [MIDI](../glossary.md#midi). Use it to reach a
wired show network that has no Wi-Fi, or for a steadier link. Step by step: [Connect the NODE](../tutorials/connect-node.md).

--8<-- "_includes/node-downloads.md"

**On the phone:** [easyOSC Pro](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc.pro) or
[easyOSC, the basic edition](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc), on Google Play.

<div class="clear"></div>

## Its window

| Part | What it does |
| --- | --- |
| **MIDI ROUTING** | this computer's MIDI devices sent to other computers: [MIDI ROUTING](routing.md) |
| **NETWORK SCAN** | the machines on the network, their name, IP and maker: [NETWORK SCAN](scan.md) |
| **MONITOR** | the OSC, DMX and MIDI coming in and going out: [MONITOR](monitor.md) |
| **NETWORK CONNECTIONS** | opens Windows' Network Connections, to set this computer's IPv4 and IPv6 addresses |
| **☰** and **?** | [SETTINGS](settings.md) and [ABOUT](about.md) |
| under the buttons | each network adapter of this computer, its **IPv4 address**, DHCP or fixed: the address the phone sends to |
| the status | *Waiting for a phone*, or the phones it sends for, and the messages a second |

Each phone linked has its column: a line for each address it sends to, its rate and its count at the left, OSC in green,
DMX in yellow, MIDI in fuchsia. The **OSC**, **DMX** and **MIDI** boxes above choose what the lists show: DMX unticked at
first (its lines would flood the window), each box kept as you leave it. Unticked, a kind is neither shown nor counted;
the node still sends it.

| Button | What it does |
| --- | --- |
| **PAUSE** / **RESUME** | nothing more goes through this node for that phone; the link stays |
| **CLEAR** | empties that phone's list of messages |
| **DMX BLACKOUT** | sends black on every DMX universe that phone sent through here |
| **REFRESH** | asks the phone for its settings again; the destinations start from zero |
| **REVOKE** | cuts that phone off now; when it comes back, you are asked whether to allow it |
| **ADD A PHONE** | shows a QR code to scan with easyOSC: that phone links to this node |
| **DETAILS** | shows or hides, on the right, each phone's settings and its messages by destination |
| **REDUCE** | hides the window: the node keeps running, its icon by the clock |
| **QUIT** | stops the node: the phones lose their link to this computer |
