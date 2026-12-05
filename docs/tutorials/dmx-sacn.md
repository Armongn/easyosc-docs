---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

# ![](../images/en/icons/dmx.png){ .add-icon } Send DMX over sACN

[sACN](../glossary.md#sacn) (E1.31) carries [DMX](../glossary.md#dmx) over the network too, by
[multicast](../glossary.md#multicast): each universe has its own group, and the receivers that want it join it. Consoles,
media servers and many nodes take it.

## Switch on sACN

1. Open ⚙️, then the **DMX** tile.

    ![⚙️ DMX, sACN](../images/en/tutorials/dmx-sacn-1.webp){ .phone-shot .below }
2. **PROTOCOL**: **sACN**.
3. **RECEIVER ADDRESS (optional)**: leave it blank to send to the universe's multicast group. Type an address only for a
   receiver waiting on its own address.
4. **PRIORITY**: 0 to 200. When two consoles send the same universe, the higher number wins: 100 is the usual.
5. **DEFAULT UNIVERSE WHEN NONE IS SET ON CONTROLS**: the universe, from 1 in sACN.
6. Tap **SEND DMX**.

Patch an element as for Art-Net: see [Patch a fader](dmx-artnet.md#patch-a-fader).

!!! note "The network"
    Multicast stays on its network: some Wi-Fi access points drop it or slow it down. If nothing arrives, try the
    receiver's own address, or a cable through the [NODE](connect-node.md).
