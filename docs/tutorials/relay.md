---
sources:
  - easyOSC/Services/PhoneRelay.cs
  - easyOSC/Models/EchoMemory.cs
  - easyOSC/Services/AppState.cs
  - easyOSC/Views/SettingsPage.Dmx.cs
  - easyOSC/Lang/windows/settings.txt
checked: 6b44f383
---

# ![](../images/en/icons/osc.png){ .add-icon } One phone relays another

!!! abstract "Tutorial"
    Step by step, from start to end. Every setting it uses is explained in the [documentation](../index.md).

Phone A sends its OSC to phone B, and B passes it on to your program with its own. Here **A** is the phone in your
hand, **B** the one that reaches the computer.

## 1. B reaches the computer

1. On B, set ⚙️ **OSC** as in [Send OSC to another machine](send-osc.md): the computer's **IP ADDRESS**, your
   program's **SENDING PORT**, **SEND OSC** on.
2. Move an element on B: your program receives it. If not, that tutorial's checks first.

## 2. B listens and relays

1. On B, in the **OSC** tile, tick **RECEIVE PORT**: `9000` by default. It can have the same number as SENDING PORT.
2. Tick **RELAY WHAT COMES IN**, at the end of the tile. Its line says: *Each OSC message that comes in goes on, as it
   is, to the addresses above - never to its sender.*
3. Note B's address, on the ⚙️ **ABOUT** tile: `192.168.1.35` for instance.

## 3. A sends to B

1. On A, in ⚙️ **OSC**: B's address as **IP ADDRESS** (`192.168.1.35`), B's RECEIVE PORT as **SENDING PORT** (`9000`).
2. **ROOT PATH**: `/phoneA` for instance, so that your program tells A's messages from B's.
3. Switch on **SEND OSC**.

## 4. Check it

1. Move an element on A.
2. On B, open the **OSC** tile: the line under RELAY WHAT COMES IN now says where it goes and how many:
   `192.168.1.40 → 192.168.1.20:8000 · messages relayed: 12`.
3. In your program, A's messages arrive (`/phoneA/...`) with B's own.

| B's line says | What to do |
| --- | --- |
| *Turn RECEIVE PORT on first.* | tick RECEIVE PORT on B |
| *Starts with SEND OSC.* | switch on SEND OSC on B |
| its first sentence, with no count | nothing reaches B: check A's IP ADDRESS, SENDING PORT and SEND OSC, and that both phones are on the same network |
| a count, but nothing in your program | B relays: check B's IP ADDRESS and SENDING PORT, and the computer's firewall, as in [Send OSC to another machine](send-osc.md) |

## Good to know

- B's own messages go first: relaying never makes them wait.
- With one address on B, what your program sends back to B is not passed on to A.
- The same message sent to B by two machines less than a second apart: the second is taken for an echo and not passed on.
  Two relays facing each other do not loop.
- Give B the computer's own address, not one that ends in .255: with that one, A gets its own messages back.
- What reaches B through easyOSCNode is not passed on.

!!! tip "No network for A"
    A can join B's hotspot when B reaches the computer another way: on a cable (USB to Ethernet adapter), or on Wi-Fi if
    it can share it at the same time (not every phone can). A then sends to B's hotspot address, on B's ⚙️ **ABOUT**.
