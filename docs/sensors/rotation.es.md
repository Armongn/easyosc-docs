---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-rotation.png){ .add-icon } ROTACIÓN

![Its settings in the EDIT window](../images/es/sensors/rotation.webp){ .phone-shot }

*tilt · pan · roll*

El acelerómetro y el giroscopio juntos: los giros del teléfono, tilt sobre X (rojo), pan sobre Y (verde), roll sobre Z
(azul); la bola gira con el teléfono. SE QUEDA donde te detienes. Sin norte: una deriva lenta alrededor de la vertical,
que el punto 0 vuelve a centrar.

Un sensor **3D**, para los elementos en tres dimensiones: **mueve** una [SPHERE](../elements/sphere.md) o un
[COLOUR](../elements/colour.md), su R, su G y su B (**ASIGNAR AL MOVIMIENTO DEL TELÉFONO**).

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegida ROTACIÓN:

| Ajuste | Lo que hace |
| --- | --- |
| **POINT 0** | **FIJADO**: SET HERE toma la lectura actual como punto 0; luego ajústala a mano.<br>**AL ACTIVAR**: el punto 0 se toma cada vez que el elemento se activa, con su interruptor de sensor o los [SENSORES](../elements/sensors.md) de la pestaña.<br>**NINGUNO**: la lectura se usa tal como llega. |
| **INVERTIR** | gira un eje en el otro sentido: lo que muestra y envía la esfera |

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
