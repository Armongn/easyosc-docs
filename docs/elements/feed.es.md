---
sources:
  - easyOSC/Controls/RssView.cs
  - easyOSC/Views/EditControlPopup.Feed.cs
  - easyOSC/Lang/elements/feed.txt
checked: c8d15ec5
---

# ![](../images/es/add/feed.png){ .add-icon } FEED

<div class="element-top" markdown>
![The FEED](../images/es/elements/feed.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/feed-osc.webp){ .window-part }](../images/es/elements/feed-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/feed-misc.webp){ .window-part }](../images/es/elements/feed-misc.webp)
</div>

Lee una página de internet y la muestra, o envía lo que lee: las noticias, el clima, un marcador, un calendario, un valor
de un JSON. En BETA.

## Tocarlo

Lee solo, con su **LEER CADA**. Un toque lee al instante.

## Lo que lee

**DIRECCIÓN DEL FEED**: un feed (RSS, Atom, JSON Feed), datos JSON o XML, un texto o una tabla CSV, un calendario
(`.ics`) o una página web, en `https`. Se lee por internet, así que el teléfono necesita internet en ese momento.

**FORMATO**: **AUTO** detecta el formato en cada lectura; cualquier otra opción (TEXTO, CALENDARIO, PÁGINA...) lo fuerza.

Cuando una lectura falla, el elemento dice por qué: *sin respuesta en 10 s*, *http rechazado - se necesita una dirección
https*, *demasiado grande - más de 2 MB*...

## Lo que envía

Cada VALOR se llena con un valor leído en el enlace: un valor de un JSON, el título de un artículo o su texto. Su forma:
**STRING** (tal cual, lo predeterminado), **FLOAT** (el primer número escrito en él, 0 si no tiene ninguno) o
**INTEGER** (ese número redondeado). Consulta [Los mensajes OSC](../osc/messages.md#the-values-form).

| Ajuste | Lo que hace |
| --- | --- |
| **LEER CADA** | cada cuánto lee: 1, 5, 15 o 60 minutos |
| **ENVIAR AL TOCAR** | activado: envía solo con un toque, y sus lecturas se siguen mostrando. Desactivado: envía cada vez que cambia lo que lee, y con un toque. |
| **AGREGAR LOS TÍTULOS A LA DIRECCIÓN** | cada VALOR sale por separado, a la dirección seguida de su nombre: `/FEED/temperature 16.3` |
| **MOSTRAR LOS TÍTULOS** | cada valor bajo su título: el nombre de un valor, el texto de un feed bajo el título de su artículo |

## DMX

El primer número leído, entre su MIN (0) y su MAX (255), en cada lectura o, con ENVIAR AL TOCAR, con un toque. Dos
canales en [**16 BITS**](../glossary.md#16-bit). Consulta [⚙️ DMX](../settings/dmx.md).

!!! note "En la edición básica"
    Un solo FEED. Un segundo necesita easyOSC Pro.
