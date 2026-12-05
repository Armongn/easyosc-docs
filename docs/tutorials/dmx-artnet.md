---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

# ![](../images/en/icons/dmx.png){ .add-icon } Send DMX over Art-Net

[Art-Net](../glossary.md#art-net) carries [DMX](../glossary.md#dmx) over the network, to an Art-Net node that turns it
into the DMX cable of the lights. Here: the phone on the same network as the node, a [FADER](../elements/fader.md) as a light's dimmer.

## Switch on Art-Net

1. Open ⚙️, then the **DMX** tile.

    ![⚙️ DMX, Art-Net](../images/en/tutorials/dmx-artnet-1.webp){ .phone-shot .below }
2. **PROTOCOL**: **Art-Net**.
3. The address: the node's own, or `255.255.255.255` to reach every node of the network
   ([broadcast](../glossary.md#broadcast)).
4. **DEFAULT UNIVERSE WHEN NONE IS SET ON CONTROLS**: the node's [universe](../glossary.md#universe), often 0.
5. Tap **SEND DMX**: the tile says *Transmitting to 255.255.255.255:6454*.

## Patch a fader

1. On a [layout](../layouts/edit.md) of your own, tap **EDIT**, then **+ ADD… › FADER**.
2. Double-click it. In **DMX**, **CHANNEL**: the

    ![The fader's DMX](../images/en/tutorials/dmx-artnet-2.webp){ .phone-shot .below }
   light's dimmer channel, 1 to 512. **UNIVERSE** blank: the one of [⚙️ DMX](../settings/dmx.md).
3. Tap **UPDATE**, then **EDIT** to play.

Move the fader: the light follows. ⚙️ DMX now says *1 control patched*.

!!! tip "Find a light"
    Which channel is that light on? A [FIXTURE TEST](../elements/fixture-test.md) sweeps the channels until it lights.
