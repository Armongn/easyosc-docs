---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: c8d15ec5
---

# Glosario

Las palabras del oficio, en una o dos frases.

## OSC { #osc }

Open Sound Control: mensajes que un programa le envía a otro por la red, cada uno con una **dirección**
(`/easyOSC/FADER`) y sus **argumentos** (`0.5`). Lo leen los programas de música, de video y de iluminación. Consulta
[Los mensajes OSC](osc/messages.md).

## Dirección { #address }

El nombre de un mensaje OSC, como una ruta: `/easyOSC/FADER`. El programa que lo recibe decide qué hace cada dirección.

## Argumento { #argument }

Un valor que lleva un mensaje OSC, con su tipo: un float (`0.5`), un entero (`3`), un string (`"GO"`), TRUE o FALSE.

## UDP { #udp }

La forma en que viaja el OSC: cada mensaje se envía una sola vez, sin respuesta y sin verificar que llegó. Rápido, por eso
lo usa un show; nada prueba que un mensaje llegó, salvo que algo se mueva del otro lado.

## Dirección IP { #ip-address }

La dirección de una máquina en una red: `192.168.1.20`. easyOSC envía a la dirección de la computadora donde corre el
programa.

## Puerto { #port }

Un número que elige el programa en una máquina: la dirección de la computadora encuentra la máquina, el puerto encuentra
el programa (`8000`). El programa y easyOSC deben usar el mismo.

## Unicast { #unicast }

A una sola máquina, en su propia dirección. Lo más estable por Wi-Fi.

## Broadcast { #broadcast }

A todas las máquinas de la red a la vez, en una dirección que termina en `.255` (`255.255.255.255` en todas partes). Por
Wi-Fi llega tarde y a ráfagas: para el OSC, mejor la propia dirección de la máquina.

## Multicast { #multicast }

A las máquinas que se unieron a una dirección de grupo (`239.x.x.x`). sACN envía cada universo a su propio grupo.

## Ruta raíz { #root-path }

El inicio de cada dirección que envía easyOSC: `/easyOSC`. La dirección de un elemento es la ruta raíz y luego su nombre.

## DMX { #dmx }

La señal propia de las luces: hasta 512 **canales** en un **universo**, cada uno un nivel de 0 a 255, enviado muchas
veces por segundo por un cable DMX. easyOSC lo envía por la red con Art-Net o sACN.

## Universo { #universe }

Una línea DMX de 512 canales. Un rig con muchas luces usa varios universos, numerados.

## Canal { #channel }

Uno de los 512 valores de un universo: el dimmer de una luz, su rojo, su pan. Una luz ocupa una serie de canales a partir
de su dirección.

## 16 bits { #16-bit }

Un valor en dos canales en lugar de uno: 65,536 pasos en lugar de 256. El pan o el tilt de una luz robótica lo necesita
para un movimiento suave.

## Art-Net { #art-net }

DMX por la red, hacia nodes Art-Net que lo convierten en cables DMX (puerto 6454). En broadcast, o a la dirección de un
solo node.

## sACN { #sacn }

Streaming ACN (E1.31): DMX por la red en multicast, cada universo a su propio grupo (puerto 5568), con una **prioridad**
cuando dos consolas envían el mismo universo.

## Node (DMX) { #node-dmx }

Una caja que convierte el Art-Net o el sACN de la red en los cables DMX de las luces. No confundir con el
[NODE](settings/node.md) de easyOSC.

## easyOSCNode { #easyoscnode }

El NODE de easyOSC: un programa gratuito para Windows que transmite el teléfono a través de una computadora, sus redes y
su MIDI. Consulta [Conectar el NODE](tutorials/connect-node.md).

## MIDI { #midi }

La señal de los instrumentos musicales: **notas** (on, off) y **CC** (controladores, de 0 a 127) en 16 canales. easyOSC
lo envía a través de easyOSCNode.

## CC { #cc }

Un controlador MIDI: un número (de 0 a 127) y su valor (de 0 a 127). Un fader, una perilla, una rueda envían un CC.

## Latencia { #latency }

El retraso entre tu dedo y el otro extremo. Por Wi-Fi, unos milisegundos; **Wi-Fi de baja latencia** en
[⚙️ VARIOS](settings/misc.md) la mantiene estable.

## Anclaje a red { #tethering }

Compartir la conexión del teléfono por un cable USB o por Bluetooth: el teléfono y la computadora quedan entonces en una
pequeña red propia, que usan el NODE o el OSC.
