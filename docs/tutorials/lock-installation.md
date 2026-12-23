---
sources:
  - easyOSC/Views/LockChoicesView.cs
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
checked: 7158d788
---

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

# ![](../images/en/icons/lock.png){ .add-icon } Lock the app for an installation

A phone or a tablet left on a wall or a desk: a museum, a meeting room, a shop. Locked, it shows only the tabs you keep, or a
PRESENTATION with no tabs at all, full screen, no EDIT, until a PIN unlocks it.

## Before: make it yours

Its [layout](../layouts/edit.md), with its own background and its own elements: see [Your own background image](background-image.md) and
[MEDIA](../layouts/media.md).

## Lock it

1. Open ⚙️, then the **LOCK** tile.

    ![The LOCK tile's choices](../images/en/tutorials/lock-installation-1.webp){ .phone-shot .below }
2. At the top of the group, **TABS**, then **THE TABS IT KEEPS**: tick the tabs the visitors see. Or **PRESENTATION**: no tabs, easyOSC opens on
   its **HOME** layout and your [NAVIGATION](../elements/navigation.md) buttons lead from one layout to the next
   ([PRESENTATION](../settings/lock.md#presentation)).
3. With TABS, **SHOW ⚙️**: unticked, no settings at all (a PRESENTATION never shows them).
4. **WHAT IT SENDS**: tick OSC, DMX, Bluetooth: switched on when it locks, and every time the app starts.
5. **EASYOSC AS THE HOME APP** and **PIN THE APP** for a full lock (home and recent apps do nothing).
6. **PIN** and **CONFIRM PIN**: 4 to 8 digits.

    ![The PIN](../images/en/tutorials/lock-installation-2.webp){ .phone-shot .below }
7. Tap **LOCK**, at the foot.

## Unlock it

Hold a tab (in a PRESENTATION, a NAVIGATION button) for 3 s: **UNLOCK**, then the PIN. Everything comes back as it was before the lock.

!!! warning "Keep the PIN"
    A forgotten PIN: **FORGOTTEN THE PIN?** gives a DEVICE CODE for easyOSC's support. Otherwise the only way back is to
    clear easyOSC's data, which deletes its layouts: export them first.

All the settings: ⚙️ [LOCK](../settings/lock.md).
