---
sources:
  - easyOSC/Controls/StackSectionView.cs
  - easyOSC/Lang/elements/stack.txt
checked: c8d15ec5
---

# ![](../images/en/add/stack.png){ .add-icon } STACK

<div class="element-top" markdown>
![The STACK](../images/en/elements/stack.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/en/elements/stack-misc.webp){ .window-part }](../images/en/elements/stack-misc.webp)
</div>

A cue list on one button: each press plays the next line. A line sets an element: a fader fades to a level, a toggle
lights, a [FIXTURE TEST](fixture-test.md)'s face comes back. Its face shows how many lines it holds.

## Play it

Press it: the next line plays. With **EXPOSE RESET BUTTON**, the button splits 1/3 - 2/3: [**RESET**](reset.md), on the left, stops
the list and clears its face.

## The cue list

![Its EDIT window: WHAT GOES OUT and the cue list (in French)](../images/en/elements/stack-edit.webp){ .phone-shot }

Double-click it in EDIT: its window holds the **CUE LIST**, a line per cue. **+ ADD** below it adds a line: a new
element, or **AN ELEMENT OF THIS TAB…** as a reference.

| Where a line's element lives | |
| --- | --- |
| **from the tab** (a reference, in green) | the element stays on the tab: the stack plays it, your finger still can |
| **lives in the stack** (in red) | the element is only in the stack: it is not on the tab |

A line's **⋯** moves its element: **TO THE TAB, KEEP A REFERENCE**, **TO THE TAB, OUT OF THE STACK**, **UNLINK (it stays
on the tab)**, **MOVE INTO THE STACK (it leaves the tab)**. Hold a line's handle a moment, then drag it to change its place.

## A line

| Setting | What it does |
| --- | --- |
| **GO** | when it plays: **AT PRESS**, **AFTER ↑** (once the line above has ended), **WITH ↑** (together with it) or **GO**: it waits for the next press, as a cue list. Each press plays the next GO; a press while lines still play starts the next GO, what plays goes on. The button says the next one, *GO 2 / 5*, and RESET goes back to the top. |
| its ACTION | what it does to its element: a trigger's **PRESS**, **RELEASE** or **PRESS + RELEASE**, a toggle's state, a level |
| **TIME**, **MIN**, **MAX**, **CURVE** | a fade: how long, from where, to where, and its shape |
| **WAIT** | a pause before it plays |
| **CAPTURE** | a FIXTURE TEST's face kept as it is now, put back when the line plays. **EDIT THE STATE** changes it live; CANCEL puts it back. |

An element a sensor drives: while the stack plays its line, the stack drives it and the sensor waits; once the line has
ended, the sensor drives it again.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **PRESSED WHILE IT RUNS** | **STOP**, **IGNORE** or **RESTART**: what a press does while lines are still playing |
| **UNFOLD** / **FOLD ALL** | each line opened in full, or on one row |
| **EXPOSE RESET BUTTON** | the RESET on the button's left third |
| **STOP AFTER THE LAST GO** | off: the press after the last GO plays the list again from the top. On: nothing until RESET. |
