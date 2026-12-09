---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
---

!!! tip "Tip"
    A gesture or a shortcut worth knowing. The whole of it is in the [documentation](../index.md).

# Check before the show

![BEFORE THE SHOW](../images/en/tips/check-connections.webp){ .phone-shot }

At the top of ⚙️, **CHECK THE CONNECTIONS** tests everything at once and lists what to look at, **BEFORE THE SHOW**. Its lamp,
grey until then, turns red, orange or green with the result.

| Line | Says |
| --- | --- |
| OSC | sending or not, and whether each address answers on the network (tested about ten seconds: a computer just shut down is seen as gone) |
| DMX | going out, or off |
| Node | linked, paused, or none |
| Bluetooth | a computer joined, waiting, or not in use |
| Low-latency Wi-Fi | on, or off (⚙️ [MISC](../settings/misc.md)) |
| Battery | its level, charging or low |

OSC is [UDP](../glossary.md#udp): nothing ever answers an OSC message. A machine that answers proves it is reachable, not
that a program on it listens: only something moving at the far end proves that.
