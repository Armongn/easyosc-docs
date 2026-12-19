# Acerca de

--8<-- "_generated/updated-es.md"

easyOSC está hecho por **Vincent Le Moigne** - [www.vincentlemoigne.com](https://www.vincentlemoigne.com).

Empecé a desarrollar easyOSC porque a menudo necesito [layouts](layouts/edit.md) pequeños y rápidos para probar cosas
mientras programo shows, mappings o instalaciones interactivas. Luego, proyecto tras proyecto, fui agregando las funciones
que necesitaba:

- enviar cualquier tipo de mensaje [OSC](settings/osc.md) a cualquiera, fácilmente;
- enviar mensajes a matrices de video para cambiar entradas y salidas por [TCP](elements/tcp.md);
- enviar [DMX](settings/dmx.md) a los aparatos para controlar las luces;
- enrutar mensajes DMX, OSC o [MIDI](glossary.md#midi) en [multicast](glossary.md#multicast) para manejar varios media
  servers a la vez, para lo cual desarrollé el [NODE](node/index.md), que retransmite los mensajes;
- [monitorear](node/monitor.md) los flujos DMX, [MIDI](glossary.md#midi), OSC y [GAMEPAD](node/gamepad.md) que entran y salen de la
  computadora, para reunir [Protokol](https://hexler.net/protokol), [ArtNetominator](https://www.lightjams.com/artnetominator/), [rtpMIDI](https://www.tobias-erichsen.de/software/rtpmidi.html), [loopMIDI](https://www.tobias-erichsen.de/software/loopmidi.html) y otras herramientas que uso a menudo
  en una sola aplicación: el NODE, de [descarga](downloads/software.md#easyoscnode) libre, que sobre todo permite ver [todos los universos](node/monitor.md#everything)
  en [Art-Net](glossary.md#art-net) o [sACN](glossary.md#sacn) de un vistazo;
- usar mi teléfono como teclado y mouse [Bluetooth](tutorials/bluetooth.md) y simular combinaciones de teclas para lanzar mi OBS o controlar mi
  computadora a distancia;
- apagar proyectores de video o monitores con el diodo [infrarrojo](elements/infrared.md) de mi teléfono, o por PJLink;
- convertir los [sensores](sensors/index.md) de mi teléfono en herramientas interactivas, como el Doppler ultrasónico que te permite tocar un
  theremín con tu teléfono;
- un [escaneo](settings/osc.md#find-the-computer-the-scan) de la red local para encontrar rápido las máquinas remotas, a través de las VLAN.

Todo eso manteniendo una arquitectura clara y estructurada, para que siga siendo fácil de usar. Esta documentación es el
último paso para que la app sea accesible para todos, y espero que te guste.

En resumen, un montón de pequeñas cosas que primero desarrollé para mí porque las necesitaba, y que al final hacen de
easyOSC una verdadera navaja suiza.
