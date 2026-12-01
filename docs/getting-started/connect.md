# Send OSC to a program

easyOSC sends OSC over the network to the computer that runs your program. The phone and the computer must be on the
same network.

## On the computer

1. In your program, switch on its OSC input.
2. Note the **port** it listens on.
3. Note the computer's [**IP address**](../glossary.md#ip-address) on the network (for example `192.168.1.20`).

## In easyOSC

1. Open ⚙️ and the **OSC** tile.
2. **IP ADDRESS**: type the computer's address.
3. **SENDING PORT**: type the port your program listens on.
4. **ROOT PATH**: the start of every address easyOSC sends, `/easyOSC` by default. See
   [OSC messages](../osc/messages.md#the-address).
5. Switch on **SEND OSC**.
6. Tap **CHECK THE CONNECTIONS**, at the top of ⚙️: one line for each link, green when it works, yellow when it could
   be better, red when it fails. For OSC, it checks that easyOSC sends and that a machine is at the address you typed.

!!! tip "Type the computer's own address"
    A [broadcast](../glossary.md#broadcast) address (one that ends in `.255`) reaches every machine, but over Wi-Fi OSC then arrives late and in
    bursts. easyOSC warns you when you type one.

## Messages back from the program

Some elements can follow what the program sends back (**GET OSC FEEDBACK** in their [EDIT window](../layouts/edit-window.md)), and a [**RECEIVER**](../elements/receiver.md)
shows the OSC that arrives. They listen on the **RECEIVE PORT** of the OSC tile: set your program to send its OSC to
the phone's address on that port.

## No network, or a network that blocks OSC

[**easyOSCNode**](../glossary.md#easyoscnode), a small free Windows program, relays everything easyOSC sends through the computer, over Wi-Fi, a USB
cable or Bluetooth. Its page comes later in this documentation.
