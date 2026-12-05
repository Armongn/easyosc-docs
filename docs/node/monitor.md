---
sources:
  - easyOSCNode/MonitorWindow.cs
  - easyOSC/Models/DmxMonitor.cs
  - easyOSC/Lang/windows/node.txt
checked: ed70568e
---

# MONITOR

![MONITOR](../images/en/tutorials/node-monitor.webp){ .pc-shot }

What comes in and goes out, in three tabs: **OSC**, **DMX** and **MIDI**. **IN** is what arrives on the IP and port typed
(`0.0.0.0`, every address of this computer, and `13000`, the app's sending port, at first) once you click **LISTEN**;
**OUT** is what the node sends. A port the show program already listens on, on the same computer, cannot be heard here too;
Art-Net broadcast and sACN can. Closed, it listens to nothing.

<div class="clear"></div>

| Tab | What it shows |
| --- | --- |
| **OSC** | a line for each address, as in the node's window: IN in green, OUT in blue |
| **DMX** | **ART-NET** or **sACN** (universes 1 to 512), **IN** or **OUT**: a grid of 512 universes, each lit by the rule chosen in **LIT WHEN** (a channel above 0, a packet received, a value that changes); click one to see its channels, as a **GRID** or a **TABLE**, in 0-255 or **%** |
| **MIDI** | an **INPUT** of this computer: IN in pink; what the node plays to its routes: OUT in purple |

**CLEAR** empties every tab.
