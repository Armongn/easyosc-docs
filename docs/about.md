# About

--8<-- "_generated/updated.md"

easyOSC is made by **Vincent Le Moigne** - [www.vincentlemoigne.com](https://www.vincentlemoigne.com).

I started developing easyOSC because I often need small, quick [layouts](layouts/edit.md) to test things while I program shows, mappings or
interactive installations. Then, project after project, I added the features I needed:

- sending messages to video matrices to switch inputs and outputs over [TCP](elements/tcp.md);
- sending DMX fixtures to control lights;
- routing DMX, OSC or [MIDI](glossary.md#midi) messages in [multicast](glossary.md#multicast) to drive several media servers at once,
  for which I developed the [NODE](node/index.md) to relay the messages;
- using my phone as a [Bluetooth](tutorials/bluetooth.md) keyboard and mouse, and simulating key combinations to launch my OBS or control my computer
  remotely;
- switching off video projectors or monitors with my phone's infrared diode, or over PJLink;
- turning my phone's sensors into interactive tools, like the ultrasound Doppler that lets you play a theremin with your
  phone;
- sending any kind of OSC message to anyone, easily;
- a LAN scan to find remote machines quickly, across VLANs.

All of it while keeping a clear, structured architecture, so that it stays easy to use. This documentation is the last
step to make the app accessible to everyone, and I hope you will like it.

In short, a whole lot of small things I first developed for myself because I needed them, which in the end make easyOSC a
true Swiss army knife.
