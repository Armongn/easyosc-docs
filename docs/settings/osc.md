---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Views/SettingsPage.IpRows.cs
  - easyOSC/Lang/windows/settings.txt
checked: 43046d5c
---

# ⚙️ OSC

![⚙️ OSC](../images/en/settings/osc.webp){ .phone-shot }

Where easyOSC sends its OSC, and where it listens for what comes back. What each element sends is on
[OSC messages](../osc/messages.md).

## Send OSC

The **round button** on the OSC tile switches sending on and off, without opening the tile. Lit, easyOSC sends. It stays as
you leave it: on, easyOSC sends again from its next start, as DMX does.

## The address of the computer

**IP ADDRESS** is the address of the computer that runs your program, for example `192.168.1.20`. The phone and the
computer must be on the same network: the same Wi-Fi, or a cable.

| Address | What it reaches |
| --- | --- |
| a machine's own address (`192.168.1.20`) | that machine only. The best choice over Wi-Fi. |
| a [broadcast](../glossary.md#broadcast) address (ending in `.255`) | every machine of the network, but over Wi-Fi OSC then arrives late and in bursts: easyOSC warns you |

**▾**, at the right of the field, opens the **recent IP addresses** you have sent to. **SENDING PORT**, **RECEIVE PORT**
and **ROOT PATH** have their own **▾** too.

### Find the computer: the scan

Do not know the computer's address? The **magnifier** beside the [IP address](../glossary.md#ip-address) scans the network:

1. Tap the magnifier: **NETWORK SCAN** lists the machines it finds, with their name, address and maker - a computer whose
   firewall answers nothing too (a few seconds). While the circle turns, it goes on looking and adds what it finds.
2. Tap a machine.
3. **USE THIS ADDRESS?**: tap **OK**. Its address fills IP ADDRESS.

### Several computers at once: MULTICAST

Tick **MULTICAST**, beside IP ADDRESS, to send the same OSC to several machines: **+ ADD AN IP** adds an address, up to
four. **✕** takes one away.

### A cable

With a USB to Ethernet adapter, a line under the address says the phone's address on the cable (`🔌 CABLE · phone ...`),
and warns when the computer's address is not in the cable's range.

## Port and root path

| Setting | What it is |
| --- | --- |
| **SENDING PORT** | the port your program listens on |
| **ROOT PATH** | the start of every address, `/easyOSC` by default: see [the address](../osc/messages.md#the-address) |
| **RECEIVE PORT** | the port the phone listens on, for the elements with **GET OSC FEEDBACK** ticked and the **[RECEIVER](../elements/receiver.md)**s |

The phone listens on its RECEIVE PORT while SEND OSC is on and a tab has a RECEIVER, or an element with GET OSC FEEDBACK
ticked. Set your program to send its OSC to the phone's address on that port.

## Relay what comes in { #relay }

Tick **RELAY WHAT COMES IN**, at the end of the OSC settings: each OSC message that comes in goes on, as it is, to the
addresses above - never to its sender. One phone can so pass on what another sends it. Turn **RECEIVE PORT** on first: it
can have the same number as SENDING PORT. It relays while SEND OSC is on; its line says `from → to · messages relayed: n`. It is in **BETA**. Step by step:
[One phone relays another](../tutorials/relay.md).

## Check it

**CHECK THE CONNECTIONS**, at the top of ⚙️, says in one line whether easyOSC sends and whether a machine is at the address
you typed: green when it works, yellow when it could be better, red when it fails.
