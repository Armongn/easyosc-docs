---
sources:
  - easyOSC/Controls/WheelView.cs
  - easyOSC/Lang/elements/encoder.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/es/add/encoder.png){ .add-icon } CODIFICADOR

<div class="element-top" markdown>
![The ENCODER](../images/es/elements/encoder.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/encoder-osc.webp){ .window-part }](../images/es/elements/encoder-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/encoder-misc.webp){ .window-part }](../images/es/elements/encoder-misc.webp)
</div>

Un anillo sin fin que envía pasos, como el encoder de una consola de iluminación: el programa los suma.

## Tocarlo

Gira su anillo alrededor de su centro: cada **muesca** envía un paso, hacia arriba en sentido horario, hacia abajo al
volver. Nunca regresa solo: no tiene posición de inicio a la cual volver.

Con **ANILLO INTERIOR** activado, tiene dos anillos: el interior grueso, el exterior fino. Los dos envían los mismos
mensajes.

## Lo que envía

En cada muesca, de forma predeterminada, lo que giró: `+1` en sentido horario, `-1` al volver. El programa lo suma, como
con su propio encoder. Sus formas, **RELATIVO** (lo que giró la muesca) o **ABSOLUTO** (el valor alcanzado), como float,
entero o texto, están en [Los mensajes OSC](../osc/messages.md#the-values-form).

Un argumento fijo agregado con **+ ARGUMENTO** indica cuándo sale: **SIEMPRE**, **POSITIVO** (una muesca en sentido
horario), **NEGATIVO** (una muesca atrás) o **PASO** (con signo: `+5`, luego `-5` al volver). Si no, se envía como 0,
vacío o FALSE.

**LO QUE SALE** muestra, desde su PREDETERMINADO, su primera muesca en sentido horario (POSITIVO) y su primera muesca
atrás (NEGATIVO).

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **PASO** | se envía en cada muesca: +PASO en sentido horario, -PASO al volver (el del anillo interior, cuando tiene dos). El nivel DMX se mueve PASO %. |
| **MUESCAS POR VUELTA** | cuántas muescas envía una vuelta. 24: una cada 15°, como el encoder de una consola de iluminación. |
| **ANILLO INTERIOR** | un segundo anillo adentro: el interior grueso (PASO), el exterior fino (PASO FINO) |
| **PASO FINO** | el paso del anillo exterior mientras el anillo interior está activado: 0.1, diez veces más fino |
| **SUAVE** | solo valores ABSOLUTO: entre dos muescas se deslizan con el dedo, un flujo continuo en OSC. Los valores RELATIVO y el DMX se quedan en las muescas. |
| **EL NIVEL DMX DA LA VUELTA** | desactivado: su nivel DMX se detiene en 0 y en 100 %. Activado: pasado el 100 % sigue desde el 0 %, y al revés. |

## DMX

Un canal (dos en [**16 BITS**](../glossary.md#16-bit)): su nivel se mueve PASO % en cada muesca. Consulta
[⚙️ DMX](../settings/dmx.md).
