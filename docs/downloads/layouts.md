---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Services/TcpControl.cs
checked: a95411be
toc_left: true
category_icon: material/view-dashboard-outline
hide:
  - toc
---

# Layouts

Pages of controls ready to play, to open in easyOSC. easyOSC itself is in [Software](software.md).

## Import a layout

Layouts ready to play: download one, import it, put it on a tab.

1. Download its `.zip` below, on the phone or on the computer that runs easyOSC.
2. In easyOSC: **⚙️** > **LAYOUTS** > **IMPORT LAYOUT FILE…**, then pick the `.zip`. Its images come with it.
3. Hold a tab and choose the layout (see [Choose and order the tabs](../tips/organise-tabs.md)).

!!! note "In the basic edition"
    IMPORT LAYOUT FILE… needs easyOSC Pro.

## MADRIX DECK

<div class="patch" markdown>
<div class="patch-shot" markdown>
![MADRIX DECK](files/madrix-deck.jpeg)
</div>
<div class="patch-words" markdown>
Plays a MADRIX deck: two decks of 16 effects with their pitch, the crossfader, the master, STROBE, FREEZE and RESET.
Made by [Antoine Planchais](https://www.instagram.com/planchais.antoine/){ target=_blank }, many thanks to him!

[Download Madrix_Deck.zip](files/Madrix_Deck.zip){ .md-button }
</div>
</div>

---

## OBS REMOTE

<div class="patch" markdown>
<div class="patch-shot" markdown>
![OBS REMOTE](files/obs-remote.jpeg)
</div>
<div class="patch-words" markdown>
OBS Studio (28 or later) from the phone, with no plugin: record, pause, stream, virtual camera, two mutes, three scenes,
replay and transition. The buttons light with OBS's own state.

1. In OBS: **Tools** > **WebSocket Server Settings**, tick **Enable WebSocket server**, then **Show Connect Info**.
2. In easyOSC, type the address on the **IP** element at the bottom: every button follows it. The password goes in the
   buttons' [EDIT window](../layouts/edit-window.md), [all at once](../tips/multiple-selection.md).
3. Your scenes have other names? Pick them in each SCENE button's EDIT window (see [TCP](../elements/tcp.md)).

[Download OBS_REMOTE.zip](files/OBS_REMOTE.zip){ .md-button }
</div>
</div>

---

## MEDIA PLAYER

<div class="patch" markdown>
<div class="patch-shot" markdown>
![MEDIA PLAYER](files/media-player.jpeg)
</div>
<div class="patch-words" markdown>
A remote for whatever plays on a computer, over Bluetooth: play / pause, back, forward, volume, up and down, full
screen, and a trackpad for the mouse. Connect the phone to the computer first (see [⚙️ BLUETOOTH](../settings/bluetooth.md)).

[Download MEDIA_PLAYER.zip](files/MEDIA_PLAYER.zip){ .md-button }
</div>
</div>

---

## BAND FILTER

<div class="patch" markdown>
<div class="patch-shot" markdown>
![BAND FILTER](files/band-filter.jpeg)
</div>
<div class="patch-words" markdown>
An eight-band equaliser on a wooden skin: seven bands from 63 Hz to 5 kHz and a level, two encoders and a RESET. Its
faders have GRAB FOCUS off: one thumb draws the whole curve (see [Sweep across a row](../tips/sweep-a-row.md)). Its
look shows what your own images do to a layout.

[Download BAND_FILTER.zip](files/BAND_FILTER.zip){ .md-button }
</div>
</div>
