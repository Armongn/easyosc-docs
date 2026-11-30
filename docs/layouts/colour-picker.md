---
sources:
  - easyOSC/Views/ColorEditorPage.xaml.cs
  - easyOSC/Views/EditControlPopup.Colour.cs
  - easyOSC/Lang/windows/colourpicker.txt
checked: c8d15ec5
---

# The colour picker

![The colour picker](../images/en/editors/colour-picker.webp){ .phone-shot }

In an element's [EDIT window](edit-window.md), **COLOUR** sets its colour. Once it has one, **FILL**, **TEXT**, **ACCENT**
and **BORDER** each get a square of their own: they come from COLOUR (the border as the accent), and each can be changed.
COLOUR again resets all four.

## Pick a colour

1. Tap a colour square: the **COLOUR PICKER** opens.
2. Choose the colour on the wheel, then its **bright**ness and **sat**uration on their sliders, or type its `#RRGGBB`.
3. **RECENT** keeps the colours you used last: tap one to take it again.
4. Tap **USE THIS COLOUR**.

**✕ no colour override** gives the element back its default colours.

## Copy and paste a colour

Hold a colour square:

- **COPY** puts its colour on the phone's clipboard, as `#RRGGBB`;
- **PASTE** writes the colour the clipboard holds, as if you had picked it. It is offered only when the clipboard holds a
  colour, and says which.

Copy a colour from one element, paste it on another: they match exactly.
