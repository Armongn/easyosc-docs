---
sources:
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
  - easyOSC/Lang/windows/settings.txt
checked: e8f25a49
---

# LOCK

![⚙️ LOCK](../images/en/settings/lock.webp){ .phone-shot }

For a **permanent installation**: locked, easyOSC shows only the tabs you keep, with no EDIT, until a PIN unlocks it.

Step by step: [Lock the app for an installation](../tutorials/lock-installation.md).

| Setting | What it does |
| --- | --- |
| **LOCK THIS DEVICE…** | the lock's window: the tabs it keeps or a PRESENTATION, ⚙️ shown or not, what it sends, the screen, the PIN |
| **EXPORT AS APK…** | easyOSC Client, a client's own app with the tabs you choose: locked for good (no PIN), full screen, ⚙️ with IP ADDRESS and PORT only |
| **EXPORT INSTALLATION…** | the tabs, their [layouts](../layouts/edit.md) and logos, and the settings, in one file: what a client's locked app is built from |

## The lock's window

![The lock's window](../images/en/tutorials/lock-installation-1.webp){ .phone-shot }

At the top, a warning: **ALWAYS, WHILE LOCKED**: no EDIT, no tab menu, no + ADD; full screen.

| Setting | What it does |
| --- | --- |
| **TABS** or **PRESENTATION** | what it shows: the tabs you keep, or your layouts with no tabs at all, from one to the next by [NAVIGATION](../elements/navigation.md) buttons ([below](#presentation)) |
| **THE TABS IT KEEPS** (TABS) | one at least; they stay in their order, with their colours. The others leave the header while it is locked. |
| **WHAT IT SENDS** | OSC, DMX, Bluetooth, staying connected, the NODE.<br>Ticked: switched on when you lock and every time the app starts.<br>Unticked: switched off.<br>Unlocking puts everything back. |
| **AUTO CONNECT TO BLUETOOTH** | Bluetooth connected as it starts |
| **STAY CONNECTED IN THE BACKGROUND** | *Stays connected in the background* on while locked: the app keeps sending when minimised |
| **AUTO CONNECT TO THE NODE** | the NODE switched on as it starts, linked to the computers already paired, and tried again every 15 s |
| **SHOW ⚙️** (TABS) | Unticked: no ⚙️ at all.<br>Ticked: only what you tick (BLUETOOTH, SENSORS, MISC SETTINGS: each its whole section). |
| **AT THE PHONE'S START** · **EASYOSC AS THE HOME APP** | while locked, the phone starts on easyOSC and the home button brings you back to it |
| **ON THE SCREEN** · **PIN THE APP** | while locked, Android pins easyOSC: home and recent apps do nothing, no other app opens. Tick both for a full lock. |
| **PIN**, **CONFIRM PIN** | 4 to 8 digits. After 5 wrong tries in a row, wait 30 s. |

## PRESENTATION { #presentation }

No tabs: easyOSC always opens on HOME, and your NAVIGATION buttons lead from one layout to the next.

| Setting | What it does |
| --- | --- |
| **HOME** | the layout easyOSC opens on, always |
| **BACK TO HOME BY ITSELF** | when nobody touches the screen for so many min and s; **moving the phone counts too**: for layouts played with the sensors |
| **THE PRESENTATION'S LAYOUTS** | HOME first, in green, then those its NAVIGATION buttons reach, each with its buttons counted and a box: ticked, kept. **+ ANOTHER LAYOUT** adds one. |

LOCK refuses a layout nobody could leave (no NAVIGATION button on top) or nothing leads to, and names it: **ADD THE MISSING
BUTTONS** puts them in a free cell. A layout with no free cell is named, never changed. A button that leads nowhere is
named too: switch **LOCK ANYWAY** on, then LOCK.

**Unlock**: hold a tab (in PRESENTATION, a NAVIGATION button) for 3 s, **UNLOCK**, then the PIN. A forgotten PIN: **FORGOTTEN THE PIN?** gives a **DEVICE CODE** to
send to easyOSC's support, who send back a rescue code; each works once. Otherwise the only way back is to clear easyOSC's
data, which deletes its layouts: export them first.

!!! note "In the basic edition"
    Locking the device needs easyOSC Pro.
