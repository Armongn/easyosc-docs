---
sources:
  - easyOSCNode/MonitorPage.cs
  - easyOSCNode/MonitorDmx.cs
  - easyOSCNode/MonitorLines.cs
  - easyOSC/Models/DmxMonitor.cs
  - easyOSC/Lang/windows/node.txt
checked: 7c660eec
---

# MONITOR

![MONITOR, su pestaña DMX](../images/es/node/dmx.webp){ .pc-shot }

Lo que entra en esta computadora y lo que sale de ella, en cuatro pestañas: **OSC** en verde, **DMX** en amarillo, **MIDI**
en rosa y [**GAMEPAD**](gamepad.md) en violeta. Escucha solo la pestaña que se ve, y nada una vez cerrado.

Para vigilar dos a la vez, saca una pestaña: [una pestaña en su propia ventana](index.md#own-window). **BORRAR** vacía lo
que se muestra.

<div class="clear"></div>

## DMX

Quién envía [Art-Net](../glossary.md#art-net) o sACN, y qué. Funciona junto al programa del show en la misma computadora:
los dos oyen, sin importar cuál se abrió primero.

**Ver lo que envía un programa:**

1. Abre **MONITOR** y luego **DMX**. Cada programa, consola o teléfono que envía tiene su línea, con sus universos.
2. Haz clic en su línea: las dos pantallas muestran solo ese.
3. Haz clic en un universo, a la izquierda: sus 512 canales se ven a la derecha.
4. Haz clic en un canal: sus últimos 10 segundos se dibujan arriba.

| Parte | Lo que hace |
| --- | --- |
| **IP**, **PUERTO** | dónde escucha: `0.0.0.0` (todas las direcciones de esta computadora) y `6454` (Art-Net) al principio. La lupa lista las direcciones de esta computadora. |
| **DMX DETECTADO EN** | quién envía, una línea cada uno: un programa de esta computadora, otra máquina, un teléfono por el NODE. Sus universos, sus paquetes por segundo. Haz clic en una línea para ver solo ese. |
| **CUADRÍCULA**, **TABLA** | 512 universos a la izquierda, los canales del universo elegido a la derecha, como cuadrícula o como tabla |
| **TODO** | a la izquierda, todos los canales de los 512 universos a la vez: [más abajo](#everything) |
| **‹** **›** | los 512 universos anteriores o siguientes. O escribe un universo y pulsa ENTER. |
| **%** | los valores en %, en lugar de 0-255 |
| **ENCENDIDO CUANDO** | lo que enciende un universo: un canal por encima de 0, un paquete recibido o un valor que cambia |
| **CANAL … · ÚLTIMOS 10 SEGUNDOS** | la curva del canal en el que hiciste clic |

Las flechas del teclado se mueven por las cuadrículas. Valores en gris: ese ya no envía.

### TODO { #everything }

![MONITOR, DMX: TODO, 512 universos a la vez](../images/es/node/dmx-all.webp){ .pc-shot }

512 universos en una imagen: una casilla cada uno, un punto por canal, del negro (0) al amarillo (255). De un vistazo se ve
qué se mueve, y dónde. El ratón dice el canal que tiene debajo; haz clic en una casilla y sus canales se ven a la derecha.

<div class="clear"></div>

### ¿No llega nada? { #nothing-comes }

La línea naranja, abajo, dice por qué:

| Dice | Qué hacer |
| --- | --- |
| *No llega nada de …* | el programa no envía nada, o a una sola dirección: ponlo en la dirección que da la línea |
| *… no es una dirección de esta PC* | un programa solo oye lo que llega a su computadora: elige `0.0.0.0` |
| *… solo oye lo que se le envía en esta PC* | `127.0.0.1` nunca oye lo que va a todos: elige `0.0.0.0` |
| *Wi-Fi saturado* | un programa inunda el Wi-Fi con broadcast: usa un cable, o envía a una dirección precisa |

## OSC

![MONITOR, su pestaña OSC](../images/es/node/osc.webp){ .pc-shot }

**←** es lo que llega a la **IP** y al **PUERTO** escritos (`0.0.0.0` y `13000`, el puerto de envío de la app, al
principio); **→** es lo que envía el node. Una línea por cada dirección, con su tasa y su conteo a la izquierda.

Un puerto en el que ya escucha el programa del show, en esta computadora, no se puede escuchar también aquí. Y ese puerto
queda ocupado mientras la pestaña esté abierta.

<div class="clear"></div>

| Botón | Lo que hace |
| --- | --- |
| **HORA** | cada mensaje en su línea, con la hora en que llegó, al milisegundo |
| **FILTRO** | solo las líneas que contienen estas palabras: `/fader`, `192.168.1.20`... |
| **COPIAR** | los últimos mensajes, con su hora, listos para pegar |
| **GUARDAR** | lo mismo en un archivo de texto, para guardarlo o enviarlo a alguien |

## MIDI

![MONITOR, su pestaña MIDI](../images/es/node/midi.webp){ .pc-shot }

**ENTRADA**: la entrada MIDI de esta computadora que se escucha. Lo que el node toca hacia sus [rutas](routing.md) también
se muestra. **HORA**, **FILTRO**, **COPIAR** y **GUARDAR** son los mismos que en OSC.

<div class="clear"></div>

## GAMEPAD

Los mandos de esta computadora y el de easyOSC, en vivo, y lo que envían por OSC y por MIDI: [GAMEPAD](gamepad.md).
