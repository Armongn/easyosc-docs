---
sources:
  - easyOSC/Views/SettingsPage.Layouts.cs
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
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

A layout's **PARAMETERS**: its **NAME**; its **STYLING**, four squares - **BACKGROUND**, **TAB** and **CONTROLS** each open its
[MEDIA](../layouts/media.md) on that part, **TAB COLOUR** the tab's colour (a colour wheel while none is chosen); its **ORIENTATION**
(FREE, LANDSCAPE or PORTRAIT while it is on screen); its **GRID** (X across, Y down: the elements stay where they are, snapped to the
new cells); then **DUPLICATE**, **EXPORT…**, **ASSIGN TO TAB…** and **DELETE**. Its ↶ takes back a grid change.

Passwords (a [TCP](../elements/tcp.md) button's) are not in an exported file: they are typed again after the import.

!!! note "In the basic edition"
    One layout of your own, MY LAYOUT. + NEW LAYOUT, IMPORT LAYOUT FILE… and the export need easyOSC Pro.
