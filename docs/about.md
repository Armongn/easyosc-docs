# About

--8<-- "_generated/updated.md"

easyOSC is made by **Vincent Le Moigne** - [www.vincentlemoigne.com](https://www.vincentlemoigne.com).

I started developing easyOSC because I often need small, quick [layouts](layouts/edit.md) to test things while I program shows, mappings or
interactive installations. Then, project after project, I added the features I needed:

- sending any kind of [OSC](settings/osc.md) message to anyone, easily;
- sending messages to video matrices to switch inputs and outputs over [TCP](elements/tcp.md);
- sending [DMX](settings/dmx.md) fixtures to control lights;
- routing DMX, OSC or [MIDI](glossary.md#midi) messages in [multicast](glossary.md#multicast) to drive several media servers at once,
  for which I developed the [NODE](node/index.md) to relay the messages;
- [monitoring](node/monitor.md) the DMX, [MIDI](glossary.md#midi), OSC and [GAMEPAD](node/gamepad.md) flows that come into and go out of the
  computer, to bring [Protokol](https://hexler.net/protokol), [ArtNetominator](https://www.lightjams.com/artnetominator/), [rtpMIDI](https://www.tobias-erichsen.de/software/rtpmidi.html), [loopMIDI](https://www.tobias-erichsen.de/software/loopmidi.html) and other tools I often use into a
  single application: the NODE, free to [download](downloads/software.md#easyoscnode), which above all lets you watch [every universe](node/monitor.md#everything)
  in [Art-Net](glossary.md#art-net) or [sACN](glossary.md#sacn) at a glance;
- using my phone as a [Bluetooth](tutorials/bluetooth.md) keyboard and mouse, and simulating key combinations to launch my OBS or control my computer
  remotely;
- switching off video projectors or monitors with my phone's [infrared](elements/infrared.md) diode, or over PJLink;
- turning my phone's [sensors](sensors/index.md) into interactive tools, like the ultrasound Doppler that lets you play a theremin with your
  phone;
- a LAN [scan](settings/osc.md#find-the-computer-the-scan) to find remote machines quickly, across VLANs.

All of it while keeping a clear, structured architecture, so that it stays easy to use. This documentation is the last
step to make the app accessible to everyone, and I hope you will like it.

In short, a whole lot of small things I first developed for myself because I needed them, which in the end make easyOSC a
true Swiss army knife.
