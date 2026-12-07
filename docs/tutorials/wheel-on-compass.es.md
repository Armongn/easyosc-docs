---
sources:
  - easyOSC/Lang/windows/sensors.txt
  - easyOSC/Services/SensorService.cs
checked: 3725c96f
---

# ![](../images/es/sensors/icon-compass.png){ .add-icon } Asignar un sensor a un elemento (una brújula en la rueda)

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

Una [**RUEDA**](../elements/wheel.md) que gira con el propio teléfono: apunta hacia donde apunta el teléfono, en sentido
horario desde el norte magnético, de 0 a 360°.

## Pasos

1. Abre **MI LAYOUT** y toca **EDIT**.
2. Toca **+ AGREGAR…** y luego **RUEDA**.
3. Haz doble clic en la rueda para abrir su ventana.
4. **NOMBRE**: escribe `HEADING`.
5. En **SENSORES**, toca **ASIGNAR A UN EJE DE SENSOR** y elige [**BRÚJULA**](../sensors/compass.md).

    ![](../images/es/tutorials/wheel-on-compass-1.webp){ .phone-shot .below }
6. Toca **ACTUALIZAR** y luego **EDIT** para salir del modo de edición.

    ![](../images/es/tutorials/wheel-on-compass-2.webp){ .phone-shot .below }

Gira sobre ti mismo con el teléfono plano: la rueda lo sigue, y envía su valor a `/easyOSC/HEADING` mientras se mueve.

![](../images/es/tutorials/wheel-on-compass-3.webp){ .phone-shot .below }

!!! tip "Una lectura estable"
    La brújula lee el campo magnético de la Tierra: las bocinas y las estructuras de acero pueden desviarla, y el norte
    magnético está de unos pocos grados a más de 20° del norte geográfico, según el lugar donde estés.

## Activarlo y desactivarlo

Sin un interruptor, el sensor siempre está activo. Para iniciarlo y detenerlo en el escenario, puedes:

- marcar **AGREGAR UN INTERRUPTOR DE SENSOR A ESTE CONTROL** en la ventana de la rueda: aparece un interruptor en la
  rueda;
- o agregar un elemento **SENSORES** a la pestaña: un solo interruptor para todos los sensores de la pestaña.

!!! note "En la edición básica"
    Los sensores de la edición básica mueven las pestañas integradas (su GIROSCOPIO y su ACELERÓMETRO). Un sensor en cualquier
    elemento propio es de easyOSC Pro.

Siguiente: [enviarlo en OSC y en DMX](osc-and-dmx.md).

## Tutorial en video { #video-tutorial }

Todo el tutorial en el teléfono: cada paso escrito abajo, un círculo ámbar donde toca el dedo.

<video class="tutorial-video" controls loop muted playsinline preload="metadata" src="../../../videos/en/wheel-on-compass.mp4"></video>
