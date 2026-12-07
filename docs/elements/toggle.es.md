---
sources:
  - easyOSC/Controls/PadButton.cs
  - easyOSC/Views/EditControlPopup.Grid.cs
  - easyOSC/Lang/windows/edit.txt
  - easyOSC/Lang/elements/grid.txt
checked: c8d15ec5
---

# ![](../images/es/add/toggle.png){ .add-icon } TOGGLE

<div class="element-top" markdown>
![The TOGGLE](../images/es/elements/toggle.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/toggle-osc.webp){ .window-part }](../images/es/elements/toggle-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/toggle-misc.webp){ .window-part }](../images/es/elements/toggle-misc.webp)
</div>

Un interruptor: un toque lo enciende, el siguiente lo apaga. Un toggle no tiene borde en reposo, así nunca se parece a un
[TRIGGER](trigger.md).

## Tocarlo

Tócalo para encenderlo, tócalo otra vez para apagarlo.

## Lo que envía

**ON** cuando se enciende, **OFF** cuando se apaga: `1.0` y `0.0` de forma predeterminada. Sus otras formas, `1 / 0`,
`"true" / "false"`, `"on" / "off"`, los tipos OSC `T / F`, dos valores propios o nada, están en
[Los mensajes OSC](../osc/messages.md#the-values-form). Un argumento fijo agregado con **+ ARGUMENTO** lleva su propio
**ON**, **OFF** o **AMBOS**: tócalo para decir cuándo sale. Un VALOR cuya forma es **CUSTOM** muestra sus dos valores,
ON y OFF, en su propia casilla.

**+ MENSAJE** agrega un segundo mensaje, enviado en los mismos momentos. A partir del segundo, cada mensaje tiene su
**SUFIJO**, agregado al final de la dirección (`/easyOSC/TOGGLE/led`); vacío, sale hacia la misma dirección. Un mensaje
nuevo empieza con los argumentos de un TOGGLE nuevo; ✕ lo quita.

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **PREDETERMINADO** · ON / OFF | cómo está en reposo, y adonde lo regresa [RESET](reset.md). Un toggle siempre cambia de golpe: nunca hace transición. |
| **RECIBIR FEEDBACK OSC** | lo que regresa a su dirección lo enciende o lo apaga, nunca se reenvía. Con **VALOR QUE LO ENCIENDE** (llenado, al marcarlo, con lo que envía en ON (o **APRENDER** a su lado: toca un mensaje que llegó, su primer argumento lo llena)), ese valor lo enciende y cualquier otro lo apaga; **MOSTRAR EL TEXTO RECIBIDO** escribe el último texto bajo su nombre |

## DMX, MIDI y sensores

| | |
| --- | --- |
| **DMX** | un canal (dos en [**16 BITS**](../glossary.md#16-bit)): consulta [⚙️ DMX](../settings/dmx.md) |
| [**MIDI**](../glossary.md#midi) | una NOTE a través de [easyOSCNode](../glossary.md#easyoscnode): on cuando se enciende, off cuando se apaga |
| **SENSORES** | **ASIGNAR A UN SENSOR**: un sensor puede activarlo |

## TOGGLES EXCLUSIVOS { #exclusive-toggles }

**+ AGREGAR… › TOGGLES EXCLUSIVOS (uno a la vez)** pone una cuadrícula de toggles donde solo uno está encendido: una
escena, una cámara, un preset de color. Haz doble clic en ella en EDIT: su ventana configura **TODA LA CUADRÍCULA**, o un
solo botón (tócalo en **MATRIZ**).

| Ajuste | Lo que hace |
| --- | --- |
| **NOMBRE · PREFIJO** | el nombre de los botones: el prefijo y luego el número de cada botón. **ninguno**: los botones solo van numerados. |
| **CADA BOTÓN ES** · UN MENSAJE | cada botón envía a su propia dirección, a partir de su nombre |
| **CADA BOTÓN ES** · UN ARGUMENTO | todos los botones envían a una sola dirección, con su número primero |
| **TODOS LOS BOTONES PUEDEN ESTAR APAGADOS** | desactivado: un botón siempre está encendido, y presionarlo otra vez no hace nada |
| **PREDETERMINADO · ENCENDIDO AL RESET** | el botón que enciende RESET, o **ninguno · todos apagados** |
| **MATRIZ** · COLUMNAS × FILAS | el mismo espacio: los botones cambian de tamaño.<br>Menos: se van los últimos en el ORDEN DE BOTONES.<br>Más: copias del último, con la numeración que sigue. |
| **ORDEN DE BOTONES · INICIO** | dónde empieza la numeración (una esquina) y cómo avanza: vertical, horizontal o en zigzag |
| **PRIMER CANAL** | DMX: los botones lo siguen en el ORDEN DE BOTONES, un canal cada uno |

Un nombre o un canal ajustado en un botón se queda propio de ese botón: renombrar toda la cuadrícula reemplaza el nombre,
un nuevo ORDEN DE BOTONES o una nueva MATRIZ no tocan el canal.
