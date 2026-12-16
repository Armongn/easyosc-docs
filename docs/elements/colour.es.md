---
sources:
  - easyOSC/Controls/ColourPadView.cs
  - easyOSC/Lang/elements/colour.txt
  - easyOSC/Lang/windows/arguments.txt
checked: 87affaa8
---

# ![](../images/en/add/colour.png){ .add-icon } COLOUR

<div class="element-top" markdown>
![The COLOUR](../images/es/elements/colour.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/colour-osc.webp){ .window-part }](../images/es/elements/colour-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/colour-misc.webp){ .window-part }](../images/es/elements/colour-misc.webp)
</div>

Un [selector de color](../layouts/colour-picker.md) para una luz o un programa: un cuadro para el matiz y una franja para
el tono. Tú eliges un color; envía rojo, verde y azul, y blanco en RGBW.

## Tocarlo

- **CUADRADO**: la **franja** a su derecha, el tono, del rojo dando la vuelta hasta el rojo otra vez; el **cuadro**, qué tan
  intenso es el color (a lo ancho) y qué tan brillante (de arriba abajo);
- **TONOS**: el tono de izquierda a derecha, el blanco abajo; el brillo en la barra de arriba;
- **FADERS**: un fader por canal.

Un dedo conserva la parte en la que empezó: salirse del cuadro hacia la franja no cambia el tono.

## Lo que envía

Rojo, verde y azul en **un solo mensaje**, tres floats de 0 a 1 de forma predeterminada: `/easyOSC/COLOUR 1.0 0.5 0.0`.
Cada canal tiene su propio VALOR: un float de 0 a 1, un nivel DMX (0 - 255) o un porcentaje. También se puede un mensaje
por canal: consulta [Los mensajes OSC](../osc/messages.md#the-values-form).

## Su sección COLOR en EDIT { #its-colour-section-in-edit }

Encima de OSC:

| Ajuste | Lo que hace |
| --- | --- |
| **SUPERFICIE** | **CUADRADO**, **TONOS** o **FADERS** |
| **CANALES** | **RGB**, o **RGBW**: el blanco es el cuarto valor del mensaje |
| **BLANCO** (RGBW) | **PURO**: el blanco ocupa el lugar del rojo, el verde y el azul de los que está hecho. **RAW**: se les suma cerca del blanco. **APARTE**: un deslizador propio ajusta solo el blanco |
| **ORDEN** | RGB, RBG, GRB, GBR, BRG o BGR, W antes o después: para OSC y DMX, como los lee el foco |

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **PREDETERMINADO** | el color con el que empieza, y al que lo regresa [RESET](reset.md). Vacío significa blanco. |
| **RECIBIR FEEDBACK OSC** | lo que regresa a su dirección fija el color, nunca se reenvía |

## DMX y sensores

| | |
| --- | --- |
| **DMX** | tres canales desde su CANAL (cuatro en RGBW), en su **ORDEN** (su sección COLOR): debe coincidir con el aparato, o el rojo y el azul se intercambian. Consulta [⚙️ DMX](../settings/dmx.md). |
| **SENSORES** | **ASIGNAR AL MOVIMIENTO DEL TELÉFONO**.<br>**EJE · TODOS**: una sola fuente mueve R, G y B juntos;<br>**SEPARADOS**: cada uno su propio sensor. Su banda con el nombre es su interruptor SENSOR ON / OFF. |
