---
sources:
  - easyOSC/Views/LogoPage.cs
  - easyOSC/Views/LogoPage.Tiles.cs
  - easyOSC/Lang/windows/pictures.txt
checked: 87affaa8
---

# MEDIA

![A layout's MEDIA window](../images/en/editors/media.webp){ .phone-shot }

A [layout](edit.md)'s pictures and videos: its background, its tab's image, the images on its elements. Open it from the layout's
[PARAMETERS](../settings/layouts.md#parameters): one of its four squares.

!!! tip "Your own background image"
    A picture drawn for your layout, behind its controls, step by step:
    [Your own background image](../tutorials/background-image.md).

## Its four squares { #its-tiles }

In the layout's PARAMETERS, under **STYLING**, four squares, each with the image in use under its title:

| Square | Its round button, and ON / OFF under it | A tap on the square |
| --- | --- | --- |
| **YOUR MEDIA** | - | your images and videos |
| **TAB** | the image on the layout's tab | its settings |
| **SCREEN** | the image on the layout's screen | its settings |
| **CONTROLS** | your own pictures on the elements | its settings |

A section's band says **‹ BACK** at its left (back to PARAMETERS, as you left it) and **ON** (green) or **OFF** (red) at its
right: a tap on it switches the section as its round button does. A section switched off shows its settings greyed. A media
put on a place switches that place on.

At a section's foot: **CANCEL** forgets, **↶** takes back the last change, **UPDATE** keeps it. PARAMETERS' own UPDATE writes
it all, its CANCEL forgets it all.

## YOUR MEDIA { #your-media }

![YOUR MEDIA](../images/en/editors/media-your-media.webp){ .phone-shot }

Every image and video you imported, shared by all the layouts. **IMPORT** brings one from the phone: a video is converted
by the phone first. **THUMBNAILS** or **LIST**.

A video plays as a loop: drag **START** and **END** to keep 1 to 30 s, **CROSSFADE** hides the seam, then
**CONVERT AND IMPORT** (a bar shows how far it is). This window is in **BETA**.

- **⋯** on a media opens its menu: **PUT ON THE TAB**, **PUT ON THE SCREEN**, **CROP IMAGE…**, **PREVIEW**, **RENAME**,
  **DELETE**, **FILE IN…**.
- **Hold** a media to drag it: onto a folder, or onto **TAB** / **SCREEN** in the band.
- **FOLDERS**: **+ FOLDER** makes one; **ALL** shows everything; hold a folder to rename or delete it (its media stay).
- A media deleted goes at once; **↶** brings it back with its places. It is deleted for good only at **UPDATE**.

## TAB { #tab }

![TAB](../images/en/editors/media-on-the-tab.webp){ .phone-shot }

The image on the layout's tab, in the header.

1. **THE IMAGE**: its picture and name, **CHANGE**, **CROP**, **REMOVE**. Removed, the tab shows none - never
   the screen's - until you put one on it.
2. **PLACEMENT**: **BEFORE TITLE** (the image before the tab's name) or **FULL** (the image fills the tab). **TITLE**: the
   tab's name over a full image, at this opacity (0 % at first).
3. **FRAMING**, with **FULL**: DEFAULT, FIT INSIDE, FIT OUTSIDE or STRETCH TO FIT.

## SCREEN { #screen }

![SCREEN](../images/en/editors/media-on-the-screen.webp){ .phone-shot }

The image, or a video, on the layout's screen.

1. **THE IMAGE**: one for **STANDARD** (under the tabs) and one for **FULL SCREEN** (no tabs: a
   [PRESENTATION](../settings/lock.md#presentation), or [ENLARGE](../elements/enlarge.md)). Beside each: **CHANGE**, **CROP**,
   **REMOVE** (the library keeps it; the screen shows its BACKGROUND COLOUR alone) and **EXPORT SCREENSHOT** ([below](#export)).
   A tap on an image shows the preview in its mode; two taps show it alone, full screen: two fingers zoom it. Held wide, the
   two side by side.
2. **FRAMING**:

    | Fit | Does |
    | --- | --- |
    | **FIT PIXEL PERFECT** | the image at its own size |
    | **FIT INSIDE** | the whole image, inside the screen |
    | **FIT OUTSIDE** | the screen covered, the image cut at its edges |
    | **STRETCH TO FIT** | the image covers the screen exactly, upright: for a picture drawn on the layout's screenshot |

3. **PREVIEW**, with **STANDARD** and **FULL SCREEN** on its line: the result. Drag the frame to place the image; its corners
   resize it, its sides stretch it. The **round handle** at its top right turns it: it holds at 0, 90, 180 and 270°, the angle
   shown while it turns. Past the screen's edge, the handles stay within reach. **IMAGE MADE FOR**: PORTRAIT or LANDSCAPE.
   **FULL PREVIEW**, beside **DISPLAY CONTROLS**: the layout as it will look, big, with its real elements.
4. **MIX WITH THE CONTROLS**:

    | Setting | Does |
    | --- | --- |
    | **BACKGROUND COLOUR** | the layout's ground: its tab's colour until you choose one |
    | **IMAGE POSITION** | **BACKGROUND**: behind the controls.<br>**FOREGROUND**: in front of them |
    | **BACKGROUND OPACITY**, **FOREGROUND OPACITY** | how much of the image shows |
    | **BLEND** | **NORMAL**, **ADDITIVE (LINEAR DODGE)**, **MULTIPLY** or **OVERLAY** |
    | **CONTROLS OPACITY** | the image behind: how much of the controls shows |

A screen with one image only shows it in the other mode too, pulled to its shape.

## CONTROLS { #controls }

![CONTROLS](../images/en/editors/media-controls.webp){ .phone-shot }

Your own pictures on the elements' moving parts, on every element of the layout. A line for each part, each with its
**LOAD MEDIA** square; a part with no image is drawn by the theme.

| Element | Its parts |
| --- | --- |
| [FADER](../elements/fader.md) | **BAR** |
| [X/Y PAD](../elements/xy-pad.md) | **BARS**, **POINT** |
| [POLAR PAD](../elements/polar-pad.md) | **LINE**, **POINT** |
| [KNOB](../elements/knob.md), [WHEEL](../elements/wheel.md) | **HANDLE** |
| [ENCODER](../elements/encoder.md) | **OUTER RING**, **INNER RING** (**SAME IMAGE FOR BOTH**) |
| [TRIGGER](../elements/trigger.md) | **PRESS**, **RELEASE** |
| [TOGGLE](../elements/toggle.md) | **ON**, **OFF** |

Under the lines, for all the pictures:

| Setting | Does |
| --- | --- |
| **OVER THE EDGES** | pictures may go past their element's edges.<br>Unticked: kept inside |
| **DROP SHADOW** | a shadow under each picture: its colour, opacity, angle (0 up, 90 right), distance and size |

## EXPORT SCREENSHOT { #export }

Beside each screen image: a picture of the layout at that screen's size, never with the tabs, to draw your own background
on. Then import your artwork with **STRETCH TO FIT**.

| Choice | Does |
| --- | --- |
| **BACKGROUND** | **WITHOUT BACKGROUND**: the controls alone.<br>**WITH BACKGROUND**: over the layout's image |
| **ORIENTATION** | **PORTRAIT**, **LANDSCAPE** or **BOTH** - from IMAGE MADE FOR; the phone turns a moment for the other |