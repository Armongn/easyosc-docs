---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-light.png){ .add-icon } LUZ

![Its settings in the EDIT window](../images/es/sensors/light.webp){ .phone-shot }

*lux*

El sensor de luz frontal, en lux, entre MIN y MAX. Su curva es LOG de forma predeterminada, como el ojo ve la luz.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegida LUZ:

| Ajuste | Lo que hace |
| --- | --- |
| **MIN**, **MAX** | la luz, en lux, que da 0 % y 100 % |
| **POINT 0** | **FIJADO**: SET HERE toma la lectura actual como MAX (100 %), así el rango se ajusta a la sala; luego el valor se puede escribir a mano.<br>**AL ACTIVAR**: la lectura en el momento en que el elemento se activa se vuelve MAX. |
| la curva | LOG de forma predeterminada; tócala para cambiar su forma |

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
