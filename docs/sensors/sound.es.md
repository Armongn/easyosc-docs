---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-sound.png){ .add-icon } SONIDO

![Its settings in the EDIT window](../images/es/sensors/sound.webp){ .phone-shot }

*una banda de frecuencias, dB*

El micrófono escucha la sala. **FILTRO** conserva una parte del sonido, **LECTURA** indica qué se mide en ella, y eso
mueve el elemento. No se graba nada; solo escucha mientras la app está en pantalla.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**, o un
[TRIGGER](../elements/trigger.md) o un [TOGGLE](../elements/toggle.md).

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido SONIDO:

| Ajuste | Lo que hace |
| --- | --- |
| **ESPECTRO** | el sonido, en vivo: arrastra las líneas para fijar la banda |
| **FILTRO** | LOW-PASS (todo lo que está por debajo de CUTOFF), HIGH-PASS (todo lo de arriba), BELL (centrado entre DESDE y HASTA), NOTCH (todo excepto de DESDE a HASTA: la música sin la voz, por ejemplo), BAND (entre DESDE y HASTA, bordes nítidos) |
| **BANDA DE FRECUENCIAS** · DESDE, HASTA | la banda que conserva el filtro |
| **LECTURA** · NIVEL | el punto más fuerte del sonido filtrado, en dB |
| **LECTURA** · PROMEDIO | la energía global del sonido filtrado, en dB: más estable que NIVEL |
| **LECTURA** · HIT | una subida repentina por encima del UMBRAL, un bombo, un aplauso: el elemento salta a 100 % y vuelve a bajar con SUAVIZADO BAJADA. Un TRIGGER se presiona en cada golpe, un TOGGLE cambia de estado. |
| **LECTURA** · PITCH | dónde está la frecuencia más fuerte entre los bordes de la banda: 0 % en el borde grave, 100 % en el agudo |
| **UMBRAL** | por debajo, el elemento queda en 0 %: el ruido de la sala queda fuera |
| **TECHO** | el nivel que da 100 % |
| **SUAVIZADO SUBIDA**, **SUAVIZADO BAJADA** | qué tan lento sube y vuelve a bajar. 0 %: al instante; 30 % de bajada sostiene un bombo un momento. |
| **HOLD-OFF** | en un botón: después de cada cambio, el sonido se ignora este tiempo, para que un nivel que ronda el UMBRAL no lo haga parpadear |

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
