---
sources:
  - easyOSC/Views/EditControlPopup.xaml
  - easyOSC/Models/OscIn.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/settings.txt
checked: a55ed9b2
---

# ![](../images/en/add/receiver.png){ .add-icon } Feedback on a toggle and a fader

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

Your program moves a fader or lights a button: the phone follows it. Here a FADER and a TOGGLE follow what your program
sends back.

## 1. The phone listens

1. Open ⚙️ and the **OSC** tile, set as in

    ![](../images/en/tutorials/feedback-1.webp){ .phone-shot .below }
   [Send OSC to another machine](send-osc.md).
2. Tick **RECEIVE PORT**: the phone listens on that port, `9000` by default.
3. Switch on **SEND OSC**: the phone listens while it sends.

## 2. The fader follows

1. On **MY LAYOUT**, tap **EDIT**, then **+ ADD…** and **FADER**.
2. Double-click it. In **MISC SETTINGS**, tick

    ![](../images/en/tutorials/feedback-2.webp){ .phone-shot .below }
   **GET OSC FEEDBACK**.
3. Tap **UPDATE**.

## 3. The toggle follows

1. Add a **TOGGLE** the same way.
2. In its **MISC SETTINGS**, tick **GET OSC FEEDBACK**.

    ![](../images/en/tutorials/feedback-3.webp){ .phone-shot .below }
3. Tap **UPDATE**, then **EDIT**.

## 4. In your program

1. Send its OSC to the phone's address, on the ⚙️ **ABOUT** tile, and to the RECEIVE PORT (`9000`).
2. Send to the addresses easyOSC sends to: `/easyOSC/FADER` and `/easyOSC/TOGGLE`. Each element's **WHAT GOES OUT**, in
   its OSC, says its own.
3. Send the values as each element sends them:

| Element | What moves it |
| --- | --- |
| FADER | a float from `0.0` to `1.0` by default; with a form of its own (`INTEGER · MIN - MAX`...), the numbers it sends |
| TOGGLE | what it sends ON and OFF, `1.0` and `0.0` by default: ON lights it, OFF puts it out |

Move the fader in your program: the phone's follows. What comes back is never sent back.

## 5. More from what comes back

Under **GET OSC FEEDBACK**, its own rows, each with its arrow:

| Element | Row | What it does |
| --- | --- | --- |
| FADER | **SMOOTH WHAT COMES BACK** | it glides to each value received: smoother from a slow sender, a little later on screen |
| TOGGLE | **VALUE THAT LIGHTS IT** | this value lights it, any other puts it out. Ticking GET OSC FEEDBACK fills it with what the toggle sends at ON (its number in a grid); change it as you like. Empty: ON and OFF as it sends them |
| TOGGLE | its square | the colour it takes on that value. None: its ON colour |
| TOGGLE | **SHOW THE TEXT RECEIVED** | the last text received, small under its name. A number alone is not shown |

A [TRIGGER](../elements/trigger.md) has the same three toggle rows: without a VALUE THAT LIGHTS IT, it flashes at each
message.

What comes back while you hold a button, and just after you let go, is applied once you have let go: your program has
the last word.

!!! tip "Feedback switched on in the program"
    Some programs send their feedback only when it is switched on in their settings, and to a port of their own: set
    that port to the phone's RECEIVE PORT. The address must match exactly, capitals included.

!!! tip "The phone's address can change"
    From one day to the next, the router can give the phone another address. Give it a fixed one in the router's
    settings, or look at ⚙️ **ABOUT** before the show.
