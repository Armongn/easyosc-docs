---
sources:
  - easyOSC/Views/EditControlPopup.Ip.cs
  - easyOSC/Lang/elements/ip.txt
checked: 2f9df336
---

# ![](../images/en/add/ip.png){ .add-icon } IP

<div class="element-top" markdown>
![The IP](../images/en/elements/ip.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/en/elements/ip-misc.webp){ .window-part }](../images/en/elements/ip-misc.webp)
</div>

One address for several [TCP](tcp.md) buttons: change it here and every button that follows it goes to the new address. A
projector replaced, a matrix on another network: one change instead of one per button. It sends nothing.

## On the layout

It shows its address. In play a touch does nothing: the address changes in EDIT.

## Its settings in EDIT

| Setting | What it does |
| --- | --- |
| **ADDRESS** | the address the TCP buttons take. **NETWORK SCAN** looks for a machine on the phone's networks; **GET** takes one of the addresses of ⚙️ OSC and DMX. |
| **CHANGE THE PORT TOO** | the port they take as well |
| **TCP BUTTONS OF THE LAYOUT** | every TCP button of the layout, unticked at first. Ticked: it takes this address. **ALL** ticks them all. |

## Which buttons follow it

![Its EDIT window: the layout's TCP buttons](../images/en/elements/ip-edit.webp){ .phone-shot }

- tick them in **TCP BUTTONS OF THE LAYOUT**;
- or, in the TCP button's own window, **MISC SETTINGS**: **THE IP ELEMENT SETS ITS ADDRESS**. With several IPs on the layout, choose one by its name;
- or, in EDIT, drag the TCP button onto the IP ([the tip](../tips/drop-onto.md)).

A following button shows the address at its foot; its own address is greyed, *Set by PROJECTORS* for an IP named PROJECTORS. That IP gone
from the layout: *Its IP element is not in this layout: it keeps its own address.*

The address is written into each button: the layout still works on an older easyOSC, and an IP deleted leaves its buttons on
its last address.
