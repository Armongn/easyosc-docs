---
sources:
  - easyOSC/Controls/NumberDrag.cs
checked: c8d15ec5
---

!!! tip "Tip"
    A gesture or a shortcut worth knowing. The whole of it is in the [documentation](../index.md).

# Change a value by sliding

![A number dragged in an EDIT window](../images/en/tips/change-a-value.webp){ .phone-shot }

In an [EDIT window](../layouts/edit-window.md), any number - MIN, MAX, DEFAULT, a channel, a step - can be changed without
the keypad:

1. **Hold** the number still a moment.
2. **Slide**: right or up adds, left or down takes away.

Slowly, it moves a step at a time (the step of its last digit: 1, 0.1, 0.01...); faster, the steps grow. A number with a
range goes from one end to the other across the whole window. A tap still opens the keypad to type it; a swipe that starts
at once still scrolls the window.
