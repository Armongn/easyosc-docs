---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-accelerometer-z.png){ .add-icon } ACELERÓMETRO Z

![Its settings in the EDIT window](../images/es/sensors/accelerometer-z.webp){ .phone-shot }

*pantalla arriba / abajo*

Pon el teléfono con la pantalla hacia arriba y luego voltéalo. Mantiene su posición.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido ACELERÓMETRO Z:

| Ajuste | Lo que hace |
| --- | --- |
| **POINT 0** | **FIJADO**: SET HERE toma la lectura actual como punto 0; luego ajústala a mano.<br>**AL ACTIVAR**: el punto 0 se toma cada vez que el elemento se activa, con su interruptor de sensor o los [SENSORES](../elements/sensors.md) de la pestaña.<br>**NINGUNO**: la lectura se usa tal como llega. |

Sus lecturas se suavizan con ⚙️ **SUAVIZAR EL ACELERÓMETRO**: 0 = lecturas en bruto, 100 = un promedio lento y fuerte
que elimina el temblor de la mano.

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
