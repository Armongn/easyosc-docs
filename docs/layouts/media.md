---
sources:
  - easyOSC/Views/LogoPage.cs
  - easyOSC/Lang/windows/pictures.txt
checked: 8ab79c34
---

# MEDIA

![A layout's MEDIA window](../images/en/editors/media.webp){ .phone-shot }

A [layout](edit.md)'s pictures and videos: its background, its logo, the images on its elements. Open it from ⚙️
[LAYOUTS](../settings/layouts.md): the square at the left of the layout's row.

!!! tip "Your own background image"
    A picture drawn for your layout, behind its controls, step by step:
    [Your own background image](../tutorials/background-image.md).

## YOUR MEDIA

![YOUR MEDIA](../images/en/editors/media-your-media.webp){ .phone-shot }

Every image and video you imported, shared by all the layouts. **+ IMPORT** brings one from the phone: a video is
converted by the phone first.

Hold one (or its ⋯) for its menu: **PUT ON THE TAB**, **PUT ON THE SCREEN**, **CROP IMAGE…**, **PREVIEW**, **RENAME**,
**DELETE**. Or drag it onto a **LOAD MEDIA** square.

**EXPORT TAB'S LAYOUT SCREENSHOT…**: a picture of the layout, to draw your own background on.

| Choice | Does |
| --- | --- |
| **BACKGROUND** | **WITHOUT BACKGROUND**: the controls alone.<br>**WITH BACKGROUND**: over the layout's image |
| **SCREEN SIZE** | **STANDARD**, **FULL SCREEN** (another resolution) or **BOTH** |
| **TABS BAR** | **WITHOUT TABS** or **WITH TABS** |

## PUT ON THE TAB

![PUT ON THE TAB](../images/en/editors/media-on-the-tab.webp){ .phone-shot }

Tick it: the image goes on the layout's tab, in the header. Its **LOAD MEDIA** square, at the section's right, takes the
image.

Hold the square for its menu: **CHANGE IMAGE**, **CROP**, **REMOVE THE IMAGE**. Removed, the tab shows none - never the
screen's - until you put one on it.

| Choice | Does |
| --- | --- |
| **BEFORE TITLE** | the image before the tab's name |
| **FULL** | the image fills the tab.<br>Its fit: DEFAULT, FIT INSIDE, FIT OUTSIDE or STRETCH TO FIT.<br>**TITLE**: the tab's name over the image, at this opacity (0 % at first) |

## PUT ON THE SCREEN

![PUT ON THE SCREEN](../images/en/editors/media-on-the-screen.webp){ .phone-shot }

Tick it: the image, or a video, on the layout's screen. Two squares: **STANDARD** and **FULL SCREEN** (the layout on the
whole screen), each its own image. The preview at the section's foot shows the result.

Hold a square for its menu: **CHANGE IMAGE**, **CROP**, **REMOVE THE IMAGE**. REMOVE THE IMAGE takes it off (the library
keeps it) and switches the screen off; ticked again, the screen shows its BACKGROUND COLOUR alone, never the tab's image,
until you put one on it.

| Setting | Does |
| --- | --- |
| **BACKGROUND COLOUR** | the layout's ground: its tab's colour until you choose one |
| **IMAGE POSITION** | **BACKGROUND**: behind the controls.<br>**FOREGROUND**: in front of them |
| **BACKGROUND OPACITY**, **FOREGROUND OPACITY** | how much of the image shows |
| **BLEND** | **NORMAL**, **ADDITIVE (LINEAR DODGE)**, **MULTIPLY** or **OVERLAY**.<br>Image behind: the controls over the image.<br>Image in front: the image over the controls |
| **CONTROLS OPACITY** | the image behind: how much of the controls shows |
| **FIT PIXEL PERFECT** | the image at its own size |
| **FIT INSIDE** | the whole image, inside the screen |
| **FIT OUTSIDE** | the screen covered, the image cut at its edges |
| **STRETCH TO FIT** | the image covers the screen under the tabs exactly: for a picture drawn on the layout's screenshot |

## CUSTOM IMAGES FOR CONTROLS

![CUSTOM IMAGES FOR CONTROLS](../images/en/editors/media-controls.webp){ .phone-shot }

Tick it: your own pictures on the elements' moving parts, on every element of the layout. A line for each part, each with
its **LOAD MEDIA** square; a part with no image is drawn by the theme.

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
