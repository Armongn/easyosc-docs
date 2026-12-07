---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/es/add/reset.png){ .add-icon } RESET

<div class="element-top" markdown>
![The RESET](../images/es/elements/reset.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/reset-osc.webp){ .window-part }](../images/es/elements/reset-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/reset-misc.webp){ .window-part }](../images/es/elements/reset-misc.webp)
</div>

Un botón que regresa cada elemento de la pestaña a su valor predeterminado: los faders a su lugar, los toggles en reposo,
los relojes en su inicio. Uno por pestaña. No envía nada propio: los elementos que mueve envían mientras se mueven.

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **TRANSICIÓN DEL RESET** | cuánto tardan todos los elementos de la pestaña en regresar cuando se presiona: de 0 a 2000 ms, 0 = instantáneo |

## Lo que hace cada elemento con un RESET

En la ventana de cada elemento, **AJUSTES VARIOS**:

| Ajuste | Lo que hace |
| --- | --- |
| **EL BOTÓN RESET LO DEVUELVE A SU VALOR PREDETERMINADO** | activado: RESET lo regresa. Desactivado: RESET lo deja exactamente donde está. |
| **EL BOTÓN RESET DESACTIVA EL SENSOR** | activado: RESET apaga su sensor y luego lo regresa. Desactivado: RESET deja su sensor encendido. |
