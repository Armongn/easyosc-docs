---
sources:
  - easyOSC/Controls/ReceiverView.cs
  - easyOSC/Lang/elements/receiver.txt
checked: c8d15ec5
---

# ![](../images/es/add/receiver.png){ .add-icon } RECEIVER

<div class="element-top" markdown>
![The RECEIVER](../images/es/elements/receiver.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/receiver-osc.webp){ .window-part }](../images/es/elements/receiver-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/receiver-misc.webp){ .window-part }](../images/es/elements/receiver-misc.webp)
</div>

Una pantalla para lo que tus programas devuelven: el nombre de una cue, un nivel, un reloj. No envía nada.

## Cómo escucha

Escucha en el **PUERTO DE RECEPCIÓN** de [⚙️ OSC](../settings/osc.md#port-and-root-path), mientras ENVIAR OSC está
activado.

| Ajuste | Muestra |
| --- | --- |
| **MOSTRAR TODO LO QUE LLEGA** · desactivado | el último mensaje que llegó a su propia dirección: la RUTA RAÍZ y su nombre, o su **FORZAR DIRECCIÓN**, exactamente como se escribió |
| **MOSTRAR TODO LO QUE LLEGA** · activado | cada mensaje que llega, sea cual sea su dirección, uno por línea, el más reciente abajo. **Activado en un RECEIVER nuevo.** |

**LO QUE SALE** dice lo que escucha: *escucha /easyOSC/RECEIVER en el puerto 9000, mientras ENVIAR OSC esté activado*.

Para ver los mensajes en otro elemento, un fader que se mueve cuando el programa lo mueve, usa su
**RECIBIR FEEDBACK OSC**.
