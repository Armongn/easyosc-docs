---
sources:
  - easyOSC/MainPage.Add.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Models/ControlCatalog.cs
checked: bef98358
---

# ![](../images/en/add/grid.png){ .add-icon } GRID OF CONTROLS

<div class="element-top" markdown>
![A GRID OF CONTROLS](../images/en/elements/grid.webp){ .element-shot }
[![Its size: COLUMNS and ROWS](../images/en/elements/grid-size.webp){ .window-part }](../images/en/elements/grid-size.webp)
</div>

One element several times at once, in columns and rows: a bank of faders, a wall of triggers, a row of knobs. Up to 12
columns and 12 rows. Every edition has it.

## Add it

1. In [EDIT](../layouts/edit-bar.md), tap **+ ADD…**, then **GRID OF CONTROLS…**.
2. Give how many **COLUMNS** and **ROWS** (1 to 12 each), then **NEXT**. The size is kept for the next grid, the next
   session too: 4 × 2 the first time.
3. Choose its element in the list **4 × 2 GRID OF…**: those a grid can hold. **EXCLUSIVE TOGGLES (one at a time)** sits
   under TOGGLE.

The grid takes the tab's width, its columns sharing it, at the first free place. Its elements are named 1, 2, 3... left
to right, then row by row, and come selected: move them together, or open their EDIT window to set them all at once
([several at once](../tips/multiple-selection.md)).

## What a grid holds

[TRIGGER](trigger.md), [TOGGLE](toggle.md), [FADER](fader.md), [KNOB](knob.md), [WHEEL](wheel.md), [X/Y PAD](xy-pad.md),
[POLAR PAD](polar-pad.md), [COLOUR](colour.md), [TIMECODE](timecode.md), [RAW TEXT](raw-text.md) and [KEYS](keys.md). The
others are added one at a time.

Each element of a grid is an element of its own: it sends, moves and is deleted as one added alone. EXCLUSIVE TOGGLES stay
a bank, only one lit: see [TOGGLE](toggle.md#exclusive-toggles).

!!! note "In the basic edition"
    A grid of KEYS needs easyOSC Pro.
