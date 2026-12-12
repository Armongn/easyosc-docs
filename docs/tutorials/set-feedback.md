---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1dff8c84
---

# Set feedback with LEARN

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

A toggle on the phone that lights when your program says so, its address and its value taken from the program itself.

## 1. The phone listens

1. In [⚙️ OSC](../settings/osc.md#port-and-root-path), tick **RECEIVE PORT** and note it (for example `9000`).
2. In your program, send its OSC to the phone's address on that port (the phone's address is on ⚙️ **ABOUT**).

## 2. The address, by LEARN

1. Put a [TOGGLE](../elements/toggle.md) on your layout, then double-click it in EDIT.
2. In **OSC**, tap **LEARN** beside **FORCE ADDRESS**: **LISTENING…**.
3. In your program, switch on what the toggle follows: its message comes in. Tap its line: the address is the toggle's.

    ![LEARN](../images/en/tutorials/set-feedback-1.webp){ .phone-shot .below }

## 3. The value, by LEARN

1. Tick **GET OSC FEEDBACK**.
2. Tap **LEARN** beside **VALUE THAT LIGHTS IT**, switch it on again in your program, tap its line: its first argument
   lights the toggle, any other puts it out.
3. **UPDATE**.

## 4. Check it

Switch it on and off in your program: the toggle follows, and sends nothing back. More on what comes back:
[Feedback on a toggle and a fader](feedback.md).
