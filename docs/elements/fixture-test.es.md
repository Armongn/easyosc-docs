---
sources:
  - easyOSC/Controls/FinderView.cs
  - easyOSC/Controls/FixturePresetView.cs
  - easyOSC/Views/EditControlPopup.Fixture.cs
  - easyOSC/Lang/elements/fixture.txt
checked: 87affaa8
---

# ![](../images/en/add/fixture-test.png){ .add-icon } FIXTURE TEST

<div class="element-top" markdown>
![The FIXTURE TEST](../images/es/elements/fixture-test.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/es/elements/fixture-test-misc.webp){ .window-part }](../images/es/elements/fixture-test-misc.webp)
</div>

Un probador DMX en tu teléfono: encuentra qué aparato responde en qué canal, o maneja una luz, canal por canal, para
revisarla. **Solo DMX, sin OSC.** Su DMX sale hacia donde lo envía [⚙️ DMX](../settings/dmx.md),
[Art-Net](../glossary.md#art-net) o [sACN](../glossary.md#sacn); con el DMX apagado ahí, no envía nada.

Su **TIPO**, en su ventana, lo convierte en una de dos cosas.

## TIPO · TEST

Dos encoders en su cara: **UNIVERSO** a la izquierda, **CANAL** a la derecha. Cada uno tiene dos anillos, como en un
[CODIFICADOR](encoder.md): el exterior fino (1 por clic), el interior grueso (10 por clic). Toca un número para
escribirlo.

| En su cara | Lo que hace |
| --- | --- |
| la barra del [universo](../glossary.md#universe) | el universo dibujado como una barra, con los canales enviados rellenos |
| **CANALES** | 1, 3, o un número propio (de 1 a 256) |
| **VALOR** | con 1 canal: el nivel enviado, de 0 a 255 |
| el color | con 3 canales: un color, su **ORDEN** (RGB, GRB, BGR...), su **DIMMER**, y **ARCOÍRIS**, animado o no |
| **ON / OFF** | arriba a la derecha: envía, o no |

Gira CANAL hasta que un aparato se encienda: esa es su dirección.

Los encoders ocupan como mucho la mitad de la cara; los ajustes de abajo se desplazan cuando no caben: arrastra hacia arriba
o hacia abajo, de lado para ajustar uno. Uno nuevo se crea en su tamaño más pequeño.

En su ventana: **SU BOTÓN**, si el **ARCOÍRIS** es **ANIMADO**; y en AJUSTES VARIOS, **PASO** (el del anillo interior, 10), **PASO FINO**
(el del anillo exterior, 1) y **MUESCAS POR VUELTA**, como los de un ENCODER.

## TIPO · FOCO

Una luz, a partir de su propia ficha DMX: su cara le da a cada parte su control.

| En su cara | Maneja |
| --- | --- |
| el pad | PAN y [TILT](../sensors/tilt.md), en [16 bits](../glossary.md#16-bit), cuando la luz tiene ambos |
| el campo de color | su color: todas las celdas iguales o, en una luz de varias celdas, un **ARCOÍRIS** o un **DEGRADADO** |
| las barras | todos los demás canales, con el nombre que les da su fabricante, de 0 a 255. Arrastra hacia arriba o hacia abajo para desplazarlas, a lo ancho para ajustar una, o toca. |

**MODELO** elige la luz: por familia (SPOT, ELIPSOIDAL, BEAM, WASH, ESTROBO, BARRA, PAR), desde la
**OPEN FIXTURE LIBRARY** (busca un fabricante o una luz), o **LOS TUYOS**. **A MANO** escribe una luz propia, una fila por
canal: su DIRECCIÓN (1 = su primer canal) y su NOMBRE. PAN, TILT, R G B W, DIMMER y FINE se reconocen. **IMPORTAR…** lee
una desde un archivo. **FICHA DMX**: marca lo que va en su cara.

## Su rango

Los dos tipos prueban una fila de aparatos, no solo uno:

| Ajuste | Lo que hace |
| --- | --- |
| **INICIO PREDETERMINADO** | el UNIVERSO y el CANAL del primer aparato |
| **CUÁNTOS** · NÚMERO | un número de aparatos, uno tras otro |
| **CUÁNTOS** · HASTA | todos los aparatos hasta un canal final |
| **SALTO DE UNIVERSOS**, **SALTO DE CANALES** | el espacio entre dos aparatos |
| **DESPUÉS DE 512** | **UNIVERSO SIGUIENTE** continúa en el universo siguiente; **PARAR EN 512** se detiene ahí |
| **EN SU CARA: INICIO y NÚMERO DE FOCOS** | los dos en el propio elemento: desliza un valor, o toca un lado para un paso |

La ventana dice lo que esto cubre mientras escribes: *24 canales: de 1 a 24*.

!!! note "En la edición básica"
    Un solo FIXTURE TEST. Un segundo necesita easyOSC Pro.
