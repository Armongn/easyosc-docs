---
sources:
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Lang/windows/main.txt
  - easyOSC/Lang/windows/arguments.txt
checked: 87affaa8
---

# Edit several elements at once

!!! tip "Tip"
    A gesture or a shortcut worth knowing. The whole of it is in the [documentation](../index.md).

Eight faders, named `CH_1` to `CH_8`, in one colour, on DMX channels 1 to 8, each sending its own cue number: one window
for all of them.

## Select them

In EDIT, three ways:

- draw a box around them on an empty part of the grid;
- **hold your finger still for half a second**, even on an element, then draw the box;
- tap **+** in the [selection bar](../layouts/edit-bar.md#the-selection-bar), then each element, one after another.

![](../images/en/tips/multiple-selection-1.webp){ .phone-shot } The order you select them in is the order they are numbered in. What a box takes is numbered in reading
order: the top row first, each row left to right (or in the order swept: ⚙️ [MISC](../settings/misc.md),
**Lasso: select in the order swept**). A box drawn turns **+** on: draw another and it adds to the selection, after the
first. With **+** on, a tap on a selected element takes it out. EDIT switched off and on again goes back to selecting one element.

## Set them

![](../images/en/tips/multiple-selection-2.webp){ .phone-shot } Tap **✎** in the [selection bar](../layouts/edit.md#the-selection-bar): the window says **EDITING EVERY SELECTED CONTROL**. (A double click edits the one element clicked.)

![](../images/en/tips/multiple-selection-3.webp){ .phone-shot } **OK**: their one window. What each setting does for all of them:

<div class="clear"></div>

| Setting | For several elements |
| --- | --- |
| **NAME** | a **prefix**: each element keeps a number, in the order selected. `CH_` gives `CH_1`, `CH_2`... A `#` puts the number where it stands: `CH_#_L` gives `CH_1_L`, `CH_2_L`... Its **STEP** is 1 at each opening: 10 gives `CH_1`, `CH_11`, `CH_21`... |
| **COLOUR** | applied to all of them |
| **DMX CHANNEL** | lays the whole selection out from there, each element taking the channels it needs: 1, 2, 3... |
| a fixed **INTEGER** or **FLOAT** | a **START** and a **STEP**: START 10, STEP 1 gives 10, 11, 12... |
| **FORCE ADDRESS** | `#` becomes each element's number: `/cue/#` gives `/cue/1`, `/cue/2`... |
| **VALUE THAT LIGHTS IT** | with a **STEP**, the first element takes the value typed, each next one + STEP |

Arguments that differ from one element to another are not shown, and said so. **SAME LIST FOR ALL** gives every element
exactly the list you see: tap **REPLACE** to confirm.

Tap **UPDATE**: every selected element takes the changes.

See [OSC messages](../osc/messages.md#several-elements-at-once) for the arguments.
