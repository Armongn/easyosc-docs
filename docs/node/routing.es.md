---
sources:
  - easyOSCNode/RoutingPage.cs
  - easyOSCNode/CrosspointMatrix.cs
  - easyOSC/Lang/windows/node.txt
checked: 870a14ef
---

# ENRUTAMIENTO MIDI

![ENRUTAMIENTO MIDI](../images/es/node/routing.webp){ .pc-shot }

Envía los dispositivos [MIDI](../glossary.md#midi) de esta computadora a otras computadoras que corren easyOSCNode, y de
vuelta: un controlador conectado a una computadora toca en otra. Recuerda abrir un node en las computadoras de destino.

La primera vez, las dos computadoras muestran el mismo código: **ACEPTAR** en las dos. Una vez enlazada, la otra
computadora también puede enviar OSC, DMX y TCP a través de esta, y escanear su red.

Lo que llega está a la izquierda, lo que sale a la derecha; en una ventana estrecha, uno encima del otro.

## RECEPCIÓN

Cada dispositivo que llega desde otra computadora (**DE**), y dónde llega: a **su propio puerto**, creado por el node, o
a una salida MIDI que elijas. Elige ese puerto en tus programas.

<div class="clear"></div>

## ENVÍO

Una fila por cada dispositivo MIDI de esta computadora, una columna por cada computadora: marca una casilla para enviar
ese dispositivo ahí. Naranja: no se llega a la computadora. Los teléfonos enlazados con este node, y los mandos de
[GAMEPAD](gamepad.md) que envían, también tienen su fila. El punto verde de la pestaña: hay un dispositivo enrutado.
Debajo de las casillas, la ruta del dispositivo bajo el ratón está escrita en palabras: adónde va, y qué respuesta le regresa.

| Columna | Lo que hace |
| --- | --- |
| **RESPUESTA DE** | la computadora cuya respuesta (luces, faders motorizados) regresa al dispositivo |
| **OSC** | el MIDI del dispositivo enviado como OSC al **DESTINO OSC** (IP:puerto): `/midi/1/note/60`, `/midi/1/cc/7`, `/midi/1/pitch`... Haz clic en su encabezado para ajustarlo. Para el OSC no hace falta ningún node. |

## Las direcciones y las listas { #the-addresses-and-the-lists }

| Ajuste | Lo que hace |
| --- | --- |
| **+ DIRECCIÓN** | la dirección IP de una computadora que corre easyOSCNode y que no se encuentra sola.<br>La **lupa** del campo lista las máquinas que encontró [ESCANEO DE RED](scan.md): elige una y luego **+ DIRECCIÓN**. Un punto amarillo: hay un node en esa máquina. |
| **OCULTAR LOS EQUIPOS NO CONECTADOS** | salen de las listas; sus rutas se conservan para cuando vuelvan |
| **OLVIDAR** | suelta las rutas de un dispositivo: como un dispositivo nunca visto |
