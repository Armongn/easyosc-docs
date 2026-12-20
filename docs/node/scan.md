---
sources:
  - easyOSCNode/ScanPage.cs
  - easyOSC/Services/NetworkScan.cs
  - easyOSC/Lang/windows/node.txt
checked: 6424e671
---

# NETWORK SCAN

![NETWORK SCAN](../images/en/node/scan.webp){ .pc-shot }

Lists the machines on this computer's networks: their name, IP address, MAC and maker, and what answers
[Art-Net](../glossary.md#art-net). **SCAN** asks again; the slider at the right sets how wide: **/24** (this computer's own
network, a few seconds), **/22**, **/16**, **/8**. Wider than /24, a bar shows the progress, with **CANCEL**.

<div class="clear"></div>

| Setting | What it does |
| --- | --- |
| **+ REMOTE NODES** | also asks each node linked to this one what it finds on its own networks; **SEEN BY** says who found each machine |
| **SHOW IPv6** | each machine's IPv6 address under its IPv4 |

| Column | Says |
| --- | --- |
| **NAME** | the name the machine gives itself, or yours |
| **IP** | its address: the one to type in the phone |
| **MIDI ROUTING** | ✓: its address is in MIDI ROUTING |
| **NODE** | ✓: easyOSCNode runs on it |
| **SEEN BY** | the node that found it |
| **MAC**, **MAKER** | its network card, and who made it |
| **ART-NET** | what answers Art-Net there (a DMX node, a lighting console, a media server...): the [universes](../glossary.md#universe) it receives and sends, then its name. A phone linked to this node: the universes it sends through it. Cut? Leave the pointer on the row to read it whole. |

Click a column's head to sort by it, again the other way. Right-click a machine: **Add to MIDI ROUTING**, **Rename…** (a
name of your own, kept by its MAC), **PAIR THIS NODE** (a node found but not paired with this one). A computer running
easyOSCNode is recognised from the first scan.
