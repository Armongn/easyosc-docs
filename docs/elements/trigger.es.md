---
sources:
  - easyOSC/Controls/PadButton.cs
  - easyOSC/Models/ControlKinds.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/windows/arguments.txt
checked: c8d15ec5
---

# ![](../images/en/add/trigger.png){ .add-icon } TRIGGER

<div class="element-top" markdown>
![The TRIGGER](../images/es/elements/trigger.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/trigger-osc.webp){ .window-part }](../images/es/elements/trigger-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/trigger-misc.webp){ .window-part }](../images/es/elements/trigger-misc.webp)
</div>

Un botón que envía cuando lo presionas y otra vez cuando lo sueltas: un GO, una cue, un flash. Un trigger siempre tiene
borde, así nunca se parece a un [TOGGLE](toggle.md).

## Tocarlo

Presiónalo: se enciende mientras tu dedo está encima. Suéltalo: se apaga.

## Lo que envía

De forma predeterminada, `1.0` al presionar y `0.0` al soltar, en su [dirección](../osc/messages.md#the-address).
**LO QUE SALE** muestra ambos: *PRESIONAR `/easyOSC/TRIGGER ,f 1.0`, SOLTAR `/easyOSC/TRIGGER ,f 0.0`*.

Con su VALOR enviado como **INTEGER** o **FLOAT** ([sus formas](../osc/messages.md#the-values-form)), dos casillas más:

| Ajuste | Se envía |
| --- | --- |
| **MAX · AL PRESIONAR** | el valor enviado al presionar |
| **MIN · AL SOLTAR** | el valor enviado al soltar |

Un argumento fijo agregado con **+ ARGUMENTO** lleva su propio **PRESIONAR**, **SOLTAR** o **AMBOS**: tócalo para decir
cuándo sale. El VALOR sale en ambos. Si eliges solo presionar o solo soltar, LO QUE SALE lo dice: *Se envía solo al
presionar - nada al soltar*.

**+ MENSAJE** agrega un segundo mensaje, enviado en los mismos momentos. A partir del segundo, cada mensaje tiene su
**SUFIJO**, agregado al final de la dirección (`/easyOSC/TRIGGER/led`); vacío, sale hacia la misma dirección. Un mensaje
nuevo empieza con los argumentos de un TRIGGER nuevo; ✕ lo quita.

## Soltar suavemente: LIBERACIÓN { #release }

En **AJUSTES VARIOS**, **LIBERACIÓN**: al soltarlo, su VALOR baja de MAX a MIN en este tiempo (hasta 10 s), según la
**CURVA**, en OSC y DMX; 0 = al instante. Una nueva pulsación sube al instante; la nota MIDI se detiene al soltar. No en un
TRIGGER que hace una acción de la app (RESET, [NAVEGACIÓN](navigation.md), [MEMORIA](memory.md)).

## DMX, MIDI y sensores

| | |
| --- | --- |
| **DMX** | un canal (dos en [**16 BITS**](../glossary.md#16-bit)): consulta [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | una NOTE a través de [easyOSCNode](../glossary.md#easyoscnode): on al presionar, off al soltar |
| **SENSORES** | **ASIGNAR A UN SENSOR**: un sensor puede activarlo |
| **RECIBIR FEEDBACK OSC** | un mensaje que regresa a su dirección lo hace destellar, nunca se reenvía. Con **VALOR QUE LO ENCIENDE** (llenado, al marcarlo, con lo que envía al presionarlo (o **APRENDER** a su lado: toca un mensaje que llegó, su primer argumento lo llena)), ese valor lo enciende y cualquier otro lo apaga; **MOSTRAR EL TEXTO RECIBIDO** escribe el último texto bajo su nombre |

## Varios a la vez

**+ AGREGAR… › CUADRÍCULA DE CONTROLES… › TRIGGER** pone una cuadrícula de ellos en la pestaña, hasta 12 × 12, cada uno
con su propio número.
