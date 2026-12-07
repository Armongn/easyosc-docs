---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-heading.png){ .add-icon } RUMBO

![Its settings in the EDIT window](../images/es/sensors/heading.webp){ .phone-shot }

*giro desde el punto 0*

El giroscopio: cuánto ha girado el teléfono desde el punto 0. Sin norte y sin problemas cerca del metal, pero con una
deriva lenta: el punto 0 lo reinicia.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido RUMBO:

| Ajuste | Lo que hace |
| --- | --- |
| **POINT 0** | **FIJADO**: SET HERE toma la lectura actual como punto 0; luego ajústala a mano.<br>**AL ACTIVAR**: el punto 0 se toma cada vez que el elemento se activa, con su interruptor de sensor o los [SENSORES](../elements/sensors.md) de la pestaña.<br>**NINGUNO**: la lectura se usa tal como llega. |

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
