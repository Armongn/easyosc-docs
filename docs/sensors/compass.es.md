---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-compass.png){ .add-icon } BRÚJULA

![Its settings in the EDIT window](../images/es/sensors/compass.webp){ .phone-shot }

*norte, 0-360°*

El magnetómetro: hacia dónde apunta el teléfono, en sentido horario desde el norte magnético. El norte magnético está de
unos pocos grados a más de 20° del norte geográfico, según el lugar donde estés; las bocinas y las estructuras de acero
pueden desviarlo.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegida BRÚJULA:

| Ajuste | Lo que hace |
| --- | --- |
| **POINT 0** | **FIJADO**: SET HERE toma la lectura actual como punto 0; luego ajústala a mano.<br>**AL ACTIVAR**: el punto 0 se toma cada vez que el elemento se activa, con su interruptor de sensor o los [SENSORES](../elements/sensors.md) de la pestaña.<br>**NINGUNO**: la lectura se usa tal como llega. |
| **MANTENER EL RUMBO AL NORTE** | activado: la aguja se queda en el norte mientras el teléfono gira, como la aguja de una brújula, y lo que sale la sigue. Desactivado: la rueda indica hacia dónde apunta el teléfono, desde el POINT 0. |
| **OFFSET** | con MANTENER EL RUMBO AL NORTE: de -180 a +180°, en sentido horario desde el norte. 90 apunta la aguja al este. |

Paso a paso: [Asignar un sensor a un elemento (una brújula en la rueda)](../tutorials/wheel-on-compass.md).

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
