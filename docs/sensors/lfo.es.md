---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-lfo.png){ .add-icon } LFO

![Its settings in the EDIT window](../images/es/sensors/lfo.webp){ .phone-shot }

*enlace a un LFO*

Un elemento [LFO](../elements/lfo.md) de la pestaña lo controla: sus pulsos, en una curva propia, la del LFO copiada al
enlazarlo. Se mueve mientras ese LFO corre y se queda donde está cuando se detiene.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido LFO:

| Ajuste | Lo que hace |
| --- | --- |
| **VINCULADO A** | el LFO de la pestaña que sigue |
| **LIKE SOURCE LFO** | activado: su curva es la del LFO; cambia la curva de ese LFO y todos los elementos que la comparten la siguen. Toca su curva aquí y pasa a ser propia. |
| **OFFSET** | dónde corre en su pulso respecto al LFO: 25 % más es un cuarto de ciclo de retraso. Cuatro elementos separados por un cuarto hacen una persecución. |

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
