---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Models/ObsProtocol.cs
  - easyOSC/Lang/elements/tcp.txt
checked: c0ee6cf3
---

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

# ![](../images/en/add/tcp.png){ .add-icon } Control OBS from the phone

A [TCP](../elements/tcp.md) button that starts the recording in OBS Studio (28 or later), then one that changes the scene. No plugin: OBS
has all it takes. The phone and the computer are on the same network.

1. In OBS: **Tools** > **WebSocket Server Settings**. Tick **Enable WebSocket server**, then click **Show Connect Info**: a QR code
   and a password.
2. On a [layout](../layouts/edit.md) of your own, tap **EDIT**, then **+ ADD… › TCP**.
3. Double-click it. **DEVICE**: **OBS**.

    ![DEVICE: OBS](../images/en/tutorials/obs-1.webp){ .phone-shot .below }
4. **SCAN ITS QR CODE**, and point the phone at the computer's screen: the address and the password are read.
   Without a camera: **FIND ON THE NETWORK**, or the address in **TARGET**, and the **PASSWORD**.
5. **ACTION**: **Recording**.

    ![ACTION: Recording](../images/en/tutorials/obs-2.webp){ .phone-shot .below }
6. Tap **UPDATE**, then **EDIT** to play.

Tap the button: OBS records, and the button lights. Tap again: it stops. It follows OBS: a recording started on the computer lights it too.

## A button for a scene { #a-scene }

Another TCP button, the same device. **ACTION**: **Scene to programme**. **QUERY NOW** asks OBS its scenes: pick one by its name.

Or **LEARN**: change the scene in OBS, it is listed on the phone; tap it and the button takes it. It works for a mute or a source shown too.

## Several buttons, one address { #one-address }

Put an [IP](../elements/ip.md) element on the layout: type the computer's address on it once, and the TCP buttons follow it.

A layout is ready to use: [OBS REMOTE](../downloads/layouts.md#obs-remote).

## Nothing happens? { #nothing-happens }

- *NO OBS THERE*: OBS is closed, its WebSocket server is not ticked, or the address is another computer's.
- *WRONG PASSWORD*: scan the QR code again. OBS can make a new password at any time.
- *UNREACHABLE*: the computer refuses the phone. Run the [NODE](connect-node.md) on it: everything then leaves from the computer itself.
