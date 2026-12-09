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
| **LAYOUTS LIST** | every layout, in tiles or as a list, as in the [layout organiser](../layouts/layout-organiser.md): its search line, the list or tiles icon, the order. **Hold** a layout: a ring fills round it, then its [MEDIA](../layouts/media.md) open (a row's square too); its **⋯**: **ASSIGN TO TAB**, **RENAME…**, **SET COLOUR…**, **PARAMETERS…**, duplicate, **EXPORT…**, delete. |
| **+ NEW LAYOUT** | an empty layout of your own |
| **IMPORT LAYOUT FILE…** | an easyOSC layout, `.json` or `.zip`. A name already taken: **REPLACE BY NEW** or **KEEP BOTH**. |
| **RESET DEFAULT TAB LAYOUTS** | puts STAGE, SHOW CONTROL and GAMEPAD back on TAB 01, 02 and 03, with their factory names, ranges and colours. Your own layouts are kept, just taken off the tabs. |

A layout's **PARAMETERS…**: its **ORIENTATION** (FREE, LANDSCAPE or PORTRAIT while it is on screen), its **COLOUR TAG**,
its **GRID** (X across, Y down: the elements stay where they are, snapped to the new cells), its screen size and its
background image.

Passwords (a [TCP](../elements/tcp.md) button's) are not in an exported file: they are typed again after the import.

!!! note "In the basic edition"
    One layout of your own, MY LAYOUT. + NEW LAYOUT, IMPORT LAYOUT FILE… and the export need easyOSC Pro.
