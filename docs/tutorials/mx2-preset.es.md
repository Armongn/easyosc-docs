---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Lang/elements/tcp.txt
checked: c8d15ec5
---

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

# ![](../images/es/add/tcp.png){ .add-icon } Recuperar un preset de una matriz MX2

Un botón [TCP](../elements/tcp.md) que recupera un preset de una matriz de video Lightware MX2: un toque, y sus entradas
van a sus salidas como dice el preset.

1. En un [layout](../layouts/edit.md) propio, toca **EDIT** y luego **+ AGREGAR… › TCP**.
2. Haz doble clic en él. **DISPOSITIVO**: **Lightware MX2**

    ![DEVICE: Lightware MX2](../images/es/tutorials/mx2-preset-1.webp){ .phone-shot .below }
   (puerto 6107).
3. **BUSCAR EN LA RED** la busca en las redes del teléfono; o escribe su dirección en **DESTINO**.
4. **ACCIÓN**: **Recuperar un preset**,

    ![ACTION: Recall a preset](../images/es/tutorials/mx2-preset-2.webp){ .phone-shot .below }
   y luego el nombre del preset. **SNIFF** le pregunta a la matriz sus entradas, salidas y presets por su nombre.
5. **NOMBRE**: la etiqueta del botón, `SHOW 1` por ejemplo. Es solo una etiqueta: el botón le habla a la matriz, no envía
   OSC.
6. Toca **ACTUALIZAR** y luego **EDIT** para tocar.

Toca el botón: envía el preset, y dice lo que respondió la matriz: **ENVIADO**, **SIN RESPUESTA**, **INALCANZABLE**...
**CONSULTAR AHORA**, en su ventana, le pregunta a la matriz qué entrada alimenta qué salida.
