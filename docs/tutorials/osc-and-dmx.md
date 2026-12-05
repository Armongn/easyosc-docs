---
sources:
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/settings.txt
checked: 3725c96f
---

# ![](../images/en/icons/osc.png){ .add-icon } The same signal in OSC and DMX

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

Every element can send OSC and DMX at once: OSC to your program, DMX ([Art-Net](../glossary.md#art-net) or [sACN](../glossary.md#sacn)) to the lights. Here, the
[compass wheel](wheel-on-compass.md) moves a light's pan too.

## Switch on DMX

1. Open ⚙️ and the **DMX** tile.

    ![](../images/en/tutorials/osc-and-dmx-1.webp){ .phone-shot .below }
2. Choose **Art-Net** or **sACN**.
3. Art-Net: type the node's address, or `255.255.255.255` to reach every node on the network. sACN: leave the address
   blank to send to the [universe](../glossary.md#universe)'s [multicast](../glossary.md#multicast) address.
4. Switch on **SEND DMX**.

OSC keeps going as before: see [Send OSC to a program](../getting-started/connect.md).

## Patch the wheel

1. On **MY LAYOUT**, tap **EDIT**, then double-click the wheel.
2. In **DMX**, type the **CHANNEL**: 1 to 512, the light's pan channel.

    ![](../images/en/tutorials/osc-and-dmx-2.webp){ .phone-shot .below }
3. **UNIVERSE**: leave it blank to use the one in [⚙️ DMX](../settings/dmx.md).
4. Tick **16 BITS** for a finer move: it takes this channel and the next one.
5. Tap **UPDATE**, then **EDIT**.

Turn around with the phone: the wheel sends `/easyOSC/HEADING` in OSC and its DMX level on its channel, together.

!!! tip "One channel, one element"
    When two elements share a channel, the window says so: whichever sends last wins.
