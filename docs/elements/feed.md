---
sources:
  - easyOSC/Controls/RssView.cs
  - easyOSC/Views/EditControlPopup.Feed.cs
  - easyOSC/Lang/elements/feed.txt
checked: c8d15ec5
---

# ![](../images/en/add/feed.png){ .add-icon } FEED

<div class="element-top" markdown>
![The FEED](../images/en/elements/feed.webp){ .element-shot }
[![Its EDIT window: OSC](../images/en/elements/feed-osc.webp){ .window-part }](../images/en/elements/feed-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/en/elements/feed-misc.webp){ .window-part }](../images/en/elements/feed-misc.webp)
</div>

Reads a page on the internet and shows it, or sends what it reads: the news, the weather, a score, a calendar, a value
from a JSON. In BETA.

## Play it

It reads by itself, at its **READ EVERY**. A tap reads at once.

## What it reads

**FEED ADDRESS**: a feed (RSS, Atom, JSON Feed), JSON or XML data, a text or a CSV table, a calendar (`.ics`) or a web
page, on `https`. It is read over the internet, so the phone needs internet at that moment.

**FORMAT**: **AUTO** detects the format at each read; any other choice (TEXT, CALENDAR, PAGE...) forces it.

When a read fails, the element says why: *no answer in 10 s*, *http refused - an https address is needed*, *too big - over
2 MB*...

## What it sends

Each VALUE is filled with one value read at the link: a JSON's value, an item's title or its text. Its form: **STRING**
(as it is, the default), **FLOAT** (the first number written in it, 0 when it holds none) or **INTEGER** (that number
rounded). See [OSC messages](../osc/messages.md#the-values-form).

| Setting | What it does |
| --- | --- |
| **READ EVERY** | how often it reads: 1, 5, 15 or 60 minutes |
| **SEND ON TAP** | on: sends only at a tap, its reads still shown. Off: sends each time what it reads changes, and at a tap. |
| **ADD TITLES TO THE ADDRESS** | each VALUE goes alone, at the address with its name after it: `/FEED/temperature 16.3` |
| **SHOW TITLES** | each value under its title: a value's name, a feed's text under its item's title |

## DMX

The first number read, between its MIN (0) and its MAX (255), at each read or, with SEND ON TAP, at a tap. Two channels in
[**16-BIT**](../glossary.md#16-bit). See [⚙️ DMX](../settings/dmx.md).

!!! note "In the basic edition"
    One FEED. A second needs easyOSC Pro.
