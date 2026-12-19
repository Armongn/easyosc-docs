---
sources:
  - easyOSCNode/RoutingPage.cs
  - easyOSCNode/CrosspointMatrix.cs
  - easyOSC/Lang/windows/node.txt
checked: c7549849
---

# ENRUTAMIENTO MIDI

![ENRUTAMIENTO MIDI](../images/es/node/routing.webp){ .pc-shot }

Envía los dispositivos [MIDI](../glossary.md#midi) de esta computadora a otras computadoras que corren easyOSCNode, y de
vuelta: un controlador conectado a una computadora toca en otra. Recuerda abrir un node en las computadoras de destino.

La primera vez, las dos computadoras muestran el mismo código: **ACEPTAR** en las dos. Una vez enlazada, la otra
computadora también puede enviar OSC, DMX y TCP a través de esta, y escanear su red.

## ENVÍO

Una fila por cada dispositivo MIDI de esta computadora, una columna por cada computadora: marca una casilla para enviar
ese dispositivo ahí. Naranja: no se llega a la computadora. Los teléfonos enlazados con este node, y los mandos de
[GAMEPAD](gamepad.md) que envían, también tienen su fila. El punto verde de la pestaña: hay un dispositivo enrutado.

<div class="clear"></div>

| Columna | Lo que hace |
| --- | --- |
| **RESPUESTA DE** | la computadora cuya respuesta (luces, faders motorizados) regresa al dispositivo |
| **OSC** | el MIDI del dispositivo enviado como OSC al **DESTINO OSC** (IP:puerto): `/midi/1/note/60`, `/midi/1/cc/7`, `/midi/1/pitch`... Haz clic en su encabezado para ajustarlo. Para el OSC no hace falta ningún node. |

## RECEPCIÓN

Cada dispositivo que llega desde otra computadora (**DE**), y dónde llega: a **su propio puerto**, creado por el node, o
a una salida MIDI que elijas. Elige ese puerto en tus programas.

| Ajuste | Lo que hace |
| --- | --- |
| **+ DIRECCIÓN** | la dirección IP de una computadora que corre easyOSCNode y que no se encuentra sola.<br>La **lupa** del campo lista las máquinas que encontró [ESCANEO DE RED](scan.md): elige una y luego **+ DIRECCIÓN**. |
| **OCULTAR LOS EQUIPOS NO CONECTADOS** | salen de las listas; sus rutas se conservan para cuando vuelvan |
| **OLVIDAR** | suelta las rutas de un dispositivo: como un dispositivo nunca visto |
