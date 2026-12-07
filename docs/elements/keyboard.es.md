---
sources:
  - easyOSC/Controls/KeyboardElementView.cs
  - easyOSC/Lang/elements/keyboard.txt
checked: c8d15ec5
---

# ![](../images/es/add/keyboard.png){ .add-icon } TECLADO

<div class="element-top" markdown>
![The KEYBOARD](../images/es/elements/keyboard.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/keyboard-osc.webp){ .window-part }](../images/es/elements/keyboard-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/keyboard-misc.webp){ .window-part }](../images/es/elements/keyboard-misc.webp)
</div>

Un teclado en el [layout](../layouts/edit.md): escribe en una computadora por Bluetooth, o envía cada tecla como OSC.

## Tocarlo

Toca sus teclas como en cualquier teclado.

## Lo que envía

=== "OSC"

    Cada tecla envía `1` cuando baja y `0` cuando sube. **MENSAJE** elige cómo:

    | MENSAJE | La tecla A envía |
    | --- | --- |
    | **UNA DIRECCIÓN POR TECLA** | `/NAME/a 1`: la tecla en la dirección; los símbolos llevan nombre, `/NAME/SLASH` |
    | **UNA DIRECCIÓN, TECLA COMO VALOR** | `/NAME/Key "a" 1`: una sola dirección, la tecla como valor |

=== "BLUETOOTH"

    Activado: las teclas escriben en la computadora por **BLUETOOTH**, con la distribución de teclado ajustada en ⚙️. Las
    teclas grises y un contorno azul lo indican. Sin OSC mientras está activado.

Para Bluetooth, primero se vincula el teléfono con la computadora como teclado: consulta
[⚙️ **BLUETOOTH**](../settings/bluetooth.md).
