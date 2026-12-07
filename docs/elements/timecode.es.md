---
sources:
  - easyOSC/Controls/TimecodeView.cs
  - easyOSC/Lang/elements/timecode.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/es/add/timecode.png){ .add-icon } TIMECODE

<div class="element-top" markdown>
![The TIMECODE](../images/es/elements/timecode.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/timecode-osc.webp){ .window-part }](../images/es/elements/timecode-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/timecode-misc.webp){ .window-part }](../images/es/elements/timecode-misc.webp)
</div>

Un reloj en horas, minutos, segundos y cuadros, a 24, 25 o 30 cuadros por segundo: la línea de tiempo de un show, la
posición de un video. Cuenta a partir del propio reloj del teléfono, así que no se desfasa.

## Tocarlo

| Gesto | Hace |
| --- | --- |
| un toque | lo inicia o lo pone en pausa |
| mantener presionado | lo regresa a su PREDETERMINADO, con **MANTENER PARA RESET** |
| arrastrar de lado | adelantar o retroceder, con **DESLIZAR PARA ADELANTAR / RETROCEDER** |

A partir de tres celdas de alto, también muestra los botones **PLAY / PAUSE** y [**RESET**](reset.md); los gestos siguen
funcionando.

## Lo que envía

En cada cuadro mientras corre, las partes del tiempo que eliges en **LO QUE SALE**:

| Parte | Tipo OSC |
| --- | --- |
| **MARCA DE TIEMPO**, `"01:23:45:12"` | string |
| **SEGUNDOS TOTALES** | float |
| **HORAS**, **MINUTOS**, **SEGUNDOS**, **CUADROS** | integer |

Consulta [Los mensajes OSC](../osc/messages.md#the-values-form).

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **CADENCIA** | 24, 25 o 30 cuadros por segundo |
| **PREDETERMINADO** | donde empieza el reloj y adonde lo regresa RESET. `1.2.3.4` es 1 h 2 min 3 s 4 cuadros; `1...` una hora, `1..` un minuto, `1.` un segundo, `1` un cuadro. |
| **DESLIZAR PARA ADELANTAR / RETROCEDER** | segundos de avance por cada celda arrastrada de lado. 0 desactiva el gesto. |
| **MANTENER PARA RESET** | mantener presionado el reloj lo regresa a su PREDETERMINADO |
| **PAUSAR LOS DEMÁS TIMECODES** | al reproducirse, pone en pausa todos los demás timecodes que corren, en todas las pestañas: conservan su tiempo y no vuelven a arrancar solos |
| **Difundir como timecode [Art-Net](../glossary.md#art-net)** | el tiempo también sale como timecode Art-Net, a su cadencia |
| **Mantener activa la señal Art-Net cuando el timecode está en pausa** | en pausa, sigue diciendo su tiempo, para que un receptor no lo pierda |
| **Enviar como timecode [MIDI](../glossary.md#midi)** | el tiempo también sale como timecode MIDI, a través de [easyOSCNode](../glossary.md#easyoscnode) |
| **Adelanto del timecode MIDI** | cuántos cuadros por delante del reloj va el timecode MIDI |

## Sensores

Asignado al **reloj del teléfono**, muestra la hora del día: PLAY y PAUSE entonces inician y detienen el envío.
