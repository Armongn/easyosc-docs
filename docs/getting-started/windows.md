---
sources:
  - easyOSC/Platforms/Windows/MainPage.RightClick.cs
  - easyOSC/Platforms/Windows/TcpFunctionsPanel.cs
  - easyOSC/Platforms/Windows/PcLockPage.cs
  - easyOSC/Models/WheelTurn.cs
checked: 2d755c65
---

# easyOSC for Windows

![A layout in EDIT, a device's functions at its left](../images/en/windows/functions.webp){ .pc-shot }

The same app as on the phone, in a window: the same [layouts](../layouts/edit.md), the same elements, the same settings. What follows is what a
mouse and a keyboard add. Get it in [Software](../downloads/software.md); what each version
brought: [Changelogs](../changelogs-windows.md).

<div class="clear"></div>

## The first start

easyOSC for Windows is opened once, with your phone:

1. Open it: it shows a QR code.
2. On a phone with **easyOSC Pro 2.0.1 or later**: ⚙️ [NODE](../settings/node.md), **NODE PAIRING** › **SCAN A QR**.
3. Type the code the phone shows, then **UNLOCK**. This computer stays open after that.

## The wheel

Over a fader, a knob or a wheel, the mouse's wheel moves it:

| Wheel | Each notch |
| --- | --- |
| alone | 2 % |
| with **Ctrl** | 0.2 % |
| with **Shift** | 4 % |
| on an [ENCODER](../elements/encoder.md) | one step |

## The right click

**On a tab**: its **PARAMETERS…**, its **MEDIA…**, **EXPORT…**, **SAVE AS…**, **DELETE LAYOUT…**, then **TAB** adds a tab and **REMOVE TAB** takes
this one away, at once.

![The right click on a tab](../images/en/windows/tab-menu.webp){ .pc-shot }

**On the layout**: the tab's parameters, and **ADD** puts an element where you clicked. On an element, in EDIT: **EDIT…**, **DUPLICATE**, **DELETE**.

**On an image of [MEDIA](../layouts/media.md)**: its menu.

<div class="clear"></div>

## Press and hold, drag

- Hold the button on a tab, a layout or an element of + ADD: the same menu as a finger held on the phone.
- Drag a **⋮⋮** to put a list in your order, an image of MEDIA onto the tab, the screen or a folder.

## A device's functions { #functions }

In EDIT, right-click the layout: **DEVICE FUNCTIONS…** opens a list at its left.

1. Choose the device and its address. They are filled in when the layout has a [TCP](../elements/tcp.md) button already.
2. **SNIFF** asks the device what it has: its inputs, its presets, by their names.
3. Drag a line onto a TCP button: it does that now. On an empty place, a new button is made, set.

Or click the line, then the button. [Ctrl+Z](../tips/undo.md) takes it back.

## The keyboard

**Ctrl+E** for EDIT, **Ctrl+Z** and **Ctrl+Y** in every window with a ↶, a letter for each element: see
[Keyboard shortcuts](../tips/keyboard-shortcuts.md).

## A layout for a phone { #screen }

Right-click its tab, **PARAMETERS…**, **SCREEN**: pick your phone, or **TYPE A SIZE**. The layout is then shown at that shape, as it will be on the phone.
