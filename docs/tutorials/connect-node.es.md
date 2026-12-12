---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Lang/windows/node.txt
checked: 78cd3c28
---

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

# ![](../images/es/icons/node.png){ .add-icon } Conectar el NODE

![easyOSCNode en la computadora, esperando un teléfono](../images/es/node/window.webp){ .pc-shot }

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

![El NODE, un teléfono enlazado](../images/es/node/phone.webp){ .pc-shot }

El mosaico NODE de ⚙️ dice *CONECTADO*. La ventana del NODE lista lo que sale, hacia dónde, y **PAUSA** lo detiene.
**COMPUTADORAS CONOCIDAS**, en el teléfono, vuelve a conectar u olvida una computadora.

<div class="clear"></div>

## Ver lo que pasa { #see-what-goes-through }

![El MONITOR del NODE](../images/es/node/dmx.webp){ .pc-shot }

La pestaña **MONITOR** muestra lo que entra y lo que sale, en vivo: el OSC, el DMX, el MIDI y los mandos. ¿No llega nada? Una
línea naranja dice por qué. Todo está aquí: [MONITOR](../node/monitor.md).
