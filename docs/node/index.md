---
sources:
  - easyOSCNode/NodeWindow.cs
  - easyOSCNode/NodeTabs.cs
  - easyOSCNode/PhoneRows.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
---

# ![](../images/en/icons/node.png){ .add-icon } easyOSCNode

![The NODE's window, a phone linked](../images/en/node/phone.webp){ .pc-shot }

easyOSCNode is a small free program for Windows. The phone sends to it, by a USB cable or over Wi-Fi, and it sends on from
the computer: [OSC](../glossary.md#osc), [DMX](../glossary.md#dmx) and [MIDI](../glossary.md#midi). Use it to reach a
wired show network that has no Wi-Fi, or for a steadier link. Step by step: [Connect the NODE](../tutorials/connect-node.md).

--8<-- "_includes/node-downloads.md"

**On the phone:** [easyOSC Pro](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc.pro) or
[easyOSC, the basic edition](https://play.google.com/store/apps/details?id=com.vincentlemoigne.easyosc), on Google Play.

<div class="clear"></div>

## Its window

| Tab or button | What it does |
| --- | --- |
| **NODE** | the phones linked, and what goes out for them: this page |
| **MIDI ROUTING** | this computer's MIDI devices sent to other computers: [MIDI ROUTING](routing.md). A green dot: a device is routed. |
| **NETWORK SCAN** | the machines on the network, their name, IP and maker: [NETWORK SCAN](scan.md) |
| **MONITOR** | the OSC, DMX and MIDI coming in and going out, and the gamepads: [MONITOR](monitor.md) |
| **NETWORK CONNECTIONS** | opens Windows' Network Connections, to set this computer's IPv4 and IPv6 addresses |
| **☰** and **?** | [SETTINGS](settings.md) and [ABOUT](about.md) |

## A tab in a window of its own { #own-window }

![The MONITOR's DMX in a window of its own, over the NODE](../images/en/node/popup.webp){ .pc-shot }

To watch the DMX and the phones at the same time, or to put the MONITOR on another screen:

1. Press the tab, and keep the button down.
2. Drag it out of the window, and let it go: it has a window of its own. Move it, resize it, put it where you want.
3. To put it back, close that window, or drag it onto the tabs.

**MIDI ROUTING**, **NETWORK SCAN** and **MONITOR** come out this way, and so do the MONITOR's own tabs: **OSC**, **DMX**,
**MIDI** and **GAMEPAD**. Drag a tab along its row to change their order. All of it is kept for the next start.

<div class="clear"></div>

## NODE

At the top right, each network adapter of this computer with its **IPv4 address**, DHCP or fixed: the address the phone
sends to. At the left, the status: *Waiting for a phone*, or the phones it sends for, and the messages a second.

Each phone linked has its column: a line for each address it sends to, its rate and its count at the left, OSC in green,
DMX in yellow, MIDI in pink. The **OSC**, **DMX**, **MIDI** and **TCP / HTTP** boxes choose what the lists show: DMX and
TCP / HTTP unticked at first, each box kept as you leave it. Unticked, a kind is neither shown nor counted; the node still
sends it.

| Button | What it does |
| --- | --- |
| **PAUSE** / **RESUME** | nothing more goes through this node for that phone; the link stays |
| **CLEAR** | empties that phone's list of messages |
| the square, **DMX BLACKOUT** | sends black on every DMX universe that phone sent through here |
| the red bin, **REVOKE** | cuts that phone off now; when it comes back, you are asked whether to allow it |
| **ADD A PHONE** | shows a QR code to scan with easyOSC: that phone links to this node |
| **DETAILS** | shows or hides, on the right, each phone's settings and its messages by destination. Its **REFRESH** asks the phone for its settings again. |
| **REDUCE** | hides the window: the node keeps running, its icon by the clock |
| **QUIT** | stops the node: the phones lose their link to this computer |

An orange line, *This computer floods the Wi-Fi*: a program of this computer sends to the whole network (broadcast) so
often that what the phones send comes late, and they may drop. In that program, set one precise address rather than the
whole network, or use a cable.
