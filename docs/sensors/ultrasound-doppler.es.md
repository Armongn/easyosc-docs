---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-ultrasound-doppler.png){ .add-icon } DOPPLER ULTRASÓNICO

![Its settings in the EDIT window](../images/es/sensors/ultrasound-doppler.webp){ .phone-shot }

*velocidad de la mano*

La bocina emite un tono continuo que el oído no escucha, y el micrófono lo escucha rebotar en tu mano: más agudo cuando
la mano se acerca, más grave cuando se aleja. Mide la mano EN MOVIMIENTO, no dónde está. Puede no funcionar en todos los
teléfonos.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido DOPPLER ULTRASÓNICO:

| Ajuste | Lo que hace |
| --- | --- |
| **MÉTODO** · VELOCIDAD | la velocidad de la mano: 50 % quieta, sube al acercarse, baja al alejarse, VELOCIDAD MAX en los extremos; regresa al 50 % cuando la mano se detiene |
| **MÉTODO** · POSICIÓN | la velocidad acumulada, desde el 50 % al activarse: acercarse la sube, alejarse la baja, ALCANCE en los extremos. Deriva: RETORNO la regresa al 50 %. |
| **FRECUENCIA** | el tono. 19-20 kHz es inaudible para la mayoría de la gente. Si el nivel del tono se queda cerca de -90 dB, este teléfono lo filtra: prueba más bajo, 18 kHz (algunas personas lo escucharán). |
| **VOLUMEN** | más fuerte, un rebote más fuerte en la mano. Empieza alto y luego bájalo hasta que las lecturas empeoren. |
| **SENSIBILIDAD** | qué tan débil puede ser un rebote para seguir contando. No se mueve nada con la mano en movimiento: súbela. Se mueve sin mano: bájala. |
| **GATE** | cuánto debe destacar un movimiento sobre el ruido de la sala. Se mueve solo: súbelo. No capta los gestos lentos: bájalo. |
| **SUAVIZADO** | lecturas más estables, un poco más tarde |
| **VELOCIDAD MAX** | la velocidad de la mano en los extremos del elemento: unos 30 cm/s para gestos lentos, 100 para gestos rápidos |
| **ALCANCE** | POSICIÓN: cuánto recorre la mano del 50 % a un extremo |
| **RETORNO** | POSICIÓN: qué parte del camino de regreso al 50 % recorre cada segundo que la mano está quieta. 0 % muestra la deriva tal cual. |

El tono suena al volumen multimedia: en 0, no sale nada y el elemento no se mueve.

En BETA.

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
