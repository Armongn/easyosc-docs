---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Lang/windows/edit.txt
checked: c0ee6cf3
---

# ![](../images/en/add/sensors.png){ .add-icon } SENSORES

<div class="element-top" markdown>
![The SENSORS switch](../images/es/elements/sensors.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/sensors-osc.webp){ .window-part }](../images/es/elements/sensors-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/sensors-misc.webp){ .window-part }](../images/es/elements/sensors-misc.webp)
</div>

Un solo interruptor para toda la pestaña: activa todos los elementos de la pestaña que mueve un sensor, y los desactiva.
Uno por pestaña.

Cada sensor, lo que lee y sus ajustes: consulta [Sensores](../sensors/index.md).

## Tocarlo

Tócalo: activado, los sensores del teléfono mueven los elementos asignados a ellos; desactivado, se detienen y los
dedos los vuelven a controlar. **PREDETERMINADO**, en su ventana: encendido o apagado en reposo, y adonde lo devuelve
[RESET](reset.md).

## Con los interruptores propios de los elementos

Un elemento asignado a un sensor puede llevar su propio interruptor **SENSOR ON / OFF** (**AGREGAR UN INTERRUPTOR DE
SENSOR A ESTE CONTROL**, en su ventana). Sin él, su sensor siempre está activo, o lo activa el interruptor SENSORES de la
pestaña cuando la pestaña tiene uno.

Cómo asignar un sensor a un elemento: [el tutorial de la brújula](../tutorials/wheel-on-compass.md).

!!! note "En la edición básica"
    Este interruptor necesita easyOSC Pro: el + AGREGAR de la edición básica no lo tiene. Los sensores que tiene en tus elementos:
    [Sensores](../sensors/index.md).
