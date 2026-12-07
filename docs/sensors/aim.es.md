---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-aim.png){ .add-icon } APUNTAR

![Its settings in the EDIT window](../images/es/sensors/aim.webp){ .phone-shot }

*pan y tilt*

El giroscopio, los dos ejes: pan a izquierda y derecha, tilt arriba y abajo. SE QUEDA donde te detienes en lugar de
volver. Deriva lentamente; el punto 0 lo vuelve a centrar.

Un sensor **2D**, para los elementos en dos dimensiones: **mueve** un [X/Y PAD](../elements/xy-pad.md) o un
[POLAR PAD](../elements/polar-pad.md) (**ASIGNAR AL MOVIMIENTO DEL TELÉFONO**).

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido APUNTAR:

| Ajuste | Lo que hace |
| --- | --- |
| **POINT 0** | **FIJADO**: SET HERE toma la lectura actual como punto 0; luego ajústala a mano.<br>**AL ACTIVAR**: el punto 0 se toma cada vez que el elemento se activa, con su interruptor de sensor o los [SENSORES](../elements/sensors.md) de la pestaña.<br>**NINGUNO**: la lectura se usa tal como llega. |

Sus lecturas se suavizan con ⚙️ **SUAVIZAR EL GIROSCOPIO**: 0 = lecturas en bruto, 100 = un promedio lento y fuerte que
elimina el temblor de la mano.

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
