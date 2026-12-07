---
sources:
  - easyOSCNode/MonitorWindow.cs
  - easyOSC/Models/DmxMonitor.cs
  - easyOSC/Lang/windows/node.txt
checked: ed70568e
---

# MONITOR

![MONITOR](../images/en/tutorials/node-monitor.webp){ .pc-shot }

Lo que entra y lo que sale, en tres pestañas: **OSC**, **DMX** y **MIDI**. **ENTRADA** es lo que llega a la IP y al
puerto escritos (`0.0.0.0`, todas las direcciones de esta computadora, y `13000`, el puerto de envío de la app, al
principio) una vez que haces clic en **ESCUCHAR**; **SALIDA** es lo que envía el node. Un puerto en el que ya escucha el
programa del show, en la misma computadora, no se puede escuchar también aquí; el broadcast Art-Net y el sACN sí. Cerrado,
no escucha nada.

<div class="clear"></div>

| Pestaña | Lo que muestra |
| --- | --- |
| **OSC** | una línea por cada dirección, como en la ventana del node: ENTRADA en verde, SALIDA en azul |
| **DMX** | **ART-NET** o **sACN** (universos 1 a 512), **ENTRADA** o **SALIDA**: una cuadrícula de 512 universos, cada uno encendido según la regla elegida en **ENCENDIDO CUANDO** (un canal por encima de 0, un paquete recibido, un valor que cambia); haz clic en uno para ver sus canales, como **CUADRÍCULA** o como **TABLA**, en 0-255 o en **%** |
| **MIDI** | una **ENTRADA** de esta computadora: ENTRADA en rosa; lo que el node toca hacia sus rutas: SALIDA en morado |

**BORRAR** vacía todas las pestañas.
