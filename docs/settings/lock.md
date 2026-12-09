---
sources:
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
---

# LOCK

![⚙️ LOCK](../images/en/settings/lock.webp){ .phone-shot }

For a **permanent installation**: locked, easyOSC shows only the tabs you keep, with no EDIT, until a PIN unlocks it.

Step by step: [Lock the app for an installation](../tutorials/lock-installation.md).

| Setting | What it does |
| --- | --- |
| **LOCK THIS DEVICE…** | the lock's window: the tabs it keeps, ⚙️ shown or not, what it sends, the screen, the PIN |
| **EXPORT AS APK…** | easyOSC Client, a client's own app with the tabs you choose: locked for good (no PIN), full screen, ⚙️ with IP ADDRESS and PORT only |
| **EXPORT INSTALLATION…** | the tabs, their [layouts](../layouts/edit.md) and logos, and the settings, in one file: what a client's locked app is built from |

## The lock's window

![The lock's window](../images/en/tutorials/lock-installation-1.webp){ .phone-shot }

| Setting | What it does |
| --- | --- |
| **THE TABS IT KEEPS** | one at least; they stay in their order, with their colours. The others leave the header while it is locked. |
| **SHOW ⚙️** | Unticked: no ⚙️ at all.<br>Ticked: only what you tick (BLUETOOTH, SENSORS, MISC SETTINGS: each its whole section). |
| **WHAT IT SENDS** | OSC, DMX, Bluetooth, staying connected, the NODE.<br>Ticked: switched on when you lock and every time the app starts.<br>Unticked: switched off.<br>Unlocking puts everything back. |
| **AUTO CONNECT TO BLUETOOTH** | Bluetooth connected as it starts |
| **STAY CONNECTED IN THE BACKGROUND** | *Stays connected in the background* on while locked: the app keeps sending when minimised |
| **AUTO CONNECT TO THE NODE** | the NODE switched on as it starts, linked to the computers already paired, and tried again every 15 s |
| **ON THE SCREEN** · **Full screen** | the layouts on the whole screen |
| **EASYOSC AS THE HOME APP** | while locked, the phone starts on easyOSC and the home button brings you back to it |
| **PIN THE APP** | while locked, Android pins easyOSC: home and recent apps do nothing, no other app opens. Tick both for a full lock. |
| **PIN**, **CONFIRM PIN** | 4 to 8 digits. After 5 wrong tries in a row, wait 30 s. |

**Unlock**: hold a tab for 3 s, **UNLOCK**, then the PIN. A forgotten PIN: **FORGOTTEN THE PIN?** gives a **DEVICE CODE** to
send to easyOSC's support, who send back a rescue code; each works once. Otherwise the only way back is to clear easyOSC's
data, which deletes its layouts: export them first.

!!! note "In the basic edition"
    Locking the device needs easyOSC Pro.
