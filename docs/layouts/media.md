---
sources:
  - easyOSC/Views/LogoPage.cs
  - easyOSC/Views/LogoPage.Tiles.cs
  - easyOSC/Lang/windows/pictures.txt
checked: cfbaaec6
---

# MEDIA

![A layout's MEDIA window](../images/en/editors/media.webp){ .phone-shot }

A [layout](edit.md)'s pictures and videos: its background, its tab's image, the images on its elements. Open it from ⚙️
[LAYOUTS](../settings/layouts.md): the square at the left of the layout's row, or its ⋯ menu.

!!! tip "Your own background image"
    A picture drawn for your layout, behind its controls, step by step:
    [Your own background image](../tutorials/background-image.md).

## Its tiles { #its-tiles }

The window opens on four tiles, as ⚙️ does:

| Tile | Its round button | A tap on the tile |
| --- | --- | --- |
| **YOUR MEDIA** | - | your images and videos |
| **TAB** | the image on the layout's tab, **On** or **Off** | its settings |
| **SCREEN** | the image on the layout's screen, **On** or **Off** | its settings |
| **CONTROLS** | your own pictures on the elements, **On** or **Off** | its settings |

A section's band says **‹ BACK** at its left and **ON** (green) or **OFF** (red) at its right: a tap on it switches the
section as its round button does. A section switched off shows its settings greyed. A media put on a place switches that
place on.

**PREVIEW**, the card above the tiles: a tap opens the layout as it will look, big, with its real elements. **DISPLAY
CONTROLS** shows or hides them; **‹ BACK** returns.

**↶** takes back the last change. **UPDATE** keeps it all, **CANCEL** (or **✕**) leaves everything as it was.

## YOUR MEDIA { #your-media }

![YOUR MEDIA](../images/en/editors/media-your-media.webp){ .phone-shot }

Every image and video you imported, shared by all the layouts. **IMPORT** brings one from the phone: a video is converted
by the phone first. **THUMBNAILS** or **LIST**.

- **⋯** on a media opens its menu: **PUT ON THE TAB**, **PUT ON THE SCREEN**, **CROP IMAGE…**, **PREVIEW**, **RENAME**,
  **DELETE**, **FILE IN…**.
- **Hold** a media to drag it: onto a folder, or onto **TAB** / **SCREEN** in the band.
- **FOLDERS**: **+ FOLDER** makes one; **ALL** shows everything; hold a folder to rename or delete it (its media stay).
- A media deleted goes at once; **↶** brings it back with its places. It is deleted for good only at **UPDATE**.

## TAB { #tab }

![TAB](../images/en/editors/media-on-the-tab.webp){ .phone-shot }

The image on the layout's tab, in the header.

1. **THE IMAGE**: its picture and name, **CHANGE IMAGE**, **CROP**, **REMOVE THE IMAGE**. Removed, the tab shows none - never
   the screen's - until you put one on it.
2. **PLACEMENT**: **BEFORE TITLE** (the image before the tab's name) or **FULL** (the image fills the tab). **TITLE**: the
   tab's name over a full image, at this opacity (0 % at first).
3. **FRAMING**, with **FULL**: DEFAULT, FIT INSIDE, FIT OUTSIDE or STRETCH TO FIT.

## SCREEN { #screen }

![SCREEN](../images/en/editors/media-on-the-screen.webp){ .phone-shot }

The image, or a video, on the layout's screen.

1. **THE IMAGE**: its picture and name, **CHANGE IMAGE**, **CROP**, **REMOVE THE IMAGE** (the library keeps it; the screen
   then shows its BACKGROUND COLOUR alone, never the tab's image).
2. **FRAMING**:

    | Fit | Does |
    | --- | --- |
    | **FIT PIXEL PERFECT** | the image at its own size |
    | **FIT INSIDE** | the whole image, inside the screen |
    | **FIT OUTSIDE** | the screen covered, the image cut at its edges |
    | **STRETCH TO FIT** | the image covers the screen under the tabs exactly: for a picture drawn on the layout's screenshot |

3. **PREVIEW**: the result. Drag the frame to place the image; its corners resize it. **IMAGE MADE FOR**: PORTRAIT or
   LANDSCAPE.
4. **MIX WITH THE CONTROLS**:

    | Setting | Does |
    | --- | --- |
    | **BACKGROUND COLOUR** | the layout's ground: its tab's colour until you choose one |
    | **IMAGE POSITION** | **BACKGROUND**: behind the controls.<br>**FOREGROUND**: in front of them |
    | **BACKGROUND OPACITY**, **FOREGROUND OPACITY** | how much of the image shows |
    | **BLEND** | **NORMAL**, **ADDITIVE (LINEAR DODGE)**, **MULTIPLY** or **OVERLAY** |
    | **CONTROLS OPACITY** | the image behind: how much of the controls shows |

The image is made for the standard screen; the full screen shows the same image, pulled to its shape.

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

## EXPORT TAB'S LAYOUT SCREENSHOT… { #export }

Under the tiles: a picture of the layout, to draw your own background on. Then import your artwork with **STRETCH TO FIT**.

| Choice | Does |
| --- | --- |
| **BACKGROUND** | **WITHOUT BACKGROUND**: the controls alone.<br>**WITH BACKGROUND**: over the layout's image |
| **ORIENTATION** | **PORTRAIT**, **LANDSCAPE** or **BOTH** - from IMAGE MADE FOR; the phone turns a moment for the other |
| **TABS BAR** | **WITHOUT TABS** or **WITH TABS** |
