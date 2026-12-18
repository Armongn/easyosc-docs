---
sources:
  - easyOSC/MainPage.xaml
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Lang/windows/main.txt
checked: d164d6d5
---

# Layouts and EDIT

A **layout** is a page of controls on a grid. Each tab shows one. **EDIT**, at the top right, switches the tab you are
looking at into edit mode; tap it again to play.

## Select

| To | Do |
| --- | --- |
| Select an element | tap it |
| Select several | draw a box around them on an empty part of the grid, or tap **+** in the [selection bar](edit-bar.md#the-selection-bar), then each element |
| Clear the selection | tap an empty part of the grid |
| Open an element's window | double-click it |

## Move and resize

1. Select the element.
2. Drag it to its new place: it snaps to the grid.
3. Drag one of the handles on its sides or corners to resize it.

## The edit bar

![The edit bar](../images/en/editors/edit-bar-strip.webp){ .bar-shot }

Always on screen in EDIT, at the bottom. **⌃** moves it to the top, **⌄** back down.

| Button | Does |
| --- | --- |
| **+ ADD…** | adds an element: [the + ADD menu](edit-bar.md#the-add-menu), the list of [elements](../elements/index.md) |
| **SAVE** | confirms the layout is saved: every change is saved as you make it |
| **SAVE AS…** | saves a copy of the layout under a new name |
| **↶** | undoes the last change |

## The selection bar

![The selection bar](../images/en/editors/selection-bar.webp){ .bar-shot }

Above the [edit bar](edit-bar.md) while something is selected.

| Button | Does |
| --- | --- |
| the name | the element selected, or how many |
| **▢** | square or round; hold it for [the roundness of the corners](../tips/rounded-corners.md) |
| **⊙** | lit (the default): the element keeps a finger that started on it. Unlit: whatever is under the finger answers, so a thumb swept across a row of faders sets each one. It is the element's **GRAB FOCUS** ([EDIT window](edit-window.md)) |
| **V\|H** | turns a fader on its side, or back upright |
| **⧉** | duplicates the selection |
| **+** | adds the next elements you tap to the selection |
| **🗑** | deletes the selection |

## Set an element

Double-click it: [its window](edit-window.md) holds its name, its [colours](colour-picker.md),
[what it sends](../osc/messages.md), its DMX patch and its sensors. **UPDATE** keeps the changes, **CANCEL** leaves it as it was.

With several elements selected, their window sets all of them at once: the NAME becomes a prefix, each element keeps a
number, in the order you selected them (a `#` in the NAME is where the number goes: `CH_#_L` gives `CH_1_L`, `CH_2_L`...).

## The built-in tabs

**STAGE**, **SHOW CONTROL** and **GAMEPAD** can be edited too: their elements' names and what they send. They cannot be
copied into a layout of your own; a layout of your own starts from **+ NEW LAYOUT** in [⚙️ **LAYOUTS**](../settings/layouts.md).

!!! note "In the basic edition"
    The basic edition keeps one layout of your own, MY LAYOUT. **SAVE AS…** and **+ NEW LAYOUT** need easyOSC Pro.
