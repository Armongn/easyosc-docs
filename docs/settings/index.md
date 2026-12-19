---
sources:
  - easyOSC/Views/SettingsPage.Tiles.cs
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
---

# ⚙️ Settings

![⚙️ and its tiles](../images/en/settings/tiles.webp){ .phone-shot }

The **⚙️** tab holds every setting of the app, in **tiles**. Tap a tile to open its settings; **‹ BACK**, at the band's
left, or the phone's back, returns to the tiles. A tile with a round button shows **ON** (green) or **OFF** (red) at the
band's right: a tap on it does what the round button does.

## The lamps on the ⚙️ tab

Four small lamps, one in each corner of the ⚙️ tab, stand as its tiles do: **OSC** green top left, **DMX** yellow top
right, **NODE** blue-violet as its icon, its halo amber, bottom left, **BLUETOOTH** blue bottom right. Lit, it sends; NODE and BLUETOOTH dim
while they wait for a computer, with a halo once connected.

## The round buttons send at once

![⚙️'s first opening: the round buttons](../images/en/settings/first-opening.webp){ .phone-shot }

Some tiles carry a **round button**: tap it to switch that sending on or off at once, without opening the tile: **SEND
OSC**, **SEND DMX**, **BLUETOOTH**, and the **NODE**'s link. Lit, it sends. The tile says what it is doing: *SENDING OSC*,
*CONNECTED*... The first time ⚙️ opens, a slide shows it, the round button ringed in blue and the ⚙️ tab outlined: *Tap a round
button to send (OSC, DMX, Bluetooth) or to connect the NODE. Tap a section to set it up.*

Above the tiles, on one line:

- **CHECK THE CONNECTIONS** tests everything before a show: see [Check before the show](../tips/check-connections.md). Its lamp
  stays grey until a test, then turns red, orange or green.
- Beside it, **Stays connected in the background**: tap the box, its switch or its words. On, OSC, DMX, the NODE and Bluetooth keep
  running while the app is minimised, with a notification. An orange line under it: *Uses battery for as long as the connection is
  active*. While it is on, a small green bar shows between the two upper lamps of the ⚙️ tab.

## The tiles

| Tile | Holds |
| --- | --- |
| [**OSC**](osc.md) | where OSC goes: the address, the ports, the root path |
| [**DMX**](dmx.md) | [Art-Net](../glossary.md#art-net) or [sACN](../glossary.md#sacn), where DMX goes, the [universe](../glossary.md#universe) |
| [**NODE**](node.md) | [easyOSCNode](../glossary.md#easyoscnode): pairing the phone with a computer, the computers known |
| [**BLUETOOTH**](bluetooth.md) | the phone as a computer's game controller, keyboard and mouse; OSC over Bluetooth |
| [**MISC**](misc.md) | the language, the screen, the touch, the Wi-Fi, the messages, the config |
| [**LAYOUTS**](layouts.md) | the tabs and their [layouts](../layouts/edit.md), importing a layout |
| [**SENSORS**](sensors.md) | the smoothing of the gyroscope and the accelerometer |
| [**THEME**](theme.md) | the app's colours, the font, your own theme |
| [**LOCK**](lock.md) | locking the phone for a permanent installation |
| [**ABOUT**](about.md) | the version, this phone's addresses, updates, the documentation |
