---
sources:
  - easyOSC/Views/SettingsPage.Layouts.cs
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

# LAYOUTS

![⚙️ LAYOUTS](../images/en/settings/layouts.webp){ .phone-shot }

A **layout** is a page of elements; each **tab** of the header shows one. This tile holds the tabs and every layout. See
also [Layouts and EDIT](../layouts/edit.md) and the [layout organiser](../layouts/layout-organiser.md), a long press on a tab.

| Setting | What it does |
| --- | --- |
| **TABS** | how many tabs the header carries. Past six, they scroll. |
| **ORGANISE THE TABS…** | opens the [layout organiser](../layouts/layout-organiser.md) |
| **LAYOUTS LIST** | every layout, in your order. Its row's square opens its [MEDIA](../layouts/media.md); its **⋯**: **ASSIGN TO TAB**, **RENAME…**, **SET COLOUR…**, **PARAMETERS…**, duplicate, **EXPORT…**, delete. |
| **+ NEW LAYOUT** | an empty layout of your own |
| **IMPORT LAYOUT FILE…** | an easyOSC layout, `.json` or `.zip`. A name already taken: **REPLACE BY NEW** or **KEEP BOTH**. |
| **RESET DEFAULT TAB LAYOUTS** | puts STAGE, SHOW CONTROL and GAMEPAD back on TAB 01, 02 and 03, with their factory names, ranges and colours. Your own layouts are kept, just taken off the tabs. |

A layout's **PARAMETERS…**: its **ORIENTATION** (FREE, LANDSCAPE or PORTRAIT while it is on screen), its **COLOUR TAG**,
its **GRID** (X across, Y down: the elements stay where they are, snapped to the new cells), its screen size and its
background image.

Passwords (a [TCP](../elements/tcp.md) button's) are not in an exported file: they are typed again after the import.

!!! note "In the basic edition"
    One layout of your own, MY LAYOUT. + NEW LAYOUT, IMPORT LAYOUT FILE… and the export need easyOSC Pro.
