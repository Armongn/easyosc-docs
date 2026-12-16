---
sources:
  - easyOSC/Views/SettingsPage.Layouts.cs
  - easyOSC/Lang/windows/settings.txt
checked: 87affaa8
---

# LAYOUTS

![⚙️ LAYOUTS](../images/en/settings/layouts.webp){ .phone-shot }

A **layout** is a page of elements; each **tab** of the header shows one. This tile holds the tabs and every layout. See
also [Layouts and EDIT](../layouts/edit.md) and the [layout organiser](../layouts/layout-organiser.md), a long press on a tab.

| Setting | What it does |
| --- | --- |
| **TABS** | how many tabs the header carries. Past six, they scroll. |
| **ORGANISE THE TABS…** | opens the [layout organiser](../layouts/layout-organiser.md) |
| **LAYOUTS LIST** | every layout, in tiles or as a list, as in the [layout organiser](../layouts/layout-organiser.md): its search line, the list or tiles icon, the order. A layout's round **⋯** - or **holding** it, a ring filling round it - opens its **PARAMETERS** (a built-in's: its menu). |
| **+ NEW LAYOUT** | an empty layout of your own |
| **IMPORT LAYOUT FILE…** | an easyOSC layout, `.json` or `.zip`. A name already taken: **REPLACE BY NEW** or **KEEP BOTH**. |
| **RESET DEFAULT TAB LAYOUTS** | puts STAGE, SHOW CONTROL and GAMEPAD back on TAB 01, 02 and 03, with their factory names, ranges and colours. Your own layouts are kept, just taken off the tabs. |

## A layout's PARAMETERS { #parameters }

Its **NAME**, the tab's colour in a box at its end (a colour wheel while none is chosen); under **STYLING**, [MEDIA](../layouts/media.md)'s
four squares (**YOUR MEDIA**, **TAB**, **SCREEN**, **CONTROLS**), each with its ON / OFF and the image in use: a tap opens MEDIA
on that part; its **ORIENTATION** (FREE, LANDSCAPE or PORTRAIT while it is on screen); its **GRID** on one line (X across, Y down:
the elements stay where they are, snapped to the new cells); then **DUPLICATE**, **EXPORT…** and **DELETE** on one line, and
**ASSIGN TO TAB…**. **CANCEL**, **↶** (a change of the window, MEDIA's included) and **UPDATE**; **✕** closes as CANCEL.

Passwords (a [TCP](../elements/tcp.md) button's) are not in an exported file: they are typed again after the import.

!!! note "In the basic edition"
    One layout of your own, MY LAYOUT. + NEW LAYOUT, IMPORT LAYOUT FILE… and the export need easyOSC Pro.
