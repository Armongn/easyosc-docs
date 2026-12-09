---
sources:
  - easyOSC/Views/SettingsPage.Bluetooth.cs
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

# BLUETOOTH

![⚙️ BLUETOOTH](../images/en/settings/bluetooth.webp){ .phone-shot }

Bluetooth makes the phone a computer's **game controller**, **keyboard** and **mouse**: the [GAMEPAD](../layouts/edit.md#the-built-in-tabs)
tab as a controller, the [KEYS](../elements/keys.md) and [KEYBOARD](../elements/keyboard.md) elements typing, the
[X/Y PAD](../elements/xy-pad.md) as a trackpad. It can also carry OSC.

Step by step: [A Bluetooth keyboard and gamepad](../tutorials/bluetooth.md).

| Setting | What it does |
| --- | --- |
| **CONNECT VIA BLUETOOTH** (the round button) | starts easyController, the phone's Bluetooth side. The tile says *Waiting for a computer…*, then *CONNECTED*. |
| **GAMEPAD** | the computer sees a game controller |
| **KEYBOARD AND MOUSE** | the computer sees a keyboard and a mouse |
| **PAIRING** | makes the phone visible: pair it from the computer's Bluetooth settings, as "easyController" |
| **CONNECT TO…** | once paired: the computer to connect to |
| **COMPUTER KEYBOARD** | the computer's keyboard layout, so KEYS buttons type the right characters |
| **SEND RATE** | how often a moving element is sent over Bluetooth. Wi-Fi is never capped. Lower it if CONFLATED or DROPPED keep climbing. |
| **Start automatically when app starts** | Bluetooth on as easyOSC starts |
| **Stays connected in the background** | now at the top of ⚙️, beside CHECK THE CONNECTIONS (see [⚙️ Settings](index.md)): keeps OSC, DMX, the NODE and the Bluetooth link alive while the app is minimised. Uses battery, and shows a notification while it runs. |
| **OSC THROUGH BLUETOOTH** | OSC over Bluetooth [tethering](../glossary.md#tethering), in three steps: **1 - BLUETOOTH TETHERING** on the phone, **2 - ON THE COMPUTER** join the phone's Bluetooth network, **3 - USE BLUETOOTH ADDRESS** |
| **ADVANCED: OSC OVER SERIAL** | for software that reads OSC from a COM port: **PAIRED COMPUTER**. Use the method above unless you need this. |

If the computer already lists this phone, under any name, remove it there first, then pair with "easyController".
