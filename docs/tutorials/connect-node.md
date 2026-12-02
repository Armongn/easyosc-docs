---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: c8d15ec5
---

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

# ![](../images/en/icons/node.png){ .add-icon } Connect the NODE

![easyOSCNode on the computer](../images/en/tutorials/connect-node-1.webp){ .pc-shot }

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

⚙️'s NODE tile says *CONNECTED*. The NODE's window lists what goes out, to where, and **PAUSE** stops it.
**COMPUTERS KNOWN**, on the phone, reconnects or forgets a computer.

![The NODE's MONITOR](../images/en/tutorials/node-monitor.webp){ .pc-shot }

**MONITOR**, at the top of the NODE's window, shows what comes in and goes out, in three tabs: **OSC**, **DMX** and
**MIDI**. **IN** is what arrives on the IP and port typed (`0.0.0.0` and `13000` at first) once you click **LISTEN**; **OUT** is
what the NODE sends. DMX shows Art-Net or sACN in a grid of 512 universes, lit by the rule chosen (a channel above 0, a
packet received, a value that changes): click one to see its channels, as a grid or a table, in 0-255 or %. A port the show
program already listens on, on the same PC, cannot be heard too; Art-Net broadcast and sACN can. Closed, it listens to
nothing.
