---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: c8d15ec5
---

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

# ![](../images/es/icons/node.png){ .add-icon } Conectar el NODE

![easyOSCNode on the computer](../images/en/tutorials/connect-node-1.webp){ .pc-shot }

El [NODE](../settings/node.md) ([easyOSCNode](../glossary.md#easyoscnode)) transmite el teléfono a través de una
computadora con Windows: todo lo que envía easyOSC sale desde la computadora, por sus propias redes, por ejemplo una red de
show cableada sin Wi-Fi.

## Instalarlo

1. En el teléfono, ⚙️ **NODE › DESCARGAR EL NODE PARA WINDOWS**, o **COMPARTIR** su enlace a la computadora.
2. En la computadora, abre **easyOSCNode.exe**. Espera en la esquina de la pantalla, junto al reloj.

## Vincular por Wi-Fi

1. El teléfono y la computadora en el mismo Wi-Fi.
2. ![The pairing code](../images/en/tutorials/connect-node-2.webp){ .pc-shot } La computadora muestra *Este teléfono quiere
   vincularse con esta computadora por Wi-Fi* y un código; el teléfono muestra el mismo código. **ACEPTAR** en los dos.
3. O bien: en la computadora, **AGREGAR UN TELÉFONO** muestra un QR; en el teléfono, ⚙️ **NODE › VINCULACIÓN CON EL NODE
   › ESCANEAR UN QR**.

## Por cable USB

1. Conecta el teléfono a la computadora.
2. En el teléfono, en los ajustes de Android, **Hotspot y [anclaje a red](../glossary.md#tethering)**: activa
   **Anclaje a red USB**.
3. Abre el NODE: se conecta solo.

## Después

El mosaico NODE de ⚙️ dice *CONECTADO*. La ventana del NODE lista lo que sale, hacia dónde, y **PAUSA** lo detiene.
**COMPUTADORAS CONOCIDAS**, en el teléfono, vuelve a conectar u olvida una computadora.

![The NODE's MONITOR](../images/en/tutorials/node-monitor.webp){ .pc-shot }

**MONITOR**, arriba en la ventana del NODE, muestra lo que entra y lo que sale, en tres pestañas: **OSC**, **DMX** y
**MIDI**. **ENTRADA** es lo que llega a la IP y al puerto escritos (`0.0.0.0` y `13000` al principio) una vez que haces
clic en **ESCUCHAR**; **SALIDA** es lo que envía el NODE. DMX muestra el Art-Net o el sACN en una cuadrícula de 512
universos, encendidos según la regla elegida (un canal por encima de 0, un paquete recibido, un valor que cambia): haz
clic en uno para ver sus canales, como cuadrícula o como tabla, en 0-255 o en %. Un puerto en el que ya escucha el
programa del show, en la misma PC, no se puede escuchar también; el broadcast Art-Net y el sACN sí. Cerrado, no escucha
nada.
