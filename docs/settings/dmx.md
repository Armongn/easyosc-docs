---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Services/ArtNetSender.cs
  - easyOSC/Lang/windows/settings.txt
checked: 43046d5c
---

# ⚙️ DMX

![⚙️ DMX](../images/en/settings/dmx.webp){ .phone-shot }

easyOSC sends DMX over the network, in [**Art-Net**](../glossary.md#art-net) or [**sACN**](../glossary.md#sacn), to light the rig as well as sending OSC. The elements send
nothing in DMX until you patch them: each one in its [EDIT window](../layouts/edit-window.md), see
[The same signal in OSC and DMX](../tutorials/osc-and-dmx.md).

## Send DMX

The **round button** on the DMX tile switches sending on and off. Lit, easyOSC sends; the tile says where to, and how
many elements are patched.

## Art-Net or sACN

| | Art-Net | sACN |
| --- | --- | --- |
| Port | 6454 | 5568 |
| Address left blank | - | the [universe](../glossary.md#universe)'s [multicast](../glossary.md#multicast) group: every receiver listening to that universe |
| `255.255.255.255` | every Art-Net node of the network ([broadcast](../glossary.md#broadcast)) | - |
| A node's own address | that node only | that receiver only, waiting on its own address |
| Takes | most small rigs and every Art-Net node | receivers that listen to multicast |

## Several receivers: MULTICAST

As for OSC, tick **MULTICAST** to send the same DMX to several addresses at once, **+ ADD AN IP** for each one.

## The universe

The **UNIVERSE** set here is the one every element uses when its own DMX patch leaves it blank.

## Who sends on this channel? { #who-sends }

A light moves and you do not know why: **WHO SENDS ON THIS CHANNEL?** Type a **UNIVERSE** and a **CHANNEL**: every
element of your tabs that writes there, by tab, with its channels; **MOVES BY ITSELF** marks an [LFO](../elements/lfo.md)
or an element a sensor drives. Touch a line to see it in EDIT; nothing is sent.
An element kept in a [STACK](../elements/stack.md) says which one, and its line opens that STACK. None: if it moves, another console sends on it.

## When it stops

**Send a blackout when DMX is switched off or the app closes**: ticked, the lights go dark when DMX stops; unticked, they
keep their last level.

## Check it

**CHECK THE CONNECTIONS**, at the top of ⚙️, says whether DMX is going out and whether a machine is at each address.
