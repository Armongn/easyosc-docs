---
sources:
  - easyOSC/Views/SettingsPage.Node.cs
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: c8d15ec5
---

# NODE

![⚙️ NODE](../images/en/settings/node.webp){ .phone-shot }

**easyOSCNode**, the NODE, is a small free Windows program that relays easyOSC through a computer. Pair the phone with it
over Wi-Fi, a USB cable or Bluetooth: everything the phone sends then leaves from the computer, on the computer's own
networks. Use it to reach a wired show network that has no Wi-Fi, or for a steadier link over a USB cable. It also carries
the [MIDI](../glossary.md#midi) of the elements.

Step by step: [Connect the NODE](../tutorials/connect-node.md).

| Setting | What it does |
| --- | --- |
| the round button | lit, it links to the computers known (searching) or plays; tapped again, it pauses them, or stops searching. The tile says *CONNECTED*, or *PAUSED*. A paused computer stays in the list, *PAUSED* in yellow before its name. |
| **DOWNLOAD THE NODE FOR WINDOWS** | downloads easyOSCNode; **SHARE** sends its link, **OPEN ITS PAGE** opens it |
| **NODE PAIRING** · **SCAN A QR** | scans the QR the NODE shows (**ADD A PHONE** on the computer) |
| **NODE PAIRING** · **TYPE A COMPUTER'S CODE** | types the code the NODE shows, for a pairing over Wi-Fi |
| **COMPUTERS KNOWN** | each computer paired: **RECONNECT**, **PAIR AGAIN**, **FORGET** (the next link over Wi-Fi asks the code again), **CLOSE NODE** (it must be started again on that computer) |
| **RECEIVES ON** | the port the NODE receives this phone's OSC on |

Over a USB cable: switch on **USB tethering** in Android's settings (Hotspot & tethering), then run the NODE: it connects by
itself.
