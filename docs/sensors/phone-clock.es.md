---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-phone-clock.png){ .add-icon } RELOJ DEL TELÉFONO

![Its settings in the EDIT window](../images/es/sensors/phone-clock.webp){ .phone-shot }

*hora del día*

El reloj del teléfono: la hora del día, en la zona horaria del teléfono, a la CADENCIA del reloj, desplazada por OFFSET.
SENSOR ON: el reloj la muestra y PLAY la envía; OFF: el tiempo propio del reloj.

**Mueve** un [TIMECODE](../elements/timecode.md), y solo un TIMECODE.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido RELOJ DEL TELÉFONO:

| Ajuste | Lo que hace |
| --- | --- |
| **OFFSET** | se suma a la hora del teléfono: `-01:00:00:00` es una hora antes. Vacío: la propia hora del teléfono. |

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
