---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Views/SettingsPage.xaml.cs
  - easyOSC/Lang/windows/settings.txt
checked: a55ed9b2
---

# ![](../images/en/icons/osc.png){ .add-icon } Send OSC to another machine

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

The phone sends, your program listens on another machine: here is everything to set and to check so that the OSC
arrives.

## 1. The same network

1. Put the phone and the computer on the same network: the same Wi-Fi, or the computer on a cable to the same router.
2. Compare their addresses: the phone's is on the ⚙️ **ABOUT** tile, the computer's is found below. On most networks
   their first three numbers are the same: `192.168.1.34` and `192.168.1.20`.
3. Avoid a guest Wi-Fi: it often keeps its devices from seeing each other. A VPN on the phone or on the computer takes
   the messages elsewhere: switch it off for the test.

## 2. On the computer

1. In your program, switch on its OSC input and note its [**port**](../glossary.md#port) (for example `8000`).
2. Note the computer's [IP address](../glossary.md#ip-address):
    - **Windows**: Settings › Network & internet › Wi-Fi (or Ethernet) › the network's properties: **IPv4 address**. Or
      type `ipconfig` in a command prompt.
    - **macOS**: System Settings › Wi-Fi › Details › TCP/IP: **IP address**. Or type `ipconfig getifaddr en0` in Terminal.
    - **With easyOSCNode** on the computer: its window shows each network adapter's **IPv4 address** under its buttons,
      and [NETWORK SCAN](../node/scan.md) lists the other machines of the network with theirs.
3. Check that no other program holds the port: only one program at a time can listen on it. Your program closed, type:
    - **Windows**, in a command prompt: `netstat -ano -p udp | findstr :8000`
    - **macOS**, in Terminal: `lsof -nP -iUDP:8000`

    A line means another program listens there: close it, or choose another port, in your program and in easyOSC.
4. Let the OSC through the firewall:
    - **Windows**: when your program first listens, Windows asks: allow it on **private networks**. The Wi-Fi must be a
      private one: Settings › Network & internet › Wi-Fi › the network › **Network profile type: Private**. On a public
      network, Windows blocks what comes in.
    - **macOS**: System Settings › Network › Firewall: when it is on, in **Options**, set your program to **Allow incoming
      connections**.

## 3. In easyOSC

1. Open ⚙️ and the **OSC** tile.

    ![](../images/en/tutorials/send-osc-1.webp){ .phone-shot .below }
2. **IP ADDRESS**: type the computer's address, or let the magnifier
   [find it](../settings/osc.md#find-the-computer-the-scan).
3. **SENDING PORT**: type your program's port.
4. Switch on **SEND OSC**.

Type the computer's own address: a [broadcast](../glossary.md#broadcast) one (ending in `.255`) arrives late and in
bursts over Wi-Fi.

## 4. Check that it goes out

1. Move an element on **MY LAYOUT**, then open the **OSC** tile

    ![](../images/en/tutorials/send-osc-2.webp){ .phone-shot .below }
   again: its box shows the last messages put on the network, the newest at the top. Nothing there: SEND OSC is off.
2. Tap **CHECK THE CONNECTIONS**, at the top of ⚙️. Its OSC

    ![](../images/en/tutorials/send-osc-3.webp){ .phone-shot .below }
   line says whether a machine answers at that address:

| The OSC line says | What to do |
| --- | --- |
| *... is on the network* | the machine is there: if your program sees nothing, check its port and its OSC input |
| *nobody at ... on this network* | a wrong address, or the computer is off or asleep |
| *... is beyond a router* | the phone and the computer are not on the same network: back to step 1 |
| *not sending (SEND OSC)* | switch on SEND OSC |

## 5. Check that it arrives

1. Close your program and start an OSC monitor on the computer (a small program that shows each OSC message arriving on
   a port), on the same port.
2. Move an element. Its messages appear: the network is right, look at your program's settings. Nothing: back to the
   firewall and to the network.
3. Your program receives but nothing moves: compare the addresses. easyOSC sends `/easyOSC/FADER`, the
   [ROOT PATH](../osc/messages.md#the-address) then the element's name, capitals as written: many programs tell `/fader`
   from `/FADER`.

## Still nothing

- Try the phone's hotspot: the computer joins the phone's own Wi-Fi, with nothing in between.
- Or a USB cable, through [easyOSCNode](connect-node.md).

## Video tutorial

The whole tutorial in two minutes, on the phone: each step written at the bottom, an amber ring where the finger touches.

<video class="tutorial-video" controls loop muted playsinline preload="metadata" src="../../videos/en/send-osc.mp4"></video>
