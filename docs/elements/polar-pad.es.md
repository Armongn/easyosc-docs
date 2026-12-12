---
sources:
  - easyOSC/Controls/RadarPadView.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/es/add/polar-pad.png){ .add-icon } POLAR PAD

<div class="element-top" markdown>
![The POLAR PAD](../images/es/elements/polar-pad.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/polar-pad-osc.webp){ .window-part }](../images/es/elements/polar-pad-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/polar-pad-misc.webp){ .window-part }](../images/es/elements/polar-pad-misc.webp)
</div>

Un pad redondo con dos valores: un **ángulo** alrededor de su centro y una **distancia** desde él. Un sonido que gira
alrededor del público, la dirección y la intensidad de una luz.

## Tocarlo

Tócalo en cualquier lugar: el punto salta bajo tu dedo y lo sigue. Su ángulo y su distancia se escriben en su esquina
superior derecha. Se queda redondo, sea cual sea la forma de su recuadro.

## Lo que envía

El ángulo y la distancia en **un solo mensaje**, dos floats de 0 a 1 de forma predeterminada:

| Valor | 0 | 1 |
| --- | --- | --- |
| **ángulo** | a las 12, creciendo en sentido horario | de vuelta a las 12: da la vuelta |
| **distancia** | el centro exacto | el anillo exterior |

Cada uno tiene su propio VALOR, en las formas de un fader: consulta
[Los mensajes OSC](../osc/messages.md#the-values-form).

## Sus ajustes en EDIT

Los ajustes de un [X/Y PAD](xy-pad.md), para el ángulo y la distancia: **MIN ÁNGULO**, **MAX ÁNGULO** y **ÁNGULO PREDETERMINADO** (de
0 a 360), **MIN DIST.**, **MAX DIST.** y **DIST. PREDETERMINADO** (de 0 a 100), y un sensor para los dos o uno para cada uno. Su lugar de reposo es el centro: con
**REGRESO AL SOLTAR**, regresa ahí. **LO QUE SALE** muestra un ejemplo, no un ajuste: *la pantalla muestra 90° a una
distancia de 0.5*, a partir de **PREVIEW ÁNGULO** y **PREVIEW DIST.**

## DMX, MIDI y sensores

| | |
| --- | --- |
| **DMX** | dos canales, el ángulo y luego la distancia (cuatro en [**16 BITS**](../glossary.md#16-bit)): consulta [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | dos CC a través de [easyOSCNode](../glossary.md#easyoscnode): el ángulo en su número, la distancia en el siguiente |
| **SENSORES** | la inclinación del teléfono puede mover el punto, como en un X/Y PAD. Su interruptor SENSOR ON / OFF está debajo del dial. |
