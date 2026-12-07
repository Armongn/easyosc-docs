---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-feed.png){ .add-icon } FEED

![Its settings in the EDIT window](../images/es/sensors/feed.webp){ .phone-shot }

*enlace a un feed*

Un elemento [FEED](../elements/feed.md) de la pestaña lo controla, a través de su PRIMER VALOR: el primer número que lee
ese valor, en el MIN - MAX propio de este elemento. Se mueve cada vez que se lee el enlace, y se queda donde está mientras
tanto.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido FEED:

| Ajuste | Lo que hace |
| --- | --- |
| **VINCULADO A** | el FEED de la pestaña que sigue |

En BETA, como el FEED.

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
