---
sources:
  - easyOSC/Views/LockChoicesView.cs
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
  - easyOSC/Lang/windows/settings.txt
checked: 7158d788
---

# LOCK

![⚙️ LOCK](../images/en/settings/lock.webp){ .phone-shot }

For a **permanent installation**: locked, easyOSC shows only the tabs you keep, with no EDIT, until a PIN unlocks it.

Step by step: [Lock the app for an installation](../tutorials/lock-installation.md).

The tile opens on everything the lock keeps; **LOCK**, at the foot, locks. **‹ BACK** leaves without locking, your choices kept for the next time.

## What it keeps { #the-locks-window }

At the top, a warning: **ALWAYS, WHILE LOCKED**: no EDIT, no tab menu, no + ADD; full screen.

Under it, one group on a ground of its own. At its top **TABS** or **PRESENTATION**, an icon each: the choice changes only
what the group holds.

- **TABS**: **THE TABS IT KEEPS**, one at least; they stay in their order, with their colours, and the others leave the
  header while it is locked. Then **SHOW ⚙️**: unticked, no ⚙️ at all; ticked, only what you tick (BLUETOOTH, SENSORS,
  MISC SETTINGS: each its whole section).
- **PRESENTATION**: your layouts with no tabs at all, from one to the next by [NAVIGATION](../elements/navigation.md)
  buttons ([below](#presentation)).

After the group, for both:

| Setting | What it does |
| --- | --- |
| **WHAT IT SENDS** | OSC, DMX, Bluetooth, staying connected, the NODE.<br>Ticked: switched on when you lock and every time the app starts.<br>Unticked: switched off.<br>Unlocking puts everything back. |
| **AUTO CONNECT TO BLUETOOTH** | Bluetooth connected as it starts |
| **STAY CONNECTED IN THE BACKGROUND** | *Stays connected in the background* on while locked: the app keeps sending when minimised |
| **AUTO CONNECT TO THE NODE** | the NODE switched on as it starts, linked to the computers already paired, and tried again every 15 s |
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
    Locking the device needs easyOSC Pro: the tile shows **LOCK THIS DEVICE…**, greyed.
