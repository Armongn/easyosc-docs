---
sources:
  - easyOSC/Lang/elements/string.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/es/add/raw-text.png){ .add-icon } TEXTO

<div class="element-top" markdown>
![The RAW TEXT](../images/es/elements/raw-text.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/raw-text-osc.webp){ .window-part }](../images/es/elements/raw-text-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/raw-text-misc.webp){ .window-part }](../images/es/elements/raw-text-misc.webp)
</div>

Un botón que envía un texto que escribiste una vez: una línea de comando, el nombre de una cue. Como string OSC, o como
texto plano para una consola que escucha texto en su propio puerto. Su nombre predeterminado es **STRING**.

## Tocarlo

Tócalo: el texto sale.

## Lo que envía

El NOMBRE del botón es solo su etiqueta: nunca sale por la red.

=== "OSC (TEXTO desactivado)"

    | Ajuste | Lo que hace |
    | --- | --- |
    | **RUTA** | obligatoria: su propia dirección, sin tomar en cuenta la RUTA RAÍZ de ⚙️. Sin ella el botón no envía nada. |
    | **STRING A ENVIAR** | se envía exactamente como se escribió, como argumento string del mensaje |

=== "TEXTO, NO OSC"

    | Ajuste | Lo que hace |
    | --- | --- |
    | **TEXTO** | activado: bytes planos en su propio puerto, para una consola |
    | **COMANDO A ENVIAR** | se envía como texto plano en el puerto de abajo |
    | el puerto | vacío: el puerto OSC de la app |
    | **FIN DE LÍNEA** | CR+LF le va a la mayoría de los receptores de comandos: sin fin de línea, algunos esperan en lugar de actuar. **Ninguno** envía solo el texto. |

**LO QUE SALE** dice lo que va a salir: *texto plano al puerto 7000: GO 12*, o que no se enviará nada mientras falten el
texto o la ruta.
