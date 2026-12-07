---
sources:
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Lang/windows/arguments.txt
checked: 3725c96f
---

# ![](../images/es/add/fader.png){ .add-icon } Un fader que envía tres argumentos

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

Un fader, un mensaje: un **entero de 0 a 360**, la misma posición como **float de 0 a 1**, y **TRUE** con cada mensaje.

`/easyOSC/ANGLE 180 0.5 T`

## Pasos

1. Abre **MI LAYOUT** y toca **EDIT**.
2. Toca **+ AGREGAR…** y luego [**FADER**](../elements/fader.md).

    ![](../images/es/tutorials/fader-three-arguments-1.webp){ .phone-shot .below }
3. Haz doble clic en el fader para abrir su ventana.
4. **NOMBRE**: escribe `ANGLE`. La dirección se vuelve `/easyOSC/ANGLE`.
5. **MIN** `0`, **MAX** `360`.

    ![](../images/es/tutorials/fader-three-arguments-2.webp){ .phone-shot .below }
6. En **LO QUE SALE**, toca el **VALOR** y elige **INTEGER · MIN - MAX**: el fader envía de 0 a 360.
7. Toca **+ ARGUMENTO** y luego **VALOR**: un segundo VALOR viene después del primero. Déjalo en
   **0 - 1 · NORMALISED**.
8. Toca **+ ARGUMENTO** y luego **TRUE (T)**.

    ![](../images/es/tutorials/fader-three-arguments-3.webp){ .phone-shot .below }
9. Toca **ACTUALIZAR** y luego **EDIT** para salir del modo de edición.

Mueve el fader: a la mitad envía `/easyOSC/ANGLE 180 0.5 T`, arriba `/easyOSC/ANGLE 360 1.0 T`.

![](../images/es/tutorials/fader-three-arguments-4.webp){ .phone-shot .below }

Un argumento fijo en un fader sale con cada mensaje. En un botón indica cuándo sale: consulta
[Cuándo sale un mensaje](../osc/messages.md#when-a-message-goes).
