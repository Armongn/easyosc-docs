---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: 78cd3c28
---

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

# ![](../images/en/icons/node.png){ .add-icon } Connect the NODE

![easyOSCNode on the computer, waiting for a phone](../images/en/node/window.webp){ .pc-shot }

The [NODE](../settings/node.md) ([easyOSCNode](../glossary.md#easyoscnode)) relays the phone through a Windows computer: everything easyOSC sends leaves
from the computer, on its own networks - a wired show network with no Wi-Fi, for instance.

## Install it

1. On the phone, ⚙️ **NODE › DOWNLOAD THE NODE FOR WINDOWS**, or **SHARE** its link to the computer.
2. On the computer, run **easyOSCNode.exe**. It waits in the corner of the screen, by the clock.

## Pair over Wi-Fi

1. The phone and the computer on the same Wi-Fi.
2. ![The pairing code](../images/en/tutorials/connect-node-2.webp){ .pc-shot } The computer shows *This phone wants to
   pair with this computer over Wi-Fi* and a code; the phone shows the same code. **ACCEPT** on both.
3. Or: on the computer, **ADD A PHONE** shows a QR; on the phone, ⚙️ **NODE › NODE PAIRING › SCAN A QR**.

## Over a USB cable

1. Plug the phone into the computer.
2. On the phone, Android's settings, **Hotspot & [tethering](../glossary.md#tethering)**: switch on **USB tethering**.
3. Run the NODE: it connects by itself.

## Then

![The NODE, a phone linked](../images/en/node/phone.webp){ .pc-shot }

⚙️'s NODE tile says *CONNECTED*. The NODE's window lists what goes out, to where, and **PAUSE** stops it.
**COMPUTERS KNOWN**, on the phone, reconnects or forgets a computer.

<div class="clear"></div>

## See what goes through { #see-what-goes-through }

![The NODE's MONITOR](../images/en/node/dmx.webp){ .pc-shot }

The **MONITOR** tab shows what comes in and goes out, live: OSC, DMX, MIDI and the gamepads. Nothing comes? An orange line
says why. All of it: [MONITOR](../node/monitor.md).
