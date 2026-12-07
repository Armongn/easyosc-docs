---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-gyroscope-z.png){ .add-icon } GIROSCOPIO Z

![Its settings in the EDIT window](../images/es/sensors/gyroscope-z.webp){ .phone-shot }

*velocidad de roll*

La VELOCIDAD del giroscopio: se mueve mientras giras el teléfono (como un volante) y luego regresa al centro.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido GIROSCOPIO Z:

| Ajuste | Lo que hace |
| --- | --- |
| **POINT 0** | **FIJADO**: SET HERE toma la lectura actual como punto 0; luego ajústala a mano.<br>**AL ACTIVAR**: el punto 0 se toma cada vez que el elemento se activa, con su interruptor de sensor o los [SENSORES](../elements/sensors.md) de la pestaña.<br>**NINGUNO**: la lectura se usa tal como llega. |

Sus lecturas se suavizan con ⚙️ **SUAVIZAR EL GIROSCOPIO**: 0 = lecturas en bruto, 100 = un promedio lento y fuerte que
elimina el temblor de la mano.

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
